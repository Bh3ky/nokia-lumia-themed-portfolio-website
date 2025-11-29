"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export default function QuotesPage() {
  const quotes = [
    {
      text: "Code is like humor. When you have to explain it, it's bad.",
      author: "Cory House",
    },
    {
      text: "First, solve the problem. Then, write the code.",
      author: "John Johnson",
    },
    {
      text: "The best error message is the one that never shows up.",
      author: "Thomas Fuchs",
    },
    {
      text: "Simplicity is the soul of efficiency.",
      author: "Austin Freeman",
    },
    {
      text: "Make it work, make it right, make it fast.",
      author: "Kent Beck",
    },
  ]

  const [currentQuote, setCurrentQuote] = useState(0)

  const nextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % quotes.length)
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
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Daily Quotes</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">{"> inspiration"}</h1>
          </div>
          <ThemeToggle />
        </header>

        <div className="border border-border bg-card p-8 md:p-12">
          <div className="mb-8 text-6xl text-muted-foreground">"</div>
          <blockquote className="mb-8">
            <p className="mb-4 text-xl leading-relaxed text-foreground md:text-2xl">{quotes[currentQuote].text}</p>
            <footer className="text-sm text-muted-foreground">— {quotes[currentQuote].author}</footer>
          </blockquote>
          <Button onClick={nextQuote} variant="outline" className="gap-2 bg-transparent">
            <RefreshCw className="h-4 w-4" />
            Next Quote
          </Button>
        </div>

        <div className="mt-8 border border-border bg-muted p-6">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-muted-foreground">All Quotes</h2>
          <div className="space-y-4">
            {quotes.map((quote, index) => (
              <div
                key={index}
                className={`cursor-pointer border-l-2 p-3 transition-colors ${
                  index === currentQuote ? "border-primary bg-card" : "border-border hover:border-primary"
                }`}
                onClick={() => setCurrentQuote(index)}
              >
                <p className="mb-1 text-sm text-foreground">{quote.text}</p>
                <p className="text-xs text-muted-foreground">— {quote.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
