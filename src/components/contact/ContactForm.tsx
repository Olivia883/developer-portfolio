"use client";

import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    Send,
    ShieldCheck,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { SITE_LIMITS, SITE_CONFIG } from "@/lib/constants";
import {
    contactFormSchema,
    contactFormDefaults,
    type ContactFormValues,
} from "@/lib/validation";
import type {
    ContactResponse,
    ContactSubmissionState,
} from "@/types";

const inputClassName =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60";

const labelClassName = "mb-2 block text-sm font-medium text-foreground";

const fields = [
    {
        name: "name",
        label: "Full Name",
        type: "text",
        placeholder: "Your full name",
        autoComplete: "name",
        maxLength: SITE_LIMITS.contactNameMaxLength,
    },
    {
        name: "email",
        label: "Email Address",
        type: "email",
        placeholder: "Your email address",
        autoComplete: "email",
        maxLength: SITE_LIMITS.contactEmailMaxLength,
    },
    {
        name: "subject",
        label: "Subject",
        type: "text",
        placeholder: "What is your message about?",
        autoComplete: "off",
        maxLength: SITE_LIMITS.contactSubjectMaxLength,
    },
] as const;

const initialSubmissionState: ContactSubmissionState = {
    status: "idle",
    message: "",
};

const serverErrorFields = [
    "name",
    "email",
    "subject",
    "message",
] as const;

function FieldError({ id, message }: {
    id: string;
    message?: string;
}) {
    if (!message) return null;

    return (
        <p
            id={id}
            role="alert"
            className="mt-2 flex items-start gap-2 text-sm text-error"
        >
            <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
            {message}
        </p>
    );
}

export default function ContactForm() {
    const [submission, setSubmission] =
        useState<ContactSubmissionState>(initialSubmissionState);

    const submissionLock = useRef(false);

    const {
        register,
        handleSubmit,
        control,
        reset,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: contactFormDefaults,
        mode: "onTouched",
    });

    const message = useWatch({ control, name: "message" });
    const email = SITE_CONFIG.links.email.replace(/^mailto:/i, "");
    const busy = isSubmitting || submission.status === "submitting";

    async function onSubmit(values: ContactFormValues) {
        if (submissionLock.current) return;

        submissionLock.current = true;

        setSubmission({
            status: "submitting",
            message: "",
        });

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(values),
                cache: "no-store",
                signal: AbortSignal.timeout(20000),
            });

            let result: ContactResponse | null = null;

            try {
                result = await response.json();
            } catch {
                // Handle unexpected or empty API responses.
            }

            if (!response.ok || result?.success !== true) {
                if (result?.errors) {
                    for (const field of serverErrorFields) {
                        const fieldError = result.errors[field]?.[0];

                        if (fieldError) {
                            setError(field, {
                                type: "server",
                                message: fieldError,
                            });
                        }
                    }
                }

                setSubmission({
                    status: "error",
                    message:
                        result?.message ||
                        "Your message could not be sent. Please try again later.",
                });

                return;
            }

            reset(contactFormDefaults);
            setSubmission({
                status: "success",
                message:
                    "Thank you for reaching out! Your message has been submitted successfully.",
            });
        } catch (error) {
            const timedOut =
                error instanceof Error &&
                error.name === "TimeoutError";

            setSubmission({
                status: "error",
                message: timedOut
                    ? "The request timed out. Your message may have been submitted. Please wait before trying again."
                    : "Unable to connect to the contact service. Please try again later.",
            });
        } finally {
            submissionLock.current = false;
        }
    }

    function clearSubmissionFeedback() {
        if (!submissionLock.current) {
            setSubmission(initialSubmissionState);
        }
    }

    return (
        <Card padding="lg">
            <div className="mb-8">
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-accent">
                        <Send size={24} aria-hidden="true" />
                    </div>

                    <h2
                        id="contact-form-heading"
                        className="text-2xl font-semibold text-foreground"
                    >
                        Send Me a Message
                    </h2>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                    Complete the form below to get in touch with me directly.
                </p>
            </div>

            <form
                onSubmit={(event) => {
                    void handleSubmit(onSubmit, clearSubmissionFeedback)(event);
                }}
                onChange={clearSubmissionFeedback}
                aria-labelledby="contact-form-heading"
                aria-busy={busy}
                className="space-y-6"
                noValidate
            >

                {/* Contact information */}
                <div className="grid gap-6 sm:grid-cols-2">
                    {fields.map((field) => {
                        const error = errors[field.name];
                        const fieldId = `contact-${field.name}`;
                        const errorId = `${field.name}-error`;

                        return (
                            <div
                                key={field.name}
                                className={cn(
                                    field.name === "subject" && "sm:col-span-2"
                                )}>
                                <label
                                    htmlFor={fieldId}
                                    className={labelClassName}>
                                    {field.label} *
                                </label>

                                <input
                                    id={fieldId}
                                    type={field.type}
                                    autoComplete={field.autoComplete}
                                    placeholder={field.placeholder}
                                    maxLength={field.maxLength}
                                    required
                                    disabled={busy}
                                    aria-invalid={Boolean(error)}
                                    aria-describedby={error ? errorId : undefined}
                                    className={cn(
                                        inputClassName,
                                        error && "border-error"
                                    )}
                                    {...register(field.name)}/>

                                <FieldError
                                    id={errorId}
                                    message={error?.message}/>
                            </div>
                        );
                    })}
                </div>

                {/* Message */}
                <div>
                    <label
                        htmlFor="contact-message"
                        className={labelClassName}
                    >
                        Message *
                    </label>

                    <textarea
                        id="contact-message"
                        rows={6}
                        placeholder="Write your message here..."
                        maxLength={SITE_LIMITS.contactMessageMaxLength}
                        required
                        disabled={busy}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                            errors.message
                                ? "message-error message-count"
                                : "message-count"
                        }
                        className={cn(
                            inputClassName,
                            "min-h-40 resize-y",
                            errors.message && "border-error"
                        )}
                        {...register("message")}
                    />

                    <div className="mt-2 flex flex-wrap justify-between gap-2">
                        <span className="text-xs text-muted">
                            Minimum {SITE_LIMITS.contactMessageMinLength} characters
                        </span>

                        <span
                            id="message-count"
                            className="text-xs tabular-nums text-muted"
                        >
                            {message?.length ?? 0}/{SITE_LIMITS.contactMessageMaxLength}
                        </span>
                    </div>

                    <FieldError
                        id="message-error"
                        message={errors.message?.message}
                    />
                </div>

                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">
                        Leave this field empty
                    </label>

                    <input
                        id="contact-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        {...register("website")}
                    />
                </div>

                <p className="text-xs text-muted">
                    * Required fields
                </p>

                {/* Submit button */}
                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={busy}
                    disabled={busy}
                    leftIcon={<Send size={18} aria-hidden="true" />}
                >
                    {busy ? "Sending Message..." : "Send Message"}
                </Button>

                {/* Submission feedback */}
                <div aria-live="polite" aria-atomic="true">
                    {submission.status === "success" && (
                        <div className="flex items-start gap-3 rounded-lg border border-success/30 bg-success/10 p-4">
                            <CheckCircle2
                                size={22}
                                className="shrink-0 text-success"
                                aria-hidden="true"
                            />

                            <div>
                                <p className="font-semibold text-success">
                                    Message submitted successfully!
                                </p>

                                <p className="mt-1 text-sm leading-relaxed text-muted">
                                    {submission.message}
                                </p>
                            </div>
                        </div>
                    )}

                    {submission.status === "error" && (
                        <div
                            role="alert"
                            className="flex items-start gap-3 rounded-lg border border-error/30 bg-error/10 p-4"
                        >
                            <AlertCircle
                                size={22}
                                className="shrink-0 text-error"
                                aria-hidden="true"/>

                            <div>
                                <p className="font-semibold text-error">
                                    Unable to send message
                                </p>

                                <p className="mt-1 text-sm leading-relaxed text-muted">
                                    {submission.message}
                                </p>

                                {email && (
                                    <a
                                        href={`mailto:${email}`}
                                        className="mt-3 inline-block text-sm font-medium text-accent underline underline-offset-4"
                                    >
                                        Contact me directly by email
                                    </a>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Privacy information */}
                <div className="flex items-start justify-center gap-2 text-xs leading-relaxed text-muted">
                    <ShieldCheck
                        size={16}
                        className="shrink-0"
                        aria-hidden="true"
                    />

                    <p>
                        Your information is used to respond to your inquiry.
                    </p>
                </div>
            </form>
        </Card>
    );
}