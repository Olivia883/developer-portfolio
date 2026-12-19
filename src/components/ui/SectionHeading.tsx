import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    title: string;
    description?: string;
    eyebrow?: string;
    align?: "left" | "center" | "right";
    level?: 1 | 2 | 3;
    action?: ReactNode;
    className?: string;
    id?: string;
}

const alignments = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
};

const headingSizes = {
    1: "text-4xl sm:text-5xl lg:text-6xl",
    2: "text-3xl sm:text-4xl",
    3: "text-2xl sm:text-3xl",
};

export default function SectionHeading({
                                           title,
                                           description,
                                           eyebrow,
                                           align = "left",
                                           level = 2,
                                           action,
                                           className,
                                           id,
                                       }: SectionHeadingProps) {
    const Heading = `h${level}` as const;

    return (
        <div
            className={cn(
                "mb-8 flex flex-col gap-4 sm:mb-10",
                action &&
                align === "left" &&
                "sm:flex-row sm:items-end sm:justify-between",
                className
            )}
        >
            <div
                className={cn(
                    "flex flex-col gap-3",
                    alignments[align]
                )}
            >
                {eyebrow && (
                    <span className="text-xs font-semibold uppercase tracking-widest text-accent">
            {eyebrow}
          </span>
                )}

                <Heading
                    id={id}
                    className={cn(
                        "font-bold tracking-tight text-foreground",
                        headingSizes[level]
                    )}
                >
                    {title}
                </Heading>

                {description && (
                    <p className="max-w-2xl text-base leading-relaxed text-muted">
                        {description}
                    </p>
                )}
            </div>

            {action && (
                <div
                    className={cn(
                        "shrink-0",
                        align === "center" && "self-center",
                        align === "right" && "self-end"
                    )}
                >
                    {action}
                </div>
            )}
        </div>
    );
}