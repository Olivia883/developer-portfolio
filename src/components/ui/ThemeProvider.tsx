"use client";

import type { ReactNode } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { THEME_CONFIG } from "@/lib/constants";

interface ThemeProviderProps {
    children: ReactNode;
}

export default function ThemeProvider({
    children,
    }: ThemeProviderProps) {

    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme={THEME_CONFIG.defaultTheme}
            enableSystem={THEME_CONFIG.enableSystem}
            storageKey={THEME_CONFIG.storageKey}
            disableTransitionOnChange
        >
            {children}
        </NextThemesProvider>
    );
}