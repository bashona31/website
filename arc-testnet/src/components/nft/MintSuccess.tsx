"use client";

import { motion } from "framer-motion";
import GlowButton from "../ui/GlowButton";

interface MintSuccessProps {
  isVisible: boolean;
  nftName: string;
  txHash?: string;
  onClose: () => void;
}

export default function MintSuccess({ isVisible, nftName, txHash, onClose }: MintSuccessProps) {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-sm rounded-3xl border border-white/[0.08] bg-dark-300/95 backdrop-blur-2xl p-8 text-center overflow-hidden"
      >
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-neon-green/5 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-neon-green/50 to-transparent" />

        <div className="relative z-10">
          {/* Success animation */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2, damping: 10 }}
            className="w-20 h-20 rounded-full bg-neon-green/10 border-2 border-neon-green flex items-center justify-center mx-auto mb-6"
          >
            <motion.svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#10b981"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <motion.path
                d="M20 6L9 17l-5-5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              />
            </motion.svg>
          </motion.div>

          {/* Confetti particles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                top: "30%",
                left: "50%",
                backgroundColor: ["#a855f7", "#3b82f6", "#06b6d4", "#10b981", "#ec4899"][i % 5],
              }}
              initial={{ scale: 0, x: 0, y: 0 }}
              animate={{
                scale: [0, 1, 0],
                x: (Math.random() - 0.5) * 200,
                y: (Math.random() - 0.5) * 200,
                rotate: Math.random() * 360,
              }}
              transition={{ duration: 1, delay: 0.3 + i * 0.05, ease: "easeOut" }}
            />
          ))}

          <h3 className="text-xl font-bold text-white mb-2">NFT Minted!</h3>
          <p className="text-sm text-white/40 mb-6">
            &quot;{nftName}&quot; has been successfully minted on Arc Testnet.
          </p>

          {/* TX Hash */}
          {txHash && (
            <div className="mb-6 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <p className="text-[10px] text-white/30 mb-1">Transaction Hash</p>
              <p className="text-xs text-white/60 font-mono truncate">{txHash}</p>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <GlowButton variant="primary" size="md" className="w-full" onClick={onClose}>
              View NFT
            </GlowButton>
            <GlowButton variant="ghost" size="md" className="w-full" onClick={onClose}>
              Mint Another
            </GlowButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
