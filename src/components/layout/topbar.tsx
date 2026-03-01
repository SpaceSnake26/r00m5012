"use client";

import * as React from "react";
import { Moon, Sun, Search, Activity } from "lucide-react";
import { useTheme } from "next-themes";
import { useAppStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar";

export function Topbar() {
    const { setTheme, theme } = useTheme();
    const { isMetronomeActive, toggleMetronome } = useAppStore();
    const { toggleSidebar } = useSidebar();

    React.useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Toggle dark mode (d)
            if (e.key === "d" && !e.ctrlKey && !e.metaKey && e.target === document.body) {
                setTheme(theme === "dark" ? "light" : "dark");
            }
            // Toggle metronome (m)
            if (e.key === "m" && !e.ctrlKey && !e.metaKey && e.target === document.body) {
                toggleMetronome();
            }
            // Toggle sidebar/search (g) - let's just toggle sidebar for MVP
            if (e.key === "g" && !e.ctrlKey && !e.metaKey && e.target === document.body) {
                toggleSidebar();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [theme, setTheme, toggleMetronome, toggleSidebar]);

    return (
        <header className="h-16 border-b flex items-center justify-between px-4 bg-background z-10 sticky top-0">
            <div className="flex items-center gap-2">
                <SidebarTrigger />
                <span className="font-semibold text-lg md:hidden">Room 5012</span>
            </div>
            <div className="flex items-center gap-2">
                <Button
                    variant={isMetronomeActive ? "default" : "outline"}
                    size="icon"
                    onClick={toggleMetronome}
                    title="Toggle Metronome (m)"
                    aria-label="Toggle Metronome"
                >
                    <Activity className={`h-4 w-4 ${isMetronomeActive ? "animate-pulse" : ""}`} />
                </Button>
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    title="Toggle Theme (d)"
                    aria-label="Toggle Theme"
                >
                    <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                </Button>
            </div>
        </header>
    );
}
