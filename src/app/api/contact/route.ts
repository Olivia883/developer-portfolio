import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

import { contactFormSchema } from "@/lib/validation";
import type { ContactResponse } from "@/types";

export const runtime = "nodejs";

const MAX_REQUEST_SIZE = 32 * 1024;

function respond(data: ContactResponse, status: number) {
    return NextResponse.json(data, {
        status,
        headers: {
            "Cache-Control": "no-store",
        },
    });
}

export async function POST(request: NextRequest) {
    try {
        const contentType = request.headers.get("content-type") ?? "";

        if (!contentType.toLowerCase().startsWith("application/json")) {
            return respond(
                {
                    success: false,
                    message: "Unsupported request format.",
                },
                415
            );
        }

        const contentLength = Number(
            request.headers.get("content-length") ?? 0
        );

        if (contentLength > MAX_REQUEST_SIZE) {
            return respond(
                {
                    success: false,
                    message: "Your request is too large.",
                },
                413
            );
        }

        // Read and parse the request body.
        let body: unknown;

        try {
            const rawBody = await request.text();

            if (new TextEncoder().encode(rawBody).length > MAX_REQUEST_SIZE) {
                return respond(
                    {
                        success: false,
                        message: "Your request is too large.",
                    },
                    413
                );
            }

            body = JSON.parse(rawBody);
        } catch {
            return respond(
                {
                    success: false,
                    message: "Invalid request body.",
                },
                400
            );
        }

        // Validate all submitted fields on the server.
        const validation = contactFormSchema.safeParse(body);

        if (!validation.success) {
            return respond(
                {
                    success: false,
                    message: "Please review your contact information.",
                    errors: z.flattenError(validation.error).fieldErrors,
                },
                400
            );
        }

        const { name, email, subject, message } = validation.data;

        // Read private server-side environment variables.
        const apiKey = process.env.RESEND_API_KEY?.trim();
        const contactEmail = process.env.CONTACT_EMAIL?.trim();
        const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

        if (!apiKey || !contactEmail || !fromEmail) {
            console.error("Contact API: Missing email configuration.");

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

        // Send the message using a trusted sender address.
        const { data, error } = await resend.emails.send({
            from: fromEmail,
            to: [contactEmail],
            replyTo: email,
            subject: `Portfolio Inquiry: ${subject.replace(/[\r\n]+/g, " ")}`,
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

        return respond(
            {
                success: true,
                message: "Your message has been submitted successfully.",
            },
            200
        );
    } catch {
        console.error("Contact API: Unexpected server error.");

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