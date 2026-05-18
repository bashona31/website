"use client";

import { motion, AnimatePresence } from "framer-motion";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info" | "warning";
  isVisible: boolean;
  onClose?: () => void;
}

export default function Toast({ message, type = "info", isVisible, onClose }: ToastProps) {
  const types = {
    success: {
      bg: "bg-neon-green/10 border-neon-green/30",
      icon: "✓",
      iconColor: "text-neon-green",
    },
    error: {
      bg: "bg-red-500/10 border-red-500/30",
      icon: "✕",
      iconColor: "text-red-400",
    },
    info: {
      bg: "bg-neon-blue/10 border-neon-blue/30",
      icon: "ℹ",
      iconColor: "text-neon-blue",
    },
    warning: {
      bg: "bg-yellow-500/10 border-yellow-500/30",
      icon: "⚠",
      iconColor: "text-yellow-400",
    },
  };

  const { bg, icon, iconColor } = types[type];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className={`
            fixed top-6 right-6 z-[100]
            flex items-center gap-3 px-5 py-3
            rounded-2xl border backdrop-blur-xl
            ${bg}
          `}
        >
          <span className={`text-lg ${iconColor}`}>{icon}</span>
          <p className="text-white/90 text-sm font-medium">{message}</p>
          {onClose && (
            <button
              onClick={onClose}
              className="ml-2 text-white/40 hover:text-white/80 transition-colors"
            >
              ✕
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
