import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { BadgeVariant, ComponentSize } from "@/types";

interface BadgeProps
    extends HTMLAttributes<HTMLSpanElement> {
    children: ReactNode;
    variant?: BadgeVariant;
    size?: ComponentSize;
    icon?: ReactNode;
}

const variants: Record<BadgeVariant, string> = {
    default:
        "border-border bg-surface-hover text-muted",
    primary:
        "border-primary/20 bg-primary/10 text-primary dark:text-blue-300",
    outline:
        "border-border bg-transparent text-muted",
    success:
        "border-success/20 bg-success/10 text-success",
    warning:
        "border-warning/20 bg-warning/10 text-warning",
    error:
        "border-error/20 bg-error/10 text-error",
};

const sizes: Record<ComponentSize, string> = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-xs",
    lg: "px-3.5 py-1.5 text-sm",
};

export default function Badge({
                                  children,
                                  variant = "default",
                                  size = "md",
                                  icon,
                                  className,
                                  ...props
                              }: BadgeProps) {
    return (
        <span
            {...props}
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full",
                "border font-medium whitespace-nowrap",
                variants[variant],
                sizes[size],
                className
            )}
        >
      {icon && (
          <span
              className="inline-flex shrink-0"
              aria-hidden="true"
          >
          {icon}
        </span>
      )}

            {children}
    </span>
    );
}