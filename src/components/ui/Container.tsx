import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ContainerSize } from "@/types";

interface ContainerProps
    extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    size?: ContainerSize;
    fluid?: boolean;
}

const sizes: Record<ContainerSize, string> = {
    sm: "max-w-2xl",
    md: "max-w-4xl",
    lg: "max-w-6xl",
    xl: "max-w-7xl",
    full: "max-w-none",
};

export default function Container({
                                      children,
                                      size = "xl",
                                      fluid = false,
                                      className,
                                      ...props
                                  }: ContainerProps) {
    return (
        <div
            {...props}
            className={cn(
                "mx-auto w-full px-4 sm:px-6 lg:px-8",
                fluid ? "max-w-none" : sizes[size],
                className
            )}
        >
            {children}
        </div>
    );
}