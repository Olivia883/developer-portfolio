import { z } from "zod";
import { SITE_LIMITS } from "@/lib/constants";

export const contactFormSchema = z.strictObject({
    name: z.string()
        .trim()
        .min(2, "Please enter your full name.")
        .max(
            SITE_LIMITS.contactNameMaxLength,
            "Your name is too long."
        )
        .refine(
            (value) => !/[\r\n\u0000]/.test(value),
            "Please enter a valid name."
        ),

    email: z.string()
        .trim()
        .max(
            SITE_LIMITS.contactEmailMaxLength,
            "Your email address is too long."
        )
        .pipe(z.email("Please enter a valid email address.")),

    subject: z.string()
        .trim()
        .min(3, "Please enter a subject.")
        .max(
            SITE_LIMITS.contactSubjectMaxLength,
            "Your subject is too long."
        )
        .refine(
            (value) => !/[\r\n\u0000]/.test(value),
            "Please enter a valid subject."
        ),

    message: z.string()
        .trim()
        .min(
            SITE_LIMITS.contactMessageMinLength,
            "Your message must contain at least 10 characters."
        )
        .max(
            SITE_LIMITS.contactMessageMaxLength,
            "Your message cannot exceed 3,000 characters."
        )
        .refine(
            (value) => !value.includes("\u0000"),
            "Your message contains invalid characters."
        ),

    website: z.string()
        .max(0, "Invalid submission."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const contactFormDefaults: ContactFormValues = {
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
};