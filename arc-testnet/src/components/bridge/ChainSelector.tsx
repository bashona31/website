"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Chain {
  id: number;
  name: string;
  symbol: string;
  color: string;
  isTestnet: boolean;
}

const availableChains: Chain[] = [
  { id: 1234567, name: "Arc Testnet", symbol: "ARC", color: "#a855f7", isTestnet: true },
  { id: 11155111, name: "Sepolia", symbol: "ETH", color: "#627EEA", isTestnet: true },
];

interface ChainSelectorProps {
  label: string;
  selectedChain: Chain;
  onSelect: (chain: Chain) => void;
  excludeChainId?: number;
}

export default function ChainSelector({ label, selectedChain, onSelect, excludeChainId }: ChainSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const filteredChains = availableChains.filter((c) => c.id !== excludeChainId);

  return (
    <div className="relative">
      <p className="text-[10px] text-white/30 mb-2 font-semibold uppercase tracking-[0.15em]">{label}</p>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.005 }}
        whileTap={{ scale: 0.995 }}
        className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl transition-all duration-400"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
          border: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03), 0 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        <div className="flex items-center gap-3">
          {/* Chain icon with glow */}
          <div className="relative">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: `${selectedChain.color}12`,
                border: `1px solid ${selectedChain.color}25`,
              }}
            >
              <div
                className="w-5 h-5 rounded-full"
                style={{
                  backgroundColor: selectedChain.color,
                  boxShadow: `0 0 12px ${selectedChain.color}50`,
                }}
              />
            </div>
            {/* Subtle pulse */}
            <div
              className="absolute inset-0 rounded-xl animate-ping opacity-20"
              style={{ backgroundColor: selectedChain.color }}
            />
          </div>
          <div className="text-left">
            <p className="font-semibold text-white text-sm">{selectedChain.name}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_4px_rgba(74,222,128,0.5)]" />
              <span className="text-[10px] text-white/30 font-medium">Connected</span>
            </div>
          </div>
        </div>
        <motion.svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-white/30"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full left-0 right-0 mt-2 z-50 rounded-2xl p-2"
            style={{
              background: "linear-gradient(135deg, rgba(10,10,26,0.98) 0%, rgba(5,5,20,0.98) 100%)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 30px rgba(168,85,247,0.05)",
              backdropFilter: "blur(24px)",
            }}
          >
            {filteredChains.map((chain) => (
              <motion.button
                key={chain.id}
                onClick={() => {
                  onSelect(chain);
                  setIsOpen(false);
                }}
                whileHover={{ x: 2 }}
                className={`
                  w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200
                  ${chain.id === selectedChain.id
                    ? "bg-white/[0.05] border border-white/[0.08]"
                    : "hover:bg-white/[0.03] border border-transparent"
                  }
                `}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: `${chain.color}12`, border: `1px solid ${chain.color}20` }}
                >
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: chain.color, boxShadow: `0 0 8px ${chain.color}40` }}
                  />
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-medium text-white">{chain.name}</p>
                  <p className="text-[10px] text-white/25">{chain.symbol}</p>
                </div>
                {chain.isTestnet && (
                  <span className="px-2 py-0.5 text-[9px] rounded-md font-medium bg-yellow-500/8 text-yellow-400/80 border border-yellow-500/15">
                    Testnet
                  </span>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { availableChains };
export type { Chain };
