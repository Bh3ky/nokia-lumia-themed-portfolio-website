import Link from "next/link"
import { ArrowLeft, Star, GitFork, GitCommit, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export default function GitHubPage() {
  // Dummy data - you can replace this with real GitHub API data
  const activities = [
    {
      repo: "awesome-project",
      action: "Pushed 3 commits",
      date: "2 hours ago",
      stars: 42,
      forks: 12,
    },
    {
      repo: "portfolio-site",
      action: "Created new branch",
      date: "5 hours ago",
      stars: 18,
      forks: 3,
    },
    {
      repo: "react-components",
      action: "Merged pull request",
      date: "1 day ago",
      stars: 156,
      forks: 34,
    },
    {
      repo: "api-server",
      action: "Updated README.md",
      date: "2 days ago",
      stars: 89,
      forks: 21,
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
              <span className="text-xs uppercase tracking-widest text-muted-foreground">GitHub Activity</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">{"> recent_activity"}</h1>
          </div>
          <ThemeToggle />
        </header>

        <div className="space-y-3">
          {activities.map((activity, index) => (
            <div
              key={index}
              className="group border border-border bg-card p-4 transition-all hover:border-primary md:p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <GitCommit className="h-4 w-4 text-primary" />
                    <h3 className="font-bold text-foreground">{activity.repo}</h3>
                  </div>
                  <p className="mb-3 text-sm text-muted-foreground">{activity.action}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3" />
                      {activity.stars}
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork className="h-3 w-3" />
                      {activity.forks}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {activity.date}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <p className="text-center text-xs text-muted-foreground">
            Connect your GitHub account to see real-time activity
          </p>
        </div>
      </div>
    </main>
  )
}
