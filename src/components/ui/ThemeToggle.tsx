"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
    className?: string;
}

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle({
                                        className,
                                    }: ThemeToggleProps) {
    const { resolvedTheme, setTheme } = useTheme();
    const mounted = useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
    );

    const isDark = resolvedTheme === "dark";

    const label = isDark
        ? "Switch to light mode"
        : "Switch to dark mode";

    const classes = cn(
        "inline-flex h-10 w-10 shrink-0 items-center",
        "justify-center rounded-lg border border-border",
        "bg-transparent text-muted transition-colors",
        "hover:bg-surface-hover hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-ring",
        className
    );

    if (!mounted || !resolvedTheme) {
        return (
            <button
                type="button"
                className={classes}
                disabled
                aria-label="Theme loading"
            >
                <span className="h-5 w-5" aria-hidden="true" />
            </button>
        );
    }

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className={classes}
            aria-label={label}
            title={label}
        >
            {isDark ? (
                <Sun size={19} aria-hidden="true" />
            ) : (
                <Moon size={19} aria-hidden="true" />
            )}
        </button>
    );
}