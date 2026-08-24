"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  UploadCloud,
  History,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassButton } from "@/components/ui/glass-button";

export default function LandingPage() {
  const stats = [
    { value: "10x", label: "Reading Speedup" },
    { value: "99.4%", label: "OCR Extraction Accuracy" },
    { value: "3-Tier", label: "Executive Summaries" },
    { value: "< 1.0s", label: "Processing Speed" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 space-y-16 py-8">
      {/* Hero Section */}
      <section className="text-center pt-8 md:pt-16 space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1]"
        >
          Synthesize any document with{" "}
          <span className="apple-color-gradient">spatial precision.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          Upload PDFs, scans, and images. AuraDoc extracts text via OCR, generates strategic action items, and creates executive summaries.
        </motion.p>

        {/* Hero Actions - Balanced Width & Height */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Link href="/upload" className="w-full sm:w-auto">
            <GlassButton
              variant="primary"
              size="lg"
              className="w-full sm:w-auto min-w-[240px] h-13 px-8 text-sm md:text-base font-semibold shadow-lg shadow-blue-500/25 rounded-2xl"
              leftIcon={<UploadCloud className="w-5 h-10" />}
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Upload Document
            </GlassButton>
          </Link>

          <Link href="/history" className="w-full sm:w-auto">
            <GlassButton
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto min-w-[240px] h-13 px-8 text-sm md:text-base font-semibold border border-black/10 dark:border-white/15 bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-750 shadow-sm rounded-2xl"
              leftIcon={<History className="w-5 h-10 text-indigo-500" />}
            >
              View Document Vault
            </GlassButton>
          </Link>
        </motion.div>
      </section>

      {/* Animated Metrics Ribbon */}
      <section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <GlassCard key={idx} className="p-6 text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-muted-foreground">
                {stat.label}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section>
        <GlassCard className="p-8 md:p-12 text-center relative overflow-hidden bg-gradient-to-tr from-blue-900/30 via-slate-900/60 to-purple-900/30 border-blue-500/20">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Ready to transform your document workflow?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Upload your document now. Enjoy instant English OCR extraction, multi-level AI summaries, audio playback, and PDF reports.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/upload">
                <GlassButton variant="primary" size="lg" className="min-w-[220px] h-12 rounded-2xl" leftIcon={<UploadCloud className="w-5 h-5" />}>
                  Start Summarizing Now
                </GlassButton>
              </Link>
            </div>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
