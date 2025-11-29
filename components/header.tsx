// header.tsx
"use client";

import HomeButton from "./home-button";
import { ThemeToggle } from "./theme-toggle";

export default function Header() {
    return (
        <header className="mb-8 flex items-start justify-between md:mb-12">
            <div className="flex-1">
                <div className="mb-1 flex items-center gap-2">
                    <div className="h-1 w-12 bg-primary"></div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground">Portfolio</span>
                </div>
                <h1 className="text-2xl font-bold text-foreground md:text-3xl">{"Shonai"}</h1>
                <p className="mt-2 text-sm text-muted-foreground md:text-base">
                    data science <span className="text-primary">|</span> web development <span className="text-primary">|</span> ui/ux designer <span className="text-primary">|</span> ML & AI
                </p>
            </div>
            <HomeButton />
            <ThemeToggle />
        </header>
    )
}