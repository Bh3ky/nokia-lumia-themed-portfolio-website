import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface StaticTileProps {
    children: ReactNode
    className?: string
    size?: "small" | "medium" | "large" | "wide" | "tall"
    }

    export function StaticTile({ children, className, size = "medium" }: StaticTileProps) {
    const sizeClasses = {
        small: "col-span-1 row-span-1 aspect-square",
        medium: "col-span-1 row-span-1 aspect-square md:col-span-2 md:row-span-2",
        large: "col-span-2 row-span-2 aspect-square",
        wide: "col-span-2 row-span-1",
        tall: "col-span-1 row-span-2",
    }

    return (
        <div
        className={cn(
            "relative overflow-hidden bg-card transition-all duration-300 hover:bg-accent",
            sizeClasses[size],
            className,
        )}
        >
        {children}
        </div>
    )
}
