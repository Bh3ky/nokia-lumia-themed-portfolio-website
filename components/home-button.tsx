"use client";

import Link from "next/link";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { FaHome } from "react-icons/fa";

export default function HomeButton() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const iconColor = isDark ? "#ffffff" : "#000000";
    const tileBg = isDark ? "#2b2b2b" : "#f2f2f2";
    const tileHover = isDark ? "#3b3b3b" : "#e1e1e1";

    return (
        <Button
        asChild
        variant="ghost"
        size="icon"
        style={{
            backgroundColor: tileBg,
            transition: "background-color 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = tileHover)}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = tileBg)}
        className="h-12 w-12 rounded-xl flex items-center justify-center"
        >
        <Link href="/">
            <FaHome size={50} color={iconColor} />
        </Link>
        </Button>
    );
}

