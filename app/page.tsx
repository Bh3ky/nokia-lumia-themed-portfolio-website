import { FlipTile } from "@/components/flip-tile"
import { StaticTile } from "@/components/static-tile"
import { Github, Mail, Terminal, Quote, BookOpen, FileText, Activity } from "lucide-react"
import Link from "next/link"

import ContactDock from "@/components/vertical-dock"
import styles from "./page.module.css"

export default function Home() {
    return (
        <main className="min-h-screen bg-background p-4 md:p-8">
        <div className="mx-auto max-w-7xl">

            {/* Metro Tile Grid */}
            <div className="grid auto-rows-[120px] grid-cols-2 gap-2 md:auto-rows-[160px] md:grid-cols-4 md:gap-4">
            <FlipTile
                size="small"
                flipInterval={4000}
                frontContent={
                <div className="flex h-full items-center justify-center p-2">
                    <div className="h-16 w-16 rounded-full bg-primary md:h-20 md:w-20" />
                </div>
                }
                backContent={
                <div className="flex h-full items-center justify-center p-2">
                    <img
                    src="/professional-developer-portrait.png"
                    alt="Profile"
                    className="h-16 w-16 rounded-full object-cover md:h-20 md:w-20"
                    />
                </div>
                }
            />

            {/* About */}
            <StaticTile size="wide">
                <div className="flex h-full flex-col justify-between p-4 md:p-6">
                <div>
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">About</h3>
                    <p className="text-xs leading-relaxed text-foreground md:text-sm">
                    Crafting digital experiences with clean code and thoughtful design.
                    </p>
                </div>
                </div>
            </StaticTile>

            <FlipTile
                size="small"
                flipInterval={3500}
                className="bg-secondary"
                frontContent={
                <div className="flex h-full items-center justify-center p-4">
                    <span className="text-center text-xs font-bold uppercase text-secondary-foreground md:text-sm">
                    React
                    </span>
                </div>
                }
                backContent={
                <div className="flex h-full items-center justify-center p-4">
                    <span className="text-center text-xs font-bold uppercase text-secondary-foreground md:text-sm">
                    Next.js
                    </span>
                </div>
                }
            />

            <Link href="/quotes">
                <StaticTile size="wide" className="group cursor-pointer transition-all hover:scale-[1.02]">
                <div className="flex h-full flex-col justify-between p-4 md:p-6">
                    <div className="flex items-start justify-between">
                    <Quote className="h-6 w-6 text-muted-foreground md:h-8 md:w-8" />
                    </div>
                    <div>
                    <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">Daily Quote</h3>
                    <p className="text-xs italic text-foreground md:text-sm">
                        "Code is like humor. When you have to explain it, it's bad."
                    </p>
                    </div>
                </div>
                </StaticTile>
            </Link>

            <FlipTile
                size="small"
                flipInterval={3000}
                className="bg-muted"
                frontContent={
                <div className="flex h-full items-center justify-center p-4">
                    <span className="text-center text-xs font-bold uppercase text-foreground md:text-sm">TypeScript</span>
                </div>
                }
                backContent={
                <div className="flex h-full items-center justify-center p-4">
                    <span className="text-center text-xs font-bold uppercase text-foreground md:text-sm">Node.js</span>
                </div>
                }
            />

            {/* Stats Flip Tile */}
            <FlipTile
                size="small"
                flipInterval={4500}
                className="bg-accent"
                frontContent={
                <div className="flex h-full flex-col items-center justify-center p-4">
                    <div className="text-2xl font-bold text-accent-foreground md:text-4xl">50+</div>
                    <div className="mt-1 text-xs text-muted-foreground">Projects</div>
                </div>
                }
                backContent={
                <div className="flex h-full flex-col items-center justify-center p-4">
                    <div className="text-2xl font-bold text-accent-foreground md:text-4xl">5+</div>
                    <div className="mt-1 text-xs text-muted-foreground">Years Exp</div>
                </div>
                }
            />

            <FlipTile
                size="small"
                flipInterval={4000}
                className="bg-secondary"
                frontContent={
                <div className="flex h-full items-center justify-center p-4">
                    <span className="text-center text-xs font-bold uppercase text-secondary-foreground md:text-sm">
                    Tailwind
                    </span>
                </div>
                }
                backContent={
                <div className="flex h-full items-center justify-center p-4">
                    <span className="text-center text-xs font-bold uppercase text-secondary-foreground md:text-sm">
                    Framer
                    </span>
                </div>
                }
            />

            <Link href="/blog">
                <StaticTile size="wide" className="group cursor-pointer bg-card transition-all hover:scale-[1.02]">
                <div className="flex h-full flex-col justify-between p-4 md:p-6">
                    <div className="flex items-center justify-between">
                    <BookOpen className="h-5 w-5 text-muted-foreground md:h-6 md:w-6" />
                    <div className="h-px w-8 bg-border"></div>
                    </div>
                    <div>
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Blog</h3>
                    <h4 className="mb-1 text-sm font-bold text-foreground md:text-base">Latest Posts</h4>
                    <p className="text-xs text-muted-foreground">Thoughts & tutorials</p>
                    </div>
                </div>
                </StaticTile>
            </Link>

            {/* Social Links */}
            <StaticTile size="small" className="group cursor-pointer bg-accent">
                <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center justify-center"
                >
                <Github className="h-8 w-8 text-accent-foreground transition-transform group-hover:scale-110 md:h-12 md:w-12" />
                </a>
            </StaticTile>

            <StaticTile size="small" className="group cursor-pointer bg-muted">
                <a href="mailto:your.email@example.com" className="flex h-full items-center justify-center">
                <Mail className="h-8 w-8 text-foreground transition-transform group-hover:scale-110 md:h-12 md:w-12" />
                </a>
            </StaticTile>

            <Link href="/notes">
                <StaticTile size="wide" className="group cursor-pointer transition-all hover:scale-[1.02]">
                <div className="flex h-full flex-col justify-between p-4 md:p-6">
                    <div className="flex items-center justify-between">
                    <FileText className="h-5 w-5 text-muted-foreground md:h-6 md:w-6" />
                    </div>
                    <div>
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Notes</h3>
                    <h4 className="mb-1 text-sm font-bold text-foreground md:text-base">Quick Thoughts</h4>
                    <p className="text-xs text-muted-foreground">Ideas & snippets</p>
                    </div>
                </div>
                </StaticTile>
            </Link>

            {/* Experience */}
            <StaticTile size="small">
                <div className="flex h-full flex-col justify-between p-4 md:p-6">
                <div>
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Experience</h3>
                    <h4 className="mb-1 text-xs font-bold text-foreground md:text-sm">Senior Dev</h4>
                    <p className="text-xs text-muted-foreground">2020—Now</p>
                </div>
                </div>
            </StaticTile>

            {/* Additional Skill Tiles */}
            <FlipTile
                size="small"
                flipInterval={3200}
                className="bg-muted"
                frontContent={
                <div className="flex h-full items-center justify-center p-4">
                    <span className="text-center text-xs font-bold uppercase text-foreground md:text-sm">Figma</span>
                </div>
                }
                backContent={
                <div className="flex h-full items-center justify-center p-4">
                    <span className="text-center text-xs font-bold uppercase text-foreground md:text-sm">Webflow</span>
                </div>
                }
            />

            <FlipTile
                size="small"
                flipInterval={3800}
                className="bg-accent"
                frontContent={
                <div className="flex h-full items-center justify-center p-4">
                    <span className="text-center text-xs font-bold uppercase text-accent-foreground md:text-sm">
                    Docker
                    </span>
                </div>
                }
                backContent={
                <div className="flex h-full items-center justify-center p-4">
                    <span className="text-center text-xs font-bold uppercase text-accent-foreground md:text-sm">AWS</span>
                </div>
                }
            />

            <Link href="/terminal" className="col-span-2">
                <StaticTile
                size="wide"
                className="group cursor-pointer bg-card border border-primary/20 transition-all hover:scale-[1.02] hover:border-primary/50"
                >
                <div className="flex h-full items-center gap-4 p-4 md:p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded bg-primary/10 md:h-16 md:w-16">
                    <Terminal className="h-6 w-6 text-primary md:h-8 md:w-8" />
                    </div>
                    <div className="flex-1">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-foreground md:text-base">Terminal</h3>
                    <p className="text-xs text-muted-foreground">Interactive commands & info</p>
                    <div className="mt-2 flex items-center gap-1">
                        <span className="text-xs text-primary">$</span>
                        <span className="text-xs text-muted-foreground font-mono">help</span>
                        <span className="animate-pulse text-primary">_</span>
                    </div>
                    </div>
                </div>
                </StaticTile>
            </Link>

            <Link href="/github" className="col-span-2">
                <StaticTile size="wide" className="group cursor-pointer bg-accent transition-all hover:scale-[1.02]">
                <div className="flex h-full items-center gap-4 p-4 md:p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded bg-background/20 md:h-16 md:w-16">
                    <Activity className="h-6 w-6 text-accent-foreground md:h-8 md:w-8" />
                    </div>
                    <div className="flex-1">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-accent-foreground md:text-base">
                        GitHub Activity
                    </h3>
                    <p className="text-xs text-muted-foreground">Recent commits & contributions</p>
                    <div className="mt-2 flex gap-1">
                        {[...Array(7)].map((_, i) => (
                        <div
                            key={i}
                            className={`h-2 w-2 rounded-sm ${
                            i % 3 === 0 ? "bg-primary" : i % 2 === 0 ? "bg-primary/50" : "bg-background/30"
                            }`}
                        />
                        ))}
                    </div>
                    </div>
                </div>
                </StaticTile>
            </Link>
            </div>

            <ContactDock />

            {/* Footer */}
            <footer className="mt-8 border-t border-border pt-6 md:mt-12">
            <p className="text-center text-xs text-muted-foreground">© 2025 • Inspired by Windows Phone Lumia UI</p>
            </footer>
        </div>
        </main>
    )
}
