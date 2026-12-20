import type { Metadata } from "next";
import type { ReactNode } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/components/ui/ThemeProvider";
import { SITE_CONFIG, assetPath } from "@/lib/constants";

import "./globals.css";

/* ========================================
   WEBSITE METADATA
======================================== */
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
    publisher: SITE_CONFIG.name,
    applicationName: "Developer Portfolio",
    category: "Technology",
    robots: {
        index: true,
        follow: true,
    },
    icons: {
        icon: [
            {
                url: assetPath("/favicon.svg"),
                type: "image/svg+xml",
                sizes: "any",
            },
        ],
        apple: [
            {
                url: assetPath("/apple-touch-icon.png"),
                sizes: "180x180",
                type: "image/png",
            },
        ],
    },
    openGraph: {
        type: "website",
        locale: SITE_CONFIG.locale,
        url: `${SITE_CONFIG.url}/`,
        siteName: SITE_CONFIG.title,
        title: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        images: [
            {
                url: `${SITE_CONFIG.url}/opengraph-image.png`,
                width: 1200,
                height: 630,
                alt: "Olivia Hunter | Developer Portfolio",
                type: "image/png",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        images: [
            {
                url: `${SITE_CONFIG.url}/opengraph-image.png`,
                alt: "Olivia Hunter | Developer Portfolio",
            },
        ],
    },
    formatDetection: {
        telephone: false,
        address: false,
        email: false,
    },
};

/* ========================================
   ROOT LAYOUT
======================================== */
interface RootLayoutProps {
    children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
    return (
        <html
            lang={SITE_CONFIG.language}
            suppressHydrationWarning
            data-scroll-behavior="smooth">
        <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
            <a
                href="#main-content"
                className="sr-only z-[100] rounded-md bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
                Skip to main content
            </a>

            <div className="flex min-h-screen flex-col">
                <Navbar />
                <main
                    id="main-content"
                    tabIndex={-1}
                    className="flex-1">
                    {children}
                </main>

                <Footer />
            </div>
        </ThemeProvider>
        </body>
        </html>
    );
}