import type { Metadata } from "next";
import type { ReactNode } from "react";
import ThemeProvider from "@/components/ui/ThemeProvider";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(SITE_CONFIG.url),
    title: {
        default: SITE_CONFIG.title,
        template: `%s | ${SITE_CONFIG.name}`,
    },
    description: SITE_CONFIG.description,
    keywords: [...SITE_CONFIG.keywords],
    authors: [{ name: SITE_CONFIG.name }],
    creator: SITE_CONFIG.name,
    applicationName: "Developer Portfolio",
    robots: {
        index: true,
        follow: true,
    },
};

interface RootLayoutProps {
    children: ReactNode;
}

export default function RootLayout({
                                       children,
                                   }: RootLayoutProps) {
    return (
        <html
            lang={SITE_CONFIG.language}
            suppressHydrationWarning
        >
        <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
            {children}
        </ThemeProvider>
        </body>
        </html>
    );
}