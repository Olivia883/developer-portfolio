import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { createHash } from "node:crypto";
import { isIP } from "node:net";

import { contactFormSchema } from "@/lib/validation";
import { checkContactRateLimit } from "@/lib/rate-limit";
import type { ContactResponse } from "@/types";

export const runtime = "nodejs";

const MAX_REQUEST_SIZE = 32 * 1024;

class RequestTooLargeError extends Error {}

/* ========================================
   RESPONSE HANDLING
======================================== */
function respond(
    data: ContactResponse,
    status: number,
    extraHeaders: Record<string, string> = {}
) {
    return NextResponse.json(data, {
        status,
        headers: {
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            ...extraHeaders,
        },
    });
}

/* ========================================
   ORIGIN VERIFICATION
======================================== */
function isAllowedOrigin(request: NextRequest): boolean {
    const origin = request.headers.get("origin");
    const fetchSite = request.headers.get("sec-fetch-site");

    if (fetchSite === "cross-site") {
        return false;
    }

    // Permit non-browser requests for API testing.
    // All other security checks still apply.
    if (!origin) {
        return true;
    }

    const allowedOrigins = new Set<string>();

    if (process.env.NODE_ENV === "development") {
        allowedOrigins.add("http://localhost:3000");
        allowedOrigins.add("http://127.0.0.1:3000");
    }

    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (configuredUrl) {
        try {
            allowedOrigins.add(new URL(configuredUrl).origin);
        } catch {
            return false;
        }
    }

    const deploymentUrl = process.env.VERCEL_URL;

    if (deploymentUrl) {
        allowedOrigins.add(`https://${deploymentUrl}`);
    }

    return allowedOrigins.has(origin);
}

/* ========================================
   CLIENT IDENTIFICATION
======================================== */
function getClientIdentifier(request: NextRequest): string {
    // Only use the platform forwarding header on Vercel.
    const forwarded = process.env.VERCEL === "1"
        ? request.headers.get("x-vercel-forwarded-for")
        : null;

    const candidate = forwarded?.split(",")[0]?.trim();

    const address =
        candidate && isIP(candidate)
            ? candidate
            : "unknown-client";

    return createHash("sha256")
        .update(address)
        .digest("hex");
}

/* ========================================
   REQUEST BODY PROTECTION
======================================== */
async function readRequestBody(
    request: NextRequest
): Promise<unknown> {
    const reader = request.body?.getReader();

    if (!reader) {
        throw new Error("Missing request body.");
    }

    const decoder = new TextDecoder("utf-8", {
        fatal: true,
    });

    let size = 0;
    let rawBody = "";

    try {
        while (true) {
            const { done, value } = await reader.read();

            if (done) break;

            size += value.byteLength;

            if (size > MAX_REQUEST_SIZE) {
                await reader.cancel().catch(() => undefined);
                throw new RequestTooLargeError();
            }

            rawBody += decoder.decode(value, {
                stream: true,
            });
        }

        rawBody += decoder.decode();

        return JSON.parse(rawBody);
    } finally {
        reader.releaseLock();
    }
}

/* ========================================
   CONTACT API
======================================== */
export async function POST(request: NextRequest) {
    try {
        // Verify request origin.
        if (!isAllowedOrigin(request)) {
            return respond(
                {
                    success: false,
                    message: "Request origin is not allowed.",
                },
                403
            );
        }

        // Verify content type.
        const contentType = request.headers
            .get("content-type")
            ?.split(";")[0]
            ?.trim()
            .toLowerCase();

        if (contentType !== "application/json") {
            return respond(
                {
                    success: false,
                    message: "Unsupported request format.",
                },
                415
            );
        }

        // Reject oversized requests.
        const contentLength = Number(
            request.headers.get("content-length") ?? 0
        );

        if (
            !Number.isSafeInteger(contentLength) ||
            contentLength < 0
        ) {
            return respond(
                {
                    success: false,
                    message: "Invalid request length.",
                },
                400
            );
        }

        if (contentLength > MAX_REQUEST_SIZE) {
            return respond(
                {
                    success: false,
                    message: "Your request is too large.",
                },
                413
            );
        }

        // Apply built-in rate limiting.
        const rateLimit = checkContactRateLimit(
            getClientIdentifier(request)
        );

        if (!rateLimit.success) {
            return respond(
                {
                    success: false,
                    message:
                        "Too many requests. Please wait before trying again.",
                    retryAfter: rateLimit.retryAfter,
                },
                429,
                {
                    "Retry-After": String(rateLimit.retryAfter),
                }
            );
        }

        // Read and parse the request body.
        let body: unknown;

        try {
            body = await readRequestBody(request);
        } catch (error) {
            if (error instanceof RequestTooLargeError) {
                return respond(
                    {
                        success: false,
                        message: "Your request is too large.",
                    },
                    413
                );
            }

            return respond(
                {
                    success: false,
                    message: "Invalid request body.",
                },
                400
            );
        }

        // Validate all submitted information.
        const validation = contactFormSchema.safeParse(body);
        if (!validation.success) {
            return respond(
                {
                    success: false,
                    message: "Please review your contact information.",
                    errors: z.flattenError(
                        validation.error
                    ).fieldErrors,
                },
                400
            );
        }

        const { name, email, subject, message } =
            validation.data;

        // Read private server-side configuration.
        const apiKey = process.env.RESEND_API_KEY?.trim();
        const contactEmail = process.env.CONTACT_EMAIL?.trim();
        const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

        if (!apiKey || !contactEmail || !fromEmail) {
            console.error(
                "Contact API: Missing email configuration."
            );

            return respond(
                {
                    success: false,
                    message:
                        "The contact service is temporarily unavailable. Please contact me directly by email.",
                },
                503
            );
        }

        const resend = new Resend(apiKey);

        // Send the portfolio inquiry.
        const { data, error } = await resend.emails.send({
            from: fromEmail,
            to: [contactEmail],
            replyTo: email,
            subject: `Portfolio Inquiry: ${subject}`,
            text: [
                "New Developer Portfolio Inquiry",
                "",
                `Name: ${name}`,
                `Email: ${email}`,
                `Subject: ${subject}`,
                "",
                "Message:",
                message,
                "",
                "----------------------------------------",
                "Submitted through the Olivia Hunter portfolio.",
            ].join("\n"),
        });

        if (error || !data?.id) {
            console.error(
                "Contact API: Email provider rejected the request.",
                error?.name ?? "Unknown provider error"
            );

            return respond(
                {
                    success: false,
                    message:
                        "Your message could not be sent. Please try again later or contact me directly by email.",
                },
                502
            );
        }

        // Successful submission.
        return respond(
            {
                success: true,
                message:
                    "Your message has been submitted successfully.",
            },
            200
        );
    } catch {
        console.error(
            "Contact API: Unexpected server error."
        );

        return respond(
            {
                success: false,
                message:
                    "Something went wrong. Please try again later.",
            },
            500
        );
    }
}