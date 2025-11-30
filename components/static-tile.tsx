"use client"

// components/static-tile.tsx
import React from "react";
import clsx from "clsx";

type Props = React.PropsWithChildren<{
    className?: string;
    as?: "div" | "button" | "a";
    onClick?: () => void;
}>;

export default function StaticTile({ children, className, as = "div", onClick }: Props) {
    const base = "rounded-lg p-0 overflow-hidden shadow-sm transition-all";
    const theme = "bg-card border border-border text-foreground"; // theme-aware classes used in your project
    const classes = clsx(base, theme, className);

    if (as === "button") {
        return (
        <button className={classes} onClick={onClick} type="button">
            {children}
        </button>
        );
    }

    if (as === "a") {
        return (
        <a className={classes} onClick={onClick}>
            {children}
        </a>
        );
    }

    return <div className={classes}>{children}</div>;
}
