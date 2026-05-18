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
    if (file) onFileSelect(file);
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
            <div
              className="relative aspect-square rounded-2xl overflow-hidden"
              style={{
                border: "1px solid rgba(168, 85, 247, 0.2)",
                boxShadow: "0 12px 40px rgba(0,0,0,0.4), 0 0 30px rgba(168,85,247,0.05)",
              }}
            >
              <img src={preview} alt="NFT Preview" className="w-full h-full object-cover" />
              
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end justify-center pb-6">
                <motion.button
                  onClick={() => onFileSelect(null)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                  style={{
                    background: "rgba(239, 68, 68, 0.15)",
                    border: "1px solid rgba(239, 68, 68, 0.3)",
                    color: "#f87171",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  Remove Image
                </motion.button>
              </div>

              {/* Corner badge */}
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider"
                style={{
                  background: "rgba(16, 185, 129, 0.15)",
                  border: "1px solid rgba(16, 185, 129, 0.25)",
                  color: "#34d399",
                  backdropFilter: "blur(8px)",
                }}
              >
                Ready
              </div>
            </div>

            {/* Upload status */}
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 flex items-center justify-center gap-2"
            >
              <div className="w-full h-1 rounded-full overflow-hidden bg-white/[0.04]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-neon-purple to-neon-blue"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </div>
              <span className="text-[10px] text-green-400 font-medium whitespace-nowrap">Uploaded</span>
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
            className="relative aspect-square rounded-2xl cursor-pointer transition-all duration-500"
            style={{
              background: isDragging
                ? "linear-gradient(135deg, rgba(168,85,247,0.06) 0%, rgba(59,130,246,0.03) 100%)"
                : "linear-gradient(135deg, rgba(255,255,255,0.015) 0%, rgba(255,255,255,0.005) 100%)",
              border: isDragging
                ? "2px dashed rgba(168, 85, 247, 0.5)"
                : "2px dashed rgba(255,255,255,0.06)",
              boxShadow: isDragging
                ? "inset 0 0 40px rgba(168,85,247,0.05), 0 0 30px rgba(168,85,247,0.08)"
                : "none",
            }}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6">
              <motion.div
                animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Upload icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-2 transition-all duration-300"
                  style={{
                    background: isDragging ? "rgba(168,85,247,0.12)" : "rgba(255,255,255,0.02)",
                    border: isDragging ? "1px solid rgba(168,85,247,0.25)" : "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={isDragging ? "#a855f7" : "rgba(255,255,255,0.25)"} strokeWidth="1.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="17,8 12,3 7,8" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="12" y1="3" x2="12" y2="15" strokeLinecap="round"/>
                  </svg>
                </div>
              </motion.div>

              <div className="text-center">
                <p className={`text-sm font-semibold mb-1.5 transition-colors duration-300 ${isDragging ? "text-neon-purple" : "text-white/50"}`}>
                  {isDragging ? "Drop your artwork here" : "Drag & drop your artwork"}
                </p>
                <p className="text-[11px] text-white/20">or click to browse files</p>
              </div>

              {/* Format badges */}
              <div className="flex items-center gap-1.5 flex-wrap justify-center">
                {["PNG", "JPG", "GIF", "SVG", "WEBP"].map((format) => (
                  <span
                    key={format}
                    className="px-2 py-0.5 text-[9px] font-medium rounded-md"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.05)",
                      color: "rgba(255,255,255,0.25)",
                    }}
                  >
                    {format}
                  </span>
                ))}
              </div>
              <p className="text-[9px] text-white/15">Max size: 50MB • Recommended: 1000x1000px</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
