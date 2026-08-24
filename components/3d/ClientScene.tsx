"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Scene3D = dynamic(
  () => import("./Scene3D").then((mod) => mod.Scene3D),
  {
    ssr: false,
    loading: () => null,
  }
);

export function ClientScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Delay slightly after critical DOM render to achieve instantaneous First Contentful Paint
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Instant CSS gradient backdrop */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/15 via-background to-background transition-opacity duration-500" />
      {mounted && <Scene3D />}
    </>
  );
}
