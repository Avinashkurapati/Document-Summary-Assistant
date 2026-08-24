"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Upload,
  FileText,
  Sparkles,
  History,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { toggleTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const navItems = useMemo(
    () => [
      { href: "/upload", label: "Upload & OCR Document", icon: Upload, color: "text-emerald-500" },
      { href: "/summary", label: "Summary Workspace", icon: FileText, color: "text-purple-500" },
      { href: "/suggestions", label: "AI Suggestions & Quality Score", icon: Sparkles, color: "text-amber-500" },
      { href: "/history", label: "Document History Vault", icon: History, color: "text-cyan-500" },
    ],
    []
  );

  const filteredNav = useMemo(() => {
    if (!query.trim()) return navItems;
    return navItems.filter((item) =>
      item.label.toLowerCase().includes(query.toLowerCase())
    );
  }, [navItems, query]);

  if (!isOpen) return null;

  const navigateTo = (path: string) => {
    setIsOpen(false);
    router.push(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-150">
      <div
        className="w-full max-w-xl rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-3xl border border-white/50 dark:border-white/15 shadow-2xl overflow-hidden flex flex-col scale-in-95 transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-black/5 dark:border-white/10 gap-3">
          <Search className="w-5 h-5 text-muted-foreground shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to navigate or change settings..."
            className="w-full bg-transparent text-sm focus:outline-none text-foreground placeholder:text-muted-foreground"
            autoFocus
          />
          <kbd className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-black/5 dark:bg-white/10 text-muted-foreground border border-black/5 dark:border-white/10">
            ESC
          </kbd>
        </div>

        {/* Command List */}
        <div className="max-h-[340px] overflow-y-auto p-2 space-y-3">
          {/* Navigation */}
          {filteredNav.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Workspaces
              </div>
              <div className="space-y-0.5">
                {filteredNav.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.href}
                      onClick={() => navigateTo(item.href)}
                      className="w-full flex items-center gap-3 px-3.5 py-2.5 text-sm rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-left font-medium"
                    >
                      <Icon className={`w-4 h-4 ${item.color}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* System Actions */}
          <div>
            <div className="px-3 py-1 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
              Preferences
            </div>
            <button
              onClick={() => {
                toggleTheme();
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 text-sm rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-left"
            >
              <Sun className="w-4 h-4 text-amber-400 dark:hidden" />
              <Moon className="w-4 h-4 text-blue-400 hidden dark:block" />
              <span>Toggle Dark / Light Mode</span>
            </button>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t border-black/5 dark:border-white/10 bg-black/5 dark:bg-white/5 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Keyboard Navigation</span>
          <span className="font-mono">⌘K / Ctrl+K</span>
        </div>
      </div>
      <div className="fixed inset-0 -z-10" onClick={() => setIsOpen(false)} />
    </div>
  );
}
