"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Mail, AlertCircle, Info } from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { SITE_LIMITS, SITE_CONFIG } from "@/lib/constants";
import {
    contactFormSchema,
    contactFormDefaults,
    type ContactFormValues,
} from "@/lib/validation";

const inputClassName =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20";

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

function FieldError({ id, message }: {
    id: string;
    message?: string;
}) {
    if (!message) return null;

    return (
        <p
            id={id}
            role="alert"
            className="mt-2 flex items-start gap-2 text-sm text-error">
            <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
            {message}
        </p>
    );
}

export default function ContactForm() {
    const [emailPrepared, setEmailPrepared] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: contactFormDefaults,
        mode: "onTouched",
    });

    const message = useWatch({ control, name: "message" });
    const email = SITE_CONFIG.links.email.replace(/^mailto:/i, "");

    function onSubmit(values: ContactFormValues) {
        const subject = `Portfolio Inquiry: ${values.subject}`;
        const body = [
            `Name: ${values.name}`,
            `Email: ${values.email}`,
            "",
            values.message,
        ].join("\r\n");

        const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        setEmailPrepared(true);
        window.location.href = mailto;
    }

    function clearFeedback() {
        setEmailPrepared(false);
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
                        className="text-2xl font-semibold text-foreground">
                        Send Me a Message
                    </h2>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                    Complete the form below to prepare an email in your
                    preferred email application.
                </p>
            </div>

            <form
                onSubmit={(event) => {
                    void handleSubmit(onSubmit, clearFeedback)(event);
                }}
                onChange={clearFeedback}
                aria-labelledby="contact-form-heading"
                className="space-y-6"
                noValidate>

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
                                    aria-invalid={Boolean(error)}
                                    aria-describedby={error ? errorId : undefined}
                                    className={cn(
                                        inputClassName,
                                        error && "border-error"
                                    )}
                                    {...register(field.name)}
                                />

                                <FieldError
                                    id={errorId}
                                    message={error?.message}
                                />
                            </div>
                        );
                    })}
                </div>

                {/* Message */}
                <div>
                    <label
                        htmlFor="contact-message"
                        className={labelClassName}>
                        Message *
                    </label>

                    <textarea
                        id="contact-message"
                        rows={6}
                        placeholder="Write your message here..."
                        maxLength={SITE_LIMITS.contactMessageMaxLength}
                        required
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
                            className="text-xs tabular-nums text-muted">
                            {message?.length ?? 0}/{SITE_LIMITS.contactMessageMaxLength}
                        </span>
                    </div>

                    <FieldError
                        id="message-error"
                        message={errors.message?.message}
                    />
                </div>

                <p className="text-xs text-muted">
                    * Required fields
                </p>

                {/* Email action */}
                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    leftIcon={<Mail size={18} aria-hidden="true" />}>
                    Open Email Draft
                </Button>

                {/* Email preparation feedback */}
                <div aria-live="polite" aria-atomic="true">
                    {emailPrepared && (
                        <div className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/10 p-4">
                            <Info
                                size={22}
                                className="shrink-0 text-accent"
                                aria-hidden="true"
                            />

                            <div>
                                <p className="font-semibold text-foreground">
                                    Your email draft is ready
                                </p>

                                <p className="mt-1 text-sm leading-relaxed text-muted">
                                    If your email application opened, review
                                    your message and send it from there.
                                    Your message has not been sent automatically.
                                </p>

                                <p className="mt-2 text-sm text-muted">
                                    If nothing opened, copy your message
                                    into your preferred email service and
                                    send it to {email}.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Email information */}
                <div className="flex items-start justify-center gap-2 text-xs leading-relaxed text-muted">
                    <Info
                        size={16}
                        className="shrink-0"
                        aria-hidden="true"
                    />

                    <p>
                        This form prepares an email draft on your device.
                        Information is not submitted to a website server.
                    </p>
                </div>
            </form>
        </Card>
    );
}