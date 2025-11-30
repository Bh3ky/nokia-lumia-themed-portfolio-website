// components/terminal-tile.tsx
"use client"
import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";

type Line = { id: number; text: string; type?: "out" | "in" | "sys" };

const initialLines: Line[] = [
    { id: 1, text: "Welcome — Type `help` to see available commands.", type: "sys" },
];

export default function TerminalTile({ className }: { className?: string }) {
    const [lines, setLines] = useState<Line[]>(initialLines);
    const [input, setInput] = useState("");
    const [history, setHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState<number | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const idRef = useRef(2);

    useEffect(() => {
        // focus on mount
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        // auto-scroll
        if (containerRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [lines]);

    function pushLine(text: string, type: Line["type"] = "out") {
        setLines((l) => [...l, { id: idRef.current++, text, type }]);
    }

    function runCommand(raw: string) {
        const cmd = raw.trim();
        if (!cmd) return;

        pushLine(`$ ${cmd}`, "in");
        setHistory((h) => [cmd, ...h].slice(0, 50));
        setHistoryIndex(null);

        const [base, ...rest] = cmd.split(" ");
        const arg = rest.join(" ");

        switch (base.toLowerCase()) {
        case "help":
            pushLine("Available: help, about, clear, echo, github, resume", "sys");
            break;
        case "about":
            pushLine("I'm a small interactive terminal embedded in this tile. Try `help`.", "sys");
            break;
        case "clear":
            setLines([]);
            break;
        case "echo":
            pushLine(arg || " ", "sys");
            break;
        case "github":
            pushLine("Open your GitHub profile: https://github.com/yourusername", "sys");
            break;
        case "resume":
            pushLine("Download resume at: /assets/resume.pdf", "sys");
            break;
        default:
            pushLine(`Command not found: ${base}. Try \`help\`.`, "sys");
        }
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === "Enter") {
        runCommand(input);
        setInput("");
        } else if (e.key === "ArrowUp") {
        e.preventDefault();
        // cycle history
        if (history.length === 0) return;
        setHistoryIndex((prev) => {
            const next = prev === null ? 0 : Math.min(history.length - 1, prev + 1);
            const val = history[next] ?? "";
            setInput(val);
            return next;
        });
        } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (history.length === 0) return;
        setHistoryIndex((prev) => {
            if (prev === null) return null;
            const next = prev - 1;
            const val = next >= 0 ? history[next] : "";
            setInput(val);
            return next >= 0 ? next : null;
        });
        } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        setLines([]);
        }
    }

    return (
        <div className={clsx("rounded-lg overflow-hidden", "bg-card border border-border", className)}>
        <div className="flex flex-col h-full">
            {/* Title bar / MacBook style */}
            <div className="flex items-center gap-2 px-3 py-2 bg-background/60 border-b border-border">
            <div className="flex items-center gap-2">
                {/* macOS dots */}
                <span className="h-3 w-3 rounded-full bg-red-500"></span>
                <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
                <span className="h-3 w-3 rounded-full bg-green-500"></span>
            </div>
            <div className="ml-2 text-xs text-muted-foreground font-medium">bash — local</div>
            </div>

            {/* Terminal content */}
            <div ref={containerRef} className="flex-1 p-3 overflow-auto min-h-[120px] max-h-[250px]">
            <div className="font-mono text-sm leading-relaxed">
                {lines.length === 0 && (
                <div className="text-muted-foreground text-xs italic">Terminal cleared — type `help`.</div>
                )}
                {lines.map((line) => (
                <div
                    key={line.id}
                    className={clsx("whitespace-pre-wrap py-0.5", {
                    "text-muted-foreground text-xs": line.type === "sys",
                    "text-foreground": line.type === "out",
                    "text-primary font-medium": line.type === "in",
                    })}
                >
                    {line.text}
                </div>
                ))}
            </div>
            </div>

            {/* Input area */}
            <div className="px-3 py-2 border-t border-border bg-background/40">
            <div className="flex items-center gap-3">
                <div className="font-mono text-xs text-primary select-none">$</div>
                <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent outline-none text-sm font-mono text-foreground placeholder:text-muted-foreground"
                placeholder="Type a command (help)"
                aria-label="Terminal input"
                />
                <button
                onClick={() => {
                    runCommand(input);
                    setInput("");
                    inputRef.current?.focus();
                }}
                className="text-xs px-3 py-1 rounded bg-primary/10 hover:bg-primary/20 transition text-primary"
                >
                Run
                </button>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">Tip: Ctrl+L clears the terminal</div>
            </div>
        </div>
        </div>
    );
}