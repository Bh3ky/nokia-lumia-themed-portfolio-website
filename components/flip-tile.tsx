// components/flip-tile.tsx
import React, { useEffect, useState, useRef } from "react";
import clsx from "clsx";
import Image from "next/image";
import { Icon } from "lucide-react";

type Props = {
    className?: string;
    frontContent?: React.ReactNode | string;
    backImage?: string; // image path
    backIcon?: React.ReactNode; // lucide icon component instance
    flipInterval?: number; // ms
};

export default function FlipTile({
    className,
    frontContent,
    backImage,
    backIcon,
    flipInterval = 4000,
}: Props) {
    const [flipped, setFlipped] = useState(false);
    const intervalRef = useRef<number | null>(null);

    useEffect(() => {
        // create an interval that toggles flip
        intervalRef.current = window.setInterval(() => setFlipped((v) => !v), flipInterval);
        return () => {
        if (intervalRef.current) window.clearInterval(intervalRef.current);
        };
    }, [flipInterval]);

    return (
        <div
        className={clsx(
            "relative perspective-1000", // custom utility in tailwind may be added; if not, it still works
            className
        )}
        aria-hidden
        >
        <div
            className={clsx(
            "w-full h-full rounded-lg transition-transform duration-700 transform-style-preserve-3d",
            flipped ? "rotate-y-180" : "rotate-y-0"
            )}
            style={{
            transformStyle: "preserve-3d",
            }}
        >

            <div className={`flip-tile relative ${className} perspective-1000`}>
                {/* Front */}
                <div
                    className="absolute inset-0 rounded-lg flex flex-col justify-center items-start backface-hidden p-4 text-muted-foreground bg-card border border-border"
                    style={{ WebkitBackfaceVisibility: "hidden", backfaceVisibility: "hidden", transform: "rotateY(0deg)" }}
                >
                    <div className="text-sm font-semibold tracking-wide justify-center text-foreground text-center">
                    {frontContent}
                    </div>
                </div>

                {/* Back */}
                <div
                    className="absolute inset-0 rounded-lg backface-hidden overflow-hidden"
                    style={{
                    WebkitBackfaceVisibility: "hidden",
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    }}
                >
                    {backImage ? (
                    <img
                        src={backImage}
                        alt={frontContent + " UI"}
                        className="w-full h-full object-cover"
                    />
                    ) : backIcon ? (
                    <div className="p-4">{backIcon}</div>
                    ) : (
                    <div className="p-4 text-xs text-muted-foreground">No preview</div>
                    )}
                </div>
            </div>
        </div>
        </div>
    );
}