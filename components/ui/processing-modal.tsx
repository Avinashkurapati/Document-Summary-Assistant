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

  const steps = [
    { title: "Standardizing & Normalizing Document Text", icon: Zap },
    { title: "Querying AI Intelligence Core", icon: Cpu },
    { title: "Extracting Strategic Action Items & Keywords", icon: Sparkles },
    { title: "Calculating Readability Grade & Quality Score", icon: ShieldCheck },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Bulletproof screen lock: hides background scroll and ensures zero offset
  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setActiveStep(0);
      return;
    }

    const stepInterval = setInterval(() => {
      setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 450);

    return () => {
      clearInterval(stepInterval);
    };
  }, [isOpen, steps.length]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <AnimatePresence>
      {/* Full-screen dedicated processing backdrop that covers 100% of the screen in the dead center */}
      <div
        className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-2xl overflow-hidden"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 999999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="w-full max-w-sm sm:max-w-md rounded-3xl bg-slate-900/95 backdrop-blur-3xl border border-white/15 p-6 shadow-2xl space-y-4 text-center relative overflow-hidden select-none"
          style={{ margin: "auto", scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* Ambient luminous glow */}
          <div className="absolute top-[-20%] left-[-20%] w-44 h-44 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-[-20%] right-[-20%] w-44 h-44 rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />

          {/* Animated Glowing AI Core */}
          <div className="relative mx-auto w-14 h-14 flex items-center justify-center">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 blur-md opacity-70 animate-pulse" />
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/40">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center">
              <GlassBadge variant="cyan" size="sm">AI Processing</GlassBadge>
            </div>
            <h3 className="text-lg font-bold tracking-tight text-white">
              {title}
            </h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Live Dynamic Steps */}
          <div className="space-y-1.5 text-left bg-white/5 p-3 rounded-2xl border border-white/10">
            {steps.map((step, idx) => {
              const isCompleted = activeStep > idx;
              const isCurrent = activeStep === idx;
              const StepIcon = step.icon;

              return (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-1.5 px-2.5 rounded-xl transition-colors ${
                    isCurrent
                      ? "bg-white/10 text-white shadow-sm"
                      : "opacity-60 text-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-5 h-5 rounded-lg flex items-center justify-center text-[10px] ${
                        isCompleted
                          ? "bg-emerald-500/20 text-emerald-400"
                          : isCurrent
                          ? "bg-blue-500/20 text-blue-400"
                          : "bg-white/10 text-slate-400"
                      }`}
                    >
                      <StepIcon className="w-3 h-3" />
                    </div>
                    <span
                      className={`text-xs ${
                        isCurrent
                          ? "text-white font-semibold"
                          : isCompleted
                          ? "text-slate-200 font-normal"
                          : "text-slate-400 font-normal"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>

                  <div>
                    {isCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    ) : isCurrent ? (
                      <Loader2 className="w-3.5 h-3.5 text-blue-400 animate-spin" />
                    ) : (
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mr-1" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom telemetry */}
          <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>High-speed synthesis in progress...</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
