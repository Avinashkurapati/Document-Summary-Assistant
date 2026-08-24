"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Sparkles, CheckCircle2, Loader2, Cpu, ShieldCheck, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassBadge } from "./glass-badge";

interface ProcessingModalProps {
  isOpen: boolean;
  title?: string;
  subtitle?: string;
}

export function ProcessingModal({
  isOpen,
  title = "AI Synthesis in Progress",
  subtitle = "Synthesizing executive summary, extracting action items, and auditing document quality...",
}: ProcessingModalProps) {
  const [mounted, setMounted] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  const steps = [
    { title: "Standardizing & Normalizing Document Text", icon: Zap },
    { title: "Querying AI Intelligence Core", icon: Cpu },
    { title: "Extracting Strategic Action Items & Keywords", icon: Sparkles },
    { title: "Calculating Readability Grade & Quality Score", icon: ShieldCheck },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock both html and body scroll when modal is active and ensure zero offset
  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setActiveStep(0);
      setElapsed(0);
      return;
    }

    const timer = setInterval(() => {
      setElapsed((prev) => +(prev + 0.1).toFixed(1));
    }, 100);

    const stepInterval = setInterval(() => {
      setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 600);

    return () => {
      clearInterval(timer);
      clearInterval(stepInterval);
    };
  }, [isOpen, steps.length]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <div
        className="fixed inset-0 top-0 left-0 right-0 bottom-0 w-screen h-screen z-[999999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-hidden"
        style={{ margin: 0, padding: "1rem" }}
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.94, opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="w-full max-w-sm sm:max-w-md rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-3xl border border-white/70 dark:border-white/15 p-5 sm:p-6 shadow-2xl space-y-4 text-center relative overflow-hidden select-none m-auto"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* Ambient luminous glow */}
          <div className="absolute top-[-20%] left-[-20%] w-40 h-40 rounded-full bg-blue-500/15 blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-20%] right-[-20%] w-40 h-40 rounded-full bg-purple-500/15 blur-3xl pointer-events-none" />

          {/* Animated Glowing AI Core */}
          <div className="relative mx-auto w-14 h-14 flex items-center justify-center">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 blur-md opacity-60 animate-pulse" />
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2">
              <GlassBadge variant="cyan" size="sm">AI Processing</GlassBadge>
              <span className="text-xs font-mono text-muted-foreground">{elapsed}s elapsed</span>
            </div>
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-foreground">
              {title}
            </h3>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Live Dynamic Steps */}
          <div className="space-y-1.5 text-left bg-black/5 dark:bg-white/5 p-3 rounded-2xl border border-black/5 dark:border-white/10">
            {steps.map((step, idx) => {
              const isCompleted = activeStep > idx;
              const isCurrent = activeStep === idx;
              const StepIcon = step.icon;

              return (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-1.5 px-2 rounded-xl transition-colors ${
                    isCurrent
                      ? "bg-white dark:bg-slate-800 shadow-sm"
                      : "opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-5 h-5 rounded-lg flex items-center justify-center text-[10px] ${
                        isCompleted
                          ? "bg-emerald-500/10 text-emerald-500"
                          : isCurrent
                          ? "bg-blue-500/10 text-blue-500"
                          : "bg-black/5 dark:bg-white/10 text-muted-foreground"
                      }`}
                    >
                      <StepIcon className="w-3 h-3" />
                    </div>
                    <span
                      className={`text-xs ${
                        isCurrent
                          ? "text-foreground font-semibold"
                          : isCompleted
                          ? "text-foreground font-normal"
                          : "text-muted-foreground font-normal"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>

                  <div>
                    {isCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    ) : isCurrent ? (
                      <Loader2 className="w-3.5 h-3.5 text-blue-500 animate-spin" />
                    ) : (
                      <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30 mr-1" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom telemetry */}
          <div className="flex items-center justify-center gap-2 text-[10px] text-muted-foreground pt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>Processing structured document synthesis...</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
