"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";

interface NFTUploaderProps {
  onFileSelect: (file: File | null) => void;
  preview: string | null;
}

export default function NFTUploader({ onFileSelect, preview }: NFTUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {preview ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative group"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/[0.08]">
              <img
                src={preview}
                alt="NFT Preview"
                className="w-full h-full object-cover"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button
                  onClick={() => onFileSelect(null)}
                  className="px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/40 text-red-400 text-sm font-medium hover:bg-red-500/30 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
            {/* Success indicator */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 flex items-center gap-2 justify-center"
            >
              <span className="w-2 h-2 rounded-full bg-neon-green" />
              <span className="text-xs text-neon-green font-medium">Image ready</span>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              relative aspect-square rounded-3xl border-2 border-dashed
              flex flex-col items-center justify-center cursor-pointer
              transition-all duration-300
              ${isDragging
                ? "border-neon-purple bg-neon-purple/5 shadow-[0_0_30px_rgba(168,85,247,0.1)]"
                : "border-white/[0.08] bg-white/[0.01] hover:border-white/[0.15] hover:bg-white/[0.03]"
              }
            `}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

            <motion.div
              animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex flex-col items-center gap-4"
            >
              {/* Upload icon */}
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                isDragging ? "bg-neon-purple/20" : "bg-white/[0.03]"
              }`}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={isDragging ? "#a855f7" : "rgba(255,255,255,0.3)"} strokeWidth="1.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="17,8 12,3 7,8" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="12" y1="3" x2="12" y2="15" strokeLinecap="round"/>
                </svg>
              </div>

              <div className="text-center">
                <p className={`text-sm font-medium mb-1 ${isDragging ? "text-neon-purple" : "text-white/60"}`}>
                  {isDragging ? "Drop your image here" : "Drag & drop your artwork"}
                </p>
                <p className="text-xs text-white/30">
                  or click to browse
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap justify-center">
                {["PNG", "JPG", "GIF", "SVG", "WEBP"].map((format) => (
                  <span
                    key={format}
                    className="px-2 py-0.5 text-[10px] rounded-md bg-white/[0.03] border border-white/[0.06] text-white/30"
                  >
                    {format}
                  </span>
                ))}
              </div>
              <p className="text-[10px] text-white/20">Max size: 50MB</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
