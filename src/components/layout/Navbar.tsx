"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Container from "@/components/ui/Container";
import ThemeToggle from "@/components/ui/ThemeToggle";
import MobileMenu from "@/components/layout/MobileMenu";

import {
    MAIN_NAVIGATION,
    isNavigationActive,
} from "@/data/navigation";

import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
            <Container>
                <div className="flex h-18 items-center justify-between gap-6">
                    {/* Logo */}
                    <Link
                        href="/"
                        aria-label={`${SITE_CONFIG.name} — Home`}
                        className="shrink-0 text-2xl font-bold tracking-tight text-accent transition-opacity hover:opacity-80"
                    >
                        {SITE_CONFIG.initials}
                    </Link>

                    {/* Desktop navigation */}
                    <div className="hidden items-center gap-8 md:flex">
                        <nav aria-label="Main navigation">
                            <ul className="flex items-center gap-7">
                                {MAIN_NAVIGATION.map((item) => {
                                    const active = isNavigationActive(
                                        pathname,
                                        item,
                                    );

                                    return (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                aria-current={
                                                    active ? "page" : undefined
                                                }
                                                className={cn(
                                                    "text-sm font-medium transition-colors duration-200",
                                                    active
                                                        ? "text-accent"
                                                        : "text-muted hover:text-foreground",
                                                )}
                                            >
                                                {item.label}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>

                        <div className="h-6 w-px bg-border" />
                        <ThemeToggle />
                    </div>

                    {/* Mobile navigation controls */}
                    <div className="flex items-center gap-2 md:hidden">
                        <ThemeToggle />
                        <MobileMenu />
                    </div>
                </div>
            </Container>
        </header>
    );
}