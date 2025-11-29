"use client"

import { type ReactNode, useState, useEffect } from "react"
import { cn } from "@/lib/utils"

interface FlipTileProps {
    frontContent: ReactNode
    backContent?: ReactNode
    className?: string
    flipInterval?: number
    size?: "small" | "medium" | "large" | "wide" | "tall"
    }

    export function FlipTile({
    frontContent,
    backContent,
    className,
    flipInterval = 5000,
    size = "medium",
    }: FlipTileProps) {
    const [isFlipped, setIsFlipped] = useState(false)

    useEffect(() => {
        if (!backContent) return

        const interval = setInterval(() => {
        setIsFlipped((prev) => !prev)
        }, flipInterval)

        return () => clearInterval(interval)
    }, [backContent, flipInterval])

    const sizeClasses = {
        small: "col-span-1 row-span-1 aspect-square",
        medium: "col-span-1 row-span-1 aspect-square md:col-span-2 md:row-span-2",
        large: "col-span-2 row-span-2 aspect-square",
        wide: "col-span-2 row-span-1",
        tall: "col-span-1 row-span-2",
    }

    return (
        <div className={cn("flip-tile relative overflow-hidden bg-card", sizeClasses[size], className)}>
        <div className={cn("absolute inset-0 backface-hidden", isFlipped ? "flip-exit" : "flip-enter")}>
            {isFlipped && backContent ? backContent : frontContent}
        </div>
        </div>
    )
}
