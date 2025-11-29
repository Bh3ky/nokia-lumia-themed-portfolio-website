import type { Metadata } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";

import "./globals.css";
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

                {/* HEADER */}
                <header className="mb-8 md:mb-12 flex items-start justify-between pl-6 md:pl-10">

                    {/* LEFT SIDE — Title */}
                    <div className="flex-1">
                    <div className="mb-1 flex items-center gap-2">
                        <div className="h-1 w-12 bg-primary"></div>
                        <span className="text-xs uppercase tracking-widest text-muted-foreground">
                        Portfolio
                        </span>
                    </div>

                    <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                        Shonai
                    </h1>

                    <p className="mt-2 text-sm md:text-base text-muted-foreground">
                        data science <span className="text-primary">|</span> web development{" "}
                        <span className="text-primary">|</span> ui/ux designer{" "}
                        <span className="text-primary">|</span> ML & AI
                    </p>
                    </div>

                    {/* RIGHT SIDE — Buttons */}
                    <div className="flex items-center gap-3 ml-6">
                    <ThemeToggle />
                    <HomeButton />
                    </div>
                </header>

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
