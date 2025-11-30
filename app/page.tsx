"use client"

import StaticTile from "@/components/static-tile"
import FlipTile from "@/components/flip-tile"
import TerminalTile from "@/components/terminal-tile"

import { BookOpen, FileText, Activity, Quote, Terminal, Circle, FileDown, Info } from "lucide-react"
import Link from "next/link"

import ContactDock from "@/components/vertical-dock"

export default function Home() {
    return (
        <main className="w-full min-h-screen p-6 xl:p-10 bg-background text-foreground">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3 xl:grid-cols-6">
            {/* Row 1 */}
            <StaticTile className="col-span-1 md:col-span-3 xl:col-span-2 h-48">
            <div className="flex items-center justify-center h-full">
                <img src="/assets/profile.jpg" alt="Profile" className="w-28 h-28 rounded-full object-cover" />
            </div>
            </StaticTile>

            <StaticTile className="col-span-1 xl:col-span-4 h-48">
                <div className="flex h-full flex-col p-6 gap-4">
                    <Info className="w-6 h-6 text-muted-foreground" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    About
                    </h3>
                    <p className="text-sm leading-relaxed">
                        Crafting digital experiences with clean code and thoughtful design.
                    </p>
                </div>
            </StaticTile>

            {/* Vertical dock */}
            <ContactDock />

            {/* Row 2 — two flip tiles 
            <FlipTile className="col-span-1 md:col-span-3 xl:col-span-3 h-40" frontContent="Side Project" backImage="/assets/mobile-ui.png" flipInterval={3500} />
            <FlipTile className="col-span-1 md:col-span-3 xl:col-span-3 h-40" frontContent="Tooling" backIcon={<Terminal className="h-10 w-10 text-muted-foreground" />} flipInterval={4200} />
            */}

            {/* Row 3 — blog + notes */}
            <Link href="/blog">
            <StaticTile className="col-span-1 md:col-span-1 xl:col-span-3 h-28">
                <div className="flex h-full flex-col justify-between p-4">
                <BookOpen className="h-6 w-6 text-muted-foreground" />
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Blog</h3>
                    <p className="text-sm">Latest Posts</p>
                </div>
                </div>
            </StaticTile>
            </Link>

            <Link href="/notes">
            <StaticTile className="col-span-1 md:col-span-1 xl:col-span-3 h-28">
                <div className="flex h-full flex-col justify-between p-4">
                <FileText className="h-6 w-6 text-muted-foreground" />
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Notes</h3>
                    <p className="text-sm">Ideas & Snippets</p>
                </div>
                </div>
            </StaticTile>
            </Link>

            {/* Featured heading */}
            <h2 className="col-span-6 text-xl xl:text-2xl font-semibold mt-8">Featured Projects</h2>

            {/* Featured project flip tiles */}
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

            {/* BIG github activity tile */}
            <Link href="/github" className="col-span-6">
            <StaticTile className="h-36 flex items-center p-6 cursor-pointer hover:scale-[1.02] transition-all">
                <Activity className="h-10 w-10 mr-4 text-muted-foreground" />
                <div>
                <h3 className="text-lg font-bold uppercase tracking-wider">GitHub Activity</h3>
                <p className="text-xs text-muted-foreground">Recent commits & contributions</p>
                </div>
            </StaticTile>
            </Link>

            {/* Row — status, interactive terminal, resume */}
            <StaticTile className="col-span-2 md:col-span-1 xl:col-span-1 h-28">
                <div className="flex h-full flex-col justify-between p-4">
                    <Circle className="h-6 w-6 text-muted-foreground" />
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</h3>
                        <p className="text-sm">Online 🟢</p>
                    </div>
                </div>
            </StaticTile>


            <Link href="/resume" className="col-span-2 md:col-span-1 xl:col-span-1">
            <StaticTile className="h-28">
                <div className="flex h-full flex-col justify-between p-4">
                    <FileDown className="h-6 w-6 text-muted-foreground" />
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Resume</h3>
                        <p className="text-sm">Download</p>
                    </div>
                </div>
            </StaticTile>
            </Link>

            {/* TerminalTile placed here — interactive in-place */}
            <div className="col-span-2 md:col-span-3 xl:col-span-4 h-48">
            <TerminalTile className="h-full" />
            </div>

        </div>

        <ContactDock />

        <footer className="mt-8 border-t border-border pt-6 md:mt-12">
            <p className="text-center text-xs text-muted-foreground">© 2025 • Inspired by Windows Phone Lumia UI</p>
        </footer>
        </main>
    );
}