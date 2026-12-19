"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
    MAIN_NAVIGATION,
    isNavigationActive,
} from "@/data/navigation";

import { cn } from "@/lib/utils";

export default function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const reduceMotion = useReducedMotion();

    const menuRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isOpen) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setIsOpen(false);
                buttonRef.current?.focus();
            }
        }

        function handleOutsideClick(event: PointerEvent) {
            if (
                menuRef.current &&
                !menuRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        function handleResize() {
            if (window.innerWidth >= 768) {
                setIsOpen(false);
            }
        }

        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("pointerdown", handleOutsideClick);
        window.addEventListener("resize", handleResize);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener(
                "pointerdown",
                handleOutsideClick,
            );
            window.removeEventListener("resize", handleResize);
        };
    }, [isOpen]);

    return (
        <div ref={menuRef} className="md:hidden">
            {/* Mobile menu toggle */}
            <button
                ref={buttonRef}
                type="button"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-label={
                    isOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-surface hover:text-accent"
            >
                {isOpen ? (
                    <X size={21} aria-hidden="true" />
                ) : (
                    <Menu size={21} aria-hidden="true" />
                )}
            </button>

            {/* Mobile navigation dropdown */}
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        id="mobile-navigation"
                        initial={{
                            opacity: 0,
                            y: reduceMotion ? 0 : -8,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            y: reduceMotion ? 0 : -8,
                        }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.18,
                        }}
                        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-border bg-background shadow-lg"
                    >
                        <nav
                            aria-label="Mobile navigation"
                            className="mx-auto max-w-7xl px-6 py-4"
                        >
                            <ul className="flex flex-col gap-1">
                                {MAIN_NAVIGATION.map((item) => {
                                    const active = isNavigationActive(
                                        pathname,
                                        item,
                                    );

                                    return (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                onClick={() => setIsOpen(false)}
                                                aria-current={
                                                    active ? "page" : undefined
                                                }
                                                className={cn(
                                                    "block rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                                                    active
                                                        ? "bg-accent/10 text-accent"
                                                        : "text-muted hover:bg-surface hover:text-foreground",
                                                )}
                                            >
                                                {item.label}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}