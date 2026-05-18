"use client";

import { motion } from "framer-motion";

interface NetworkBadgeProps {
  name: string;
  icon?: React.ReactNode;
  isActive?: boolean;
  isTestnet?: boolean;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
}

export default function NetworkBadge({
  name,
  icon,
  isActive = false,
  isTestnet = true,
  onClick,
  size = "md",
}: NetworkBadgeProps) {
  const sizes = {
    sm: "px-2 py-1 text-xs gap-1",
    md: "px-3 py-1.5 text-sm gap-2",
    lg: "px-4 py-2 text-base gap-2",
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        inline-flex items-center rounded-xl font-medium
        transition-all duration-300 border
        ${sizes[size]}
        ${isActive
          ? "border-neon-purple/50 bg-neon-purple/10 text-neon-purple shadow-[0_0_15px_rgba(168,85,247,0.2)]"
          : "border-white/10 bg-white/[0.03] text-white/60 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
        }
      `}
    >
      {/* Status dot */}
      <span className={`w-2 h-2 rounded-full ${isActive ? "bg-neon-green animate-pulse" : "bg-white/30"}`} />
      
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{name}</span>
      
      {isTestnet && (
        <span className="px-1.5 py-0.5 text-[10px] rounded-md bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
          Testnet
        </span>
      )}
    </motion.button>
  );
}
