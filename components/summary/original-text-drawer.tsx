"use client";

import React, { useState } from "react";
import { Copy, Check, Search, FileText } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";
import { useToast } from "@/components/ui/toast";

interface OriginalTextDrawerProps {
  text: string;
  fileName: string;
}

export function OriginalTextDrawer({ text, fileName }: OriginalTextDrawerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast({
        title: "Copied Extracted Text",
        description: "Full original text copied to clipboard.",
        type: "success",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: "Copy Failed",
        type: "error",
      });
    }
  };

  return (
    <GlassCard className="p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-black/5 dark:border-white/10">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-blue-500" />
          <h3 className="text-sm font-semibold tracking-tight text-foreground">
            Original Extracted Document ({fileName})
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Find in original text..."
              className="pl-8 pr-3 py-1 text-xs rounded-xl bg-black/5 dark:bg-white/10 border border-black/5 dark:border-white/10 focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
            />
          </div>

          <GlassButton
            variant="subtle"
            size="sm"
            onClick={handleCopy}
            leftIcon={copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          >
            {copied ? "Copied" : "Copy All"}
          </GlassButton>
        </div>
      </div>

      <div className="max-h-[500px] overflow-y-auto p-4 rounded-2xl bg-black/5 dark:bg-white/5 font-mono text-xs text-foreground/80 leading-relaxed whitespace-pre-wrap select-text">
        {text || "No text available."}
      </div>
    </GlassCard>
  );
}
