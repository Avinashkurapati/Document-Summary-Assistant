"use client";

import { Sun, Moon, Laptop } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { ThemeMode } from "@/types/theme";

export function ThemeToggle() {
  const { theme, setTheme, mounted } = useTheme();

  if (!mounted) {
    return <div className="w-24 h-8 rounded-full bg-black/5 dark:bg-white/10 animate-pulse" />;
  }

  const options: {
    mode: ThemeMode;
    icon: typeof Sun;
    label: string;
    activeColor: string;
  }[] = [
    { mode: "light", icon: Sun, label: "Light", activeColor: "text-amber-500" },
    { mode: "dark", icon: Moon, label: "Dark", activeColor: "text-blue-400" },
    { mode: "system", icon: Laptop, label: "System", activeColor: "text-indigo-500" },
  ];

  return (
    <div className="flex items-center p-1 rounded-full bg-black/10 dark:bg-white/10 backdrop-blur-xl border border-black/10 dark:border-white/15 shadow-sm">
      {options.map(({ mode, icon: Icon, label, activeColor }) => {
        const isActive = theme === mode;
        return (
          <button
            key={mode}
            onClick={() => setTheme(mode)}
            aria-label={`Switch to ${label} theme`}
            title={`Switch to ${label} theme`}
            className={`relative px-2.5 py-1 text-xs font-semibold rounded-full transition-all duration-150 focus:outline-none flex items-center justify-center ${
              isActive
                ? `bg-white dark:bg-slate-800 ${activeColor} shadow-md border border-black/5 dark:border-white/20`
                : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
          </button>
        );
      })}
    </div>
  );
}
