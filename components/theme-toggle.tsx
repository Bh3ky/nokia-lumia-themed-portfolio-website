"use client";

import { useTheme } from "@/components/theme-provider";
import { FaSun, FaMoon } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const isDark = theme === "dark";

    const iconColor = isDark ? "#ffffff" : "#000000";
    const tileBg = isDark ? "#2b2b2b" : "#f2f2f2";
    const tileHover = isDark ? "#3b3b3b" : "#e1e1e1";

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            style={{
                backgroundColor: tileBg,
                transition: "background-color 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = tileHover)}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = tileBg)}
        className="h-12 w-12 rounded-xl flex items-center justify-center"
        >
        {isDark ? (
            <FaMoon size={30} color={iconColor} />
        ) : (
            <FaSun size={30} color={iconColor} />
        )}
        </Button>
    );
    }


