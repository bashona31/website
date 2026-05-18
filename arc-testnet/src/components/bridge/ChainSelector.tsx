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
      <p className="text-xs text-white/40 mb-2 font-medium uppercase tracking-wider">{label}</p>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-300"
      >
        <div className="flex items-center gap-3">
          {/* Chain icon */}
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${selectedChain.color}15` }}
          >
            <div
              className="w-5 h-5 rounded-full"
              style={{
                backgroundColor: selectedChain.color,
                boxShadow: `0 0 12px ${selectedChain.color}60`,
              }}
            />
          </div>
          <div className="text-left">
            <p className="font-semibold text-white text-sm">{selectedChain.name}</p>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
              <span className="text-xs text-white/40">Connected</span>
            </div>
          </div>
        </div>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`text-white/40 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 z-50 rounded-2xl border border-white/[0.08] bg-dark-300/95 backdrop-blur-2xl p-2 shadow-glass-lg"
          >
            {filteredChains.map((chain) => (
              <button
                key={chain.id}
                onClick={() => {
                  onSelect(chain);
                  setIsOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200
                  ${chain.id === selectedChain.id
                    ? "bg-white/[0.06] border border-white/[0.08]"
                    : "hover:bg-white/[0.04]"
                  }
                `}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${chain.color}15` }}
                >
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: chain.color }}
                  />
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-medium text-white">{chain.name}</p>
                  <p className="text-xs text-white/30">{chain.symbol}</p>
                </div>
                {chain.isTestnet && (
                  <span className="px-2 py-0.5 text-[10px] rounded-md bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                    Testnet
                  </span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { availableChains };
export type { Chain };
