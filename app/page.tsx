"use client";

import StaticTile from "@/components/static-tile";
import FlipTile from "@/components/flip-tile";
import TerminalTile from "@/components/terminal-tile";
import ContactDock from "@/components/vertical-dock";

import { BookOpen, FileText, Activity, Circle, FileDown, Info } from "lucide-react";
import Link from "next/link";
import HomeButton from "@/components/home-button";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
    return (
        <>
        {/* STICKY HEADER */}
        <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md mt-0 mb-6 md:mb-10 flex flex-col md:flex-row items-start justify-between max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 gap-4 md:gap-0 py-3 border-b border-border">
            {/* LEFT SIDE */}
            <div className="flex-1">
            <div className="mb-1 flex items-center gap-2">
                <div className="h-1 w-12 bg-primary"></div>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Portfolio
                </span>
            </div>

            <h1 className="text-2xl font-bold text-foreground md:text-3xl">Shonai</h1>

            <p className="mt-2 text-sm text-muted-foreground md:text-base">
                data science <span className="text-primary">|</span> 
                web development <span className="text-primary">|</span> 
                machine learning <span className="text-primary">|</span> 
                ai specialist
            </p>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-3">
            <HomeButton />
            <ThemeToggle />
            </div>
        </header>

        <main className="w-full min-h-screen bg-background text-foreground px-4 sm:px-6 md:px-8 lg:px-10 flex flex-col md:flex-row max-w-6xl mx-auto gap-6">

            {/* STICKY VERTICAL DOCK ON DESKTOP */}
            <div className="hidden md:flex md:flex-col md:sticky md:top-20 md:h-[calc(100vh-80px)]">
            <ContactDock />
            </div>

            {/* MAIN GRID CONTENT */}
            <div className="flex-1 grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">

            {/* PROFILE TILE */}
            <StaticTile className="col-span-1 md:col-span-3 xl:col-span-2 h-48">
                <div className="flex items-center justify-center h-full">
                <img
                    src="/assets/profile.jpg"
                    alt="Profile"
                    className="w-36 h-36 sm:w-40 sm:h-40 rounded-full object-cover"
                />
                </div>
            </StaticTile>

            {/* ABOUT TILE */}
            <StaticTile className="col-span-1 xl:col-span-4 h-48">
                <div className="flex h-full flex-col p-4 sm:p-6 gap-3">
                <Info className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">About</h3>
                <p className="text-sm sm:text-base leading-relaxed">
                    Crafting digital experiences with clean code and thoughtful design.
                </p>
                </div>
            </StaticTile>

            {/* BLOG + NOTES - split width */}
            <div className="col-span-1 md:col-span-3 xl:col-span-2 grid grid-cols-2 gap-4 h-28">
            <Link href="/blog">
                <StaticTile className="h-full">
                <div className="flex h-full flex-col justify-between p-3 sm:p-4">
                    <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-muted-foreground" />
                    <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Blog</h3>
                    <p className="text-sm sm:text-base">Latest Posts</p>
                    </div>
                </div>
                </StaticTile>
            </Link>

            <Link href="/notes">
                <StaticTile className="h-full">
                <div className="flex h-full flex-col justify-between p-3 sm:p-4">
                    <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-muted-foreground" />
                    <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Notes</h3>
                    <p className="text-sm sm:text-base">Ideas & Snippets</p>
                    </div>
                </div>
                </StaticTile>
            </Link>
            </div>

            {/* FEATURED PROJECTS HEADER */}
            <h2 className="col-span-1 sm:col-span-2 md:col-span-3 xl:col-span-6 text-xl sm:text-2xl font-semibold mt-10 sm:mt-8">
                Featured Projects
            </h2>

            {/* FEATURED FLIP TILES */}
            <FlipTile
                frontContent="E-Commerce Platform"
                backImage="/assets/ecommerce-ui.png"
                flipInterval={3000}
                className="col-span-1 md:col-span-1 xl:col-span-2 h-48"
            />
            <FlipTile
                frontContent="Mobile App Concept"
                backImage="/assets/mobile-ui.png"
                flipInterval={4500}
                className="col-span-1 md:col-span-1 xl:col-span-2 h-48"
            />
            <FlipTile
                frontContent="Data Visualization Dashboard"
                backImage="/assets/dashboard-ui.png"
                flipInterval={5500}
                className="col-span-1 md:col-span-1 xl:col-span-2 h-48"
            />

            {/* GITHUB ACTIVITY */}
            <h2 className="col-span-1 sm:col-span-2 md:col-span-3 xl:col-span-6 text-xl sm:text-2xl font-semibold mt-12 sm:mt-8">
                Github Activity
            </h2>

            <Link href="/github" className="col-span-1 sm:col-span-2 md:col-span-3 xl:col-span-6">
                <StaticTile className="h-36 flex items-center p-4 sm:p-6 cursor-pointer hover:scale-[1.02] transition-all">
                <Activity className="h-8 w-8 sm:h-10 sm:w-10 mr-3 sm:mr-4 text-muted-foreground" />
                <div>
                    <h3 className="text-lg font-bold uppercase tracking-wider">GitHub Activity</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">Recent commits & contributions</p>
                </div>
                </StaticTile>
            </Link>

            {/* STATUS */}
            <StaticTile className="col-span-1 sm:col-span-1 md:col-span-1 xl:col-span-1 h-28">
                <div className="flex h-full flex-col justify-between p-3 sm:p-4">
                <Circle className="h-5 w-5 sm:h-6 sm:w-6 text-muted-foreground" />
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</h3>
                    <p className="text-sm sm:text-base">Online 🟢</p>
                </div>
                </div>
            </StaticTile>

            {/* RESUME */}
            <Link href="/resume" className="col-span-1 sm:col-span-1 md:col-span-1 xl:col-span-1">
                <StaticTile className="h-28">
                <div className="flex h-full flex-col justify-between p-3 sm:p-4">
                    <FileDown className="h-5 w-5 sm:h-6 sm:w-6 text-muted-foreground" />
                    <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Resume</h3>
                    <p className="text-sm sm:text-base">Download</p>
                    </div>
                </div>
                </StaticTile>
            </Link>

            {/* TERMINAL TILE */}
            <div className="col-span-1 sm:col-span-2 md:col-span-3 xl:col-span-4 h-48">
                <TerminalTile className="h-full" />
            </div>
            </div>

            {/* MOBILE DOCK */}
            <div className="mt-6 md:hidden">
            <ContactDock />
            </div>
        </main>

        {/* FOOTER */}
        <footer className="mt-8 border-t border-border pt-6 md:mt-12">
            <p className="text-center text-xs text-muted-foreground">
            © 2025 • Inspired by Windows Phone Lumia UI
            </p>
        </footer>
        </>
    );
}