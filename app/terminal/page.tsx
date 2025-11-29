"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

type Message = {
  type: "input" | "output"
  content: string
}

export default function TerminalPage() {
  const [messages, setMessages] = useState<Message[]>([
    { type: "output", content: "Welcome to the interactive terminal!" },
    { type: "output", content: 'Type "help" to see available commands.' },
  ])
  const [input, setInput] = useState("")
  const terminalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [messages])

  const commands: Record<string, string> = {
    help: "Available commands: about, skills, contact, projects, clear, help",
    about: "I'm a developer and designer who loves creating beautiful, functional web experiences.",
    skills: "React, Next.js, TypeScript, Node.js, Tailwind CSS, Figma, Docker, AWS",
    contact: "Email: your.email@example.com | GitHub: github.com/yourusername",
    projects:
      "1. E-Commerce Platform - Full-stack solution\n2. AI Chat Interface - Real-time messaging\n3. Portfolio Site - Windows Phone inspired design",
    clear: "__CLEAR__",
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const newMessages: Message[] = [{ type: "input", content: `> ${input}` }]

    const command = input.toLowerCase().trim()
    if (command === "clear") {
      setMessages([])
    } else if (commands[command]) {
      newMessages.push({ type: "output", content: commands[command] })
      setMessages([...messages, ...newMessages])
    } else {
      newMessages.push({ type: "output", content: `Command not found: ${input}. Type "help" for available commands.` })
      setMessages([...messages, ...newMessages])
    }

    setInput("")
  }

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 flex items-start justify-between">
          <div>
            <Link href="/">
              <Button variant="ghost" size="sm" className="mb-4 -ml-2">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
            </Link>
            <div className="mb-2 flex items-center gap-2">
              <div className="h-1 w-12 bg-primary"></div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Interactive Terminal</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">{"> terminal"}</h1>
          </div>
          <ThemeToggle />
        </header>

        <div className="border border-border bg-card">
          <div className="border-b border-border bg-secondary p-2 px-4">
            <span className="text-xs text-secondary-foreground">bash ~ portfolio</span>
          </div>
          <div ref={terminalRef} className="h-[500px] overflow-y-auto p-4 font-mono text-sm">
            {messages.map((msg, index) => (
              <div key={index} className={`mb-2 ${msg.type === "input" ? "text-primary" : "text-foreground"}`}>
                {msg.content.split("\n").map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="border-t border-border bg-card p-4">
            <div className="flex items-center gap-2">
              <span className="text-primary">{">"}</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent font-mono text-sm text-foreground outline-none"
                placeholder="Type a command..."
                autoFocus
              />
            </div>
          </form>
        </div>
      </div>
    </main>
  )
}
