import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardVariant =
    | "default"
    | "outline"
    | "elevated"
    | "transparent";

type CardPadding = "none" | "sm" | "md" | "lg";

interface CardProps
    extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    variant?: CardVariant;
    padding?: CardPadding;
    hoverable?: boolean;
}

const variants: Record<CardVariant, string> = {
    default:
        "border border-border bg-surface shadow-card",
    outline:
        "border border-border bg-transparent",
    elevated:
        "border border-border bg-surface-elevated shadow-elevated",
    transparent:
        "border border-transparent bg-transparent",
};

const paddings: Record<CardPadding, string> = {
    none: "p-0",
    sm: "p-4",
    md: "p-5 sm:p-6",
    lg: "p-6 sm:p-8",
};

export default function Card({
                                 children,
                                 variant = "default",
                                 padding = "md",
                                 hoverable = false,
                                 className,
                                 ...props
                             }: CardProps) {
    return (
        <div
            {...props}
            className={cn(
                "rounded-xl",
                variants[variant],
                paddings[padding],
                hoverable && "card-hover",
                className
            )}
        >
            {children}
        </div>
    );
}

export function CardHeader({
                               className,
                               children,
                               ...props
                           }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            {...props}
            className={cn("mb-4 space-y-2", className)}
        >
            {children}
        </div>
    );
}

export function CardTitle({
                              className,
                              children,
                              ...props
                          }: HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h3
            {...props}
            className={cn(
                "text-lg font-semibold tracking-tight text-foreground",
                className
            )}
        >
            {children}
        </h3>
    );
}

export function CardDescription({
                                    className,
                                    children,
                                    ...props
                                }: HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p
            {...props}
            className={cn(
                "text-sm leading-relaxed text-muted",
                className
            )}
        >
            {children}
        </p>
    );
}

export function CardContent({
                                className,
                                children,
                                ...props
                            }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            {...props}
            className={cn("space-y-4", className)}
        >
            {children}
        </div>
    );
}

export function CardFooter({
                               className,
                               children,
                               ...props
                           }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            {...props}
            className={cn(
                "mt-5 flex flex-wrap items-center gap-3",
                className
            )}
        >
            {children}
        </div>
    );
}