"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  hover?: boolean;
  glow?: boolean;
  glowColor?: string;
  padding?: string;
  className?: string;
}

export default function GlassCard({
  children,
  hover = true,
  glow = false,
  glowColor = "purple",
  padding = "p-6",
  className = "",
  ...motionProps
}: GlassCardProps) {
  const glowColors: Record<string, string> = {
    purple: "hover:shadow-glow",
    blue: "hover:shadow-glow-blue",
    cyan: "hover:shadow-glow-cyan",
  };

  return (
    <motion.div
      className={`
        relative overflow-hidden rounded-3xl 
        border border-white/[0.06] 
        bg-white/[0.02] backdrop-blur-xl
        ${padding}
        ${hover ? "transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04] hover:-translate-y-1" : ""}
        ${glow ? glowColors[glowColor] || glowColors.purple : ""}
        ${className}
      `}
      style={{
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
      }}
      {...motionProps}
    >
      {/* Inner glow effect */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/[0.03] via-transparent to-transparent" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
