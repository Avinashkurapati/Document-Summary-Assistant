"use client";

import { useEffect } from "react";

export interface ShortcutMap {
  [key: string]: () => void;
}

export function useKeyboardShortcuts(shortcuts: ShortcutMap) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isMetaOrCtrl = event.metaKey || event.ctrlKey;

      for (const [combination, handler] of Object.entries(shortcuts)) {
        const parts = combination.toLowerCase().split("+");
        const key = parts[parts.length - 1];
        const requiresMeta = parts.includes("meta") || parts.includes("cmd") || parts.includes("ctrl");
        const requiresShift = parts.includes("shift");
        const requiresAlt = parts.includes("alt");

        const metaMatches = requiresMeta ? isMetaOrCtrl : !isMetaOrCtrl;
        const shiftMatches = requiresShift ? event.shiftKey : !event.shiftKey;
        const altMatches = requiresAlt ? event.altKey : !event.altKey;
        const keyMatches = event.key.toLowerCase() === key;

        if (metaMatches && shiftMatches && altMatches && keyMatches) {
          event.preventDefault();
          handler();
          return;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [shortcuts]);
}
