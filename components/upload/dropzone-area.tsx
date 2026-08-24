"use client";

import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  UploadCloud,
  FileText,
  FileImage,
  File,
  X,
  AlertCircle,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { GlassBadge } from "@/components/ui/glass-badge";
import { formatBytes } from "@/lib/utils";

interface DropzoneAreaProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClearFile: () => void;
  disabled?: boolean;
}

export function DropzoneArea({
  onFileSelect,
  selectedFile,
  onClearFile,
  disabled = false,
}: DropzoneAreaProps) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      setErrorMessage(null);

      if (rejectedFiles && rejectedFiles.length > 0) {
        const rej = rejectedFiles[0];
        if (rej.errors?.[0]?.code === "file-too-large") {
          setErrorMessage("File exceeds the maximum limit of 25MB.");
        } else {
          setErrorMessage("Unsupported file type. Please upload a PDF, PNG, JPG, or WEBP.");
        }
        return;
      }

      if (acceptedFiles.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/webp": [".webp"],
      "text/plain": [".txt"],
    },
    maxSize: 25 * 1024 * 1024, // 25MB
    multiple: false,
    disabled,
  });

  const getFileIcon = (file: File) => {
    if (file.type.includes("pdf")) return <FileText className="w-8 h-8 text-rose-500" />;
    if (file.type.startsWith("image/")) return <FileImage className="w-8 h-8 text-blue-500" />;
    return <File className="w-8 h-8 text-indigo-500" />;
  };

  return (
    <div className="w-full space-y-6">
      {!selectedFile ? (
        <div
          {...getRootProps()}
          className={`relative group cursor-pointer rounded-3xl border-2 border-dashed transition-all p-8 md:p-14 text-center flex flex-col items-center justify-center overflow-hidden ${
            isDragActive
              ? "border-primary bg-primary/10 scale-[1.01]"
              : "border-black/15 dark:border-white/15 bg-white/40 dark:bg-slate-900/40 hover:border-primary/50 hover:bg-white/60 dark:hover:bg-slate-900/60"
          } backdrop-blur-2xl`}
        >
          <input {...getInputProps()} />

          {/* Ambient Glow */}
          <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-blue-500/15 blur-3xl group-hover:bg-blue-500/25 transition-all pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-purple-500/15 blur-3xl group-hover:bg-purple-500/25 transition-all pointer-events-none" />

          {/* Icon Orb */}
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 mb-4 group-hover:scale-110 transition-transform">
            <UploadCloud className="w-8 h-8" />
          </div>

          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {isDragActive ? "Drop your document here..." : "Drag & drop your document here"}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 max-w-sm">
            Support for multi-page PDFs, scanned documents, screenshots, and text files up to 25MB.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            <GlassBadge variant="default" size="sm">PDF</GlassBadge>
            <GlassBadge variant="default" size="sm">PNG</GlassBadge>
            <GlassBadge variant="default" size="sm">JPG / JPEG</GlassBadge>
            <GlassBadge variant="default" size="sm">WEBP</GlassBadge>
            <GlassBadge variant="default" size="sm">TXT</GlassBadge>
          </div>
        </div>
      ) : (
        /* Selected File Card */
        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/10">
                {getFileIcon(selectedFile)}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-foreground break-all">
                  {selectedFile.name}
                </h4>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                  <span>{formatBytes(selectedFile.size)}</span>
                  <span>•</span>
                  <span className="uppercase">{selectedFile.type.split("/")[1] || "DOCUMENT"}</span>
                </div>
              </div>
            </div>

            {!disabled && (
              <button
                onClick={onClearFile}
                className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors"
                title="Remove file"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </GlassCard>
      )}

      {errorMessage && (
        <div className="flex items-center gap-2 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
}
