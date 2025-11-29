import Link from "next/link"
import { ArrowLeft, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export default function NotesPage() {
  const notes = [
    {
      title: "React Suspense Pattern",
      content: "Implementing lazy loading with React.lazy() and Suspense for better code splitting.",
      tags: ["React", "Performance"],
      date: "Today",
    },
    {
      title: "CSS Grid Auto-fit",
      content: "Use grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)) for responsive grids.",
      tags: ["CSS", "Layout"],
      date: "Yesterday",
    },
    {
      title: "TypeScript Utility Types",
      content: "Partial<T>, Pick<T>, Omit<T> are incredibly useful for type manipulation.",
      tags: ["TypeScript"],
      date: "2 days ago",
    },
    {
      title: "Git Workflow",
      content: "Always create feature branches, squash commits before merging to keep history clean.",
      tags: ["Git", "Workflow"],
      date: "3 days ago",
    },
    {
      title: "API Design Tip",
      content: "Use consistent naming conventions and proper HTTP status codes for REST APIs.",
      tags: ["API", "Backend"],
      date: "1 week ago",
    },
  ]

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
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Notes</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">{"> quick_thoughts"}</h1>
            <p className="mt-2 text-sm text-muted-foreground">Ideas, snippets, and things worth remembering</p>
          </div>
          <ThemeToggle />
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {notes.map((note, index) => (
            <div key={index} className="border border-border bg-card p-5 transition-all hover:border-primary">
              <div className="mb-3 flex items-start justify-between">
                <h3 className="font-bold text-foreground">{note.title}</h3>
                <span className="text-xs text-muted-foreground">{note.date}</span>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{note.content}</p>
              <div className="flex flex-wrap gap-2">
                {note.tags.map((tag, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1 bg-secondary px-2 py-1 text-xs text-secondary-foreground"
                  >
                    <Tag className="h-3 w-3" />
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <p className="text-center text-xs text-muted-foreground">
            Add your own notes and snippets to this collection
          </p>
        </div>
      </div>
    </main>
  )
}
