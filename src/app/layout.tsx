import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
    title: {
        default: "Olivia Hunter | Developer Portfolio",
        template: "%s | Olivia Hunter",
    },
    description:
        "Personal software engineering portfolio and technical blog of Olivia Hunter.",
    authors: [
        {
            name: "Olivia Hunter",
        },
    ],
};

interface RootLayoutProps {
    children: ReactNode;
}

export default function RootLayout({
                                       children,
                                   }: RootLayoutProps) {
    return (
        <html lang="en">
        <body className="min-h-screen antialiased">
        {children}
        </body>
        </html>
    );
}