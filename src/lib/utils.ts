import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines conditional CSS classes and resolves
 * conflicting Tailwind CSS utilities.
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}

/**
 * Formats a date for portfolio content and project metadata.
 */
export function formatDate(date: string | Date): string {
    const value = new Date(date);

    if (Number.isNaN(value.getTime())) {
        return "";
    }

    return new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
    }).format(value);
}

/**
 * Converts a title into a URL-friendly slug.
 */
export function slugify(value: string): string {
    return value
        .toLowerCase()
        .trim()
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/[\s-]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

/**
 * Shortens text without exceeding the specified length.
 */
export function truncate(
    value: string,
    maxLength: number = 150
): string {
    if (maxLength <= 0) return "";
    if (value.length <= maxLength) return value;
    if (maxLength <= 3) return ".".repeat(maxLength);

    return `${value.slice(0, maxLength - 3).trimEnd()}...`;
}

/**
 * Formats a number using US number formatting.
 */
export function formatNumber(value: number): string {
    return new Intl.NumberFormat("en-US").format(value);
}

/**
 * Returns the current copyright year.
 */
export function getCurrentYear(): number {
    return new Date().getFullYear();
}

/**
 * Creates an absolute URL for metadata and sharing.
 */
export function absoluteUrl(path: string = "/"): string {
    const siteUrl =
        process.env.NEXT_PUBLIC_SITE_URL ||
        "http://localhost:3000";

    return new URL(path, siteUrl).toString();
}