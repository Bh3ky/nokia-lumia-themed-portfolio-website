// vertical-dock.tsx

"use client";

import { useTheme } from "next-themes";
import styles from "./ui/ContactDock.module.css";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { MdEmail } from "react-icons/md"

export default function ContactDock() {
    const { theme } = useTheme();

    // Auto-set colors based on current theme
    const isDark = theme == "dark";

    const iconColor = isDark ? "#ffffff" : "#000000";
    const tileBg = isDark ? "#2b2b2b" : "#f2f2f2";
    const tileHover = isDark ? "#3b3b3b" : "#e1e1e1";


    return (
        <div className={styles.contactDock}>
            <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener referrer"
                className={styles.iconBtn}
                style={{ backgroundColor: tileBg, color: iconColor }}
            >
                <FaGithub />
            </a>
            <a
                href="https://twitter.com/yourusername"
                target="_blank"
                rel="noopener referrer"
                className={styles.iconBtn}
                style={{ backgroundColor: tileBg, color: iconColor }}
            >
                <FaTwitter />
            </a>
            <a
                href="mailto:youremail@example.com"
                className={styles.iconBtn}
                style={{ backgroundColor: tileBg, color: iconColor }}
            >
                <MdEmail />
            </a>
            <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener referrer"
                className={styles.iconBtn}
                style={{ backgroundColor: tileBg, color: iconColor }}
            >
                <FaLinkedin />
            </a>
        </div>
    );
};
