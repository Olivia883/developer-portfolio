"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, ShieldCheck, AlertCircle, Info } from "lucide-react";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { SITE_LIMITS } from "@/lib/constants";
import {
    contactFormSchema,
    contactFormDefaults,
    type ContactFormValues,
} from "@/lib/validation";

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

function FieldError({ id, message }: { id: string; message?: string }) {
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
    const [showPreviewNotice, setShowPreviewNotice] = useState(false);
    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: contactFormDefaults,
        mode: "onTouched",
    });

    const message = useWatch({ control, name: "message" });

    function onSubmit() {
        // Temporary until the contact API is implemented.
        setShowPreviewNotice(true);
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
                onSubmit={handleSubmit(onSubmit)}
                onChange={() => setShowPreviewNotice(false)}
                aria-labelledby="contact-form-heading"
                className="space-y-6"
                noValidate>
                {/* Contact information fields */}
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
                                    className={labelClassName}
                                >
                                    {field.label} *
                                </label>

                                <input
                                    id={fieldId}
                                    type={field.type}
                                    autoComplete={field.autoComplete}
                                    placeholder={field.placeholder}
                                    maxLength={field.maxLength}
                                    required
                                    disabled={isSubmitting}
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
                        disabled={isSubmitting}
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

                <p className="text-xs text-muted">* Required fields</p>

                {/* Submit button */}
                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    leftIcon={<Send size={18} aria-hidden="true" />}
                >
                    {isSubmitting ? "Sending Message..." : "Send Message"}
                </Button>

                {/* Development notice */}
                {showPreviewNotice && (
                    <div
                        role="status"
                        className="flex items-start gap-3 rounded-lg border border-border bg-primary/5 p-4 text-sm text-muted"
                    >
                        <Info
                            size={20}
                            className="shrink-0 text-accent"
                            aria-hidden="true"
                        />
                        <p>
                            Form validation passed. Email delivery is not yet
                            enabled during development.
                        </p>
                    </div>
                )}

                {/* Privacy information */}
                <div className="flex items-start justify-center gap-2 text-xs leading-relaxed text-muted">
                    <ShieldCheck
                        size={16}
                        className="shrink-0"
                        aria-hidden="true"
                    />
                    <p>
                        Your information will only be used to respond to your inquiry.
                    </p>
                </div>
            </form>
        </Card>
    );
}