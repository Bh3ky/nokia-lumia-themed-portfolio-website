import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";

import "./globals.css";

import Header from "@/components/header";
import HomeButton from "@/components/home-button";
import { ThemeToggle } from "@/components/theme-toggle";

// Font
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] });

// SEO Metadata
export const metadata: Metadata = {
    title: "shonai | portfolio website",
    description: "A minimalist portfolio inspired by Windows Phone Lumia UI",
    generator: "v0.app",
    icons: {
        icon: [
        { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
        { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
        { url: "/icon.svg", type: "image/svg+xml" },
        ],
        apple: "/apple-icon.png",
    },
};

// Layout Component
export default function RootLayout({
    children,
    }: {
    children: ReactNode;
    }) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body className={`${jetbrainsMono.className} font-mono antialiased`}>
            {/* THEME WRAPPER — must wrap entire UI */}
            <ThemeProvider defaultTheme="dark" storageKey="lumia-theme">

            <main className="min-h-screen bg-background p-4 md:p-8">
                <div className="mx-auto max-w-7xl">
                {/* MAIN PAGE CONTENT */}
                {children}
                </div>
            </main>


            </ThemeProvider>

            <Analytics />
        </body>
        </html>
    );
}

