"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedBorderProps {
  children: ReactNode;
  className?: string;
  borderWidth?: number;
  duration?: number;
}

export default function AnimatedBorder({
  children,
  className = "",
  borderWidth = 1,
  duration = 3,
}: AnimatedBorderProps) {
  return (
    <div className={`relative rounded-3xl ${className}`}>
      {/* Animated gradient border */}
      <motion.div
        className="absolute inset-0 rounded-3xl"
        style={{
          padding: `${borderWidth}px`,
          background: "linear-gradient(var(--angle), #a855f7, #3b82f6, #06b6d4, #a855f7)",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
        animate={{
          "--angle": ["0deg", "360deg"],
        } as any}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div className="relative z-10 rounded-3xl bg-dark-400/90 backdrop-blur-xl">
        {children}
      </div>
    </div>
  );
}
