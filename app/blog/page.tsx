import Link from "next/link"
import { ArrowLeft, Calendar, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export default function BlogPage() {
  const posts = [
    {
      title: "Building Scalable Systems",
      excerpt: "Learn how to design and implement systems that scale efficiently with your growing user base.",
      date: "Nov 28, 2024",
      readTime: "8 min read",
      slug: "building-scalable-systems",
    },
    {
      title: "React Performance Optimization",
      excerpt: "Practical tips and techniques to make your React applications faster and more responsive.",
      date: "Nov 15, 2024",
      readTime: "6 min read",
      slug: "react-performance",
    },
    {
      title: "TypeScript Best Practices",
      excerpt: "Essential patterns and practices for writing maintainable TypeScript code in large projects.",
      date: "Oct 30, 2024",
      readTime: "10 min read",
      slug: "typescript-best-practices",
    },
    {
      title: "Modern CSS Techniques",
      excerpt: "Exploring the latest CSS features and how to use them effectively in production applications.",
      date: "Oct 12, 2024",
      readTime: "7 min read",
      slug: "modern-css",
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
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Blog</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">{"> thoughts_and_tutorials"}</h1>
            <p className="mt-2 text-sm text-muted-foreground">Sharing knowledge about web development and design</p>
          </div>
          <ThemeToggle />
        </header>

        <div className="space-y-4">
          {posts.map((post, index) => (
            <article
              key={index}
              className="group border border-border bg-card p-6 transition-all hover:border-primary md:p-8"
            >
              <h2 className="mb-3 text-xl font-bold text-foreground transition-colors group-hover:text-primary md:text-2xl">
                {post.title}
              </h2>
              <p className="mb-4 leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {post.date}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readTime}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
