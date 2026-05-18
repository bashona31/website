"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Token {
  symbol: string;
  name: string;
  balance: string;
  usdValue: string;
  icon: string;
}

const availableTokens: Token[] = [
  { symbol: "ETH", name: "Ethereum", balance: "1.2847", usdValue: "$3,214.65", icon: "⟠" },
  { symbol: "ARC", name: "Arc Token", balance: "5,420.00", usdValue: "$542.00", icon: "◆" },
  { symbol: "USDC", name: "USD Coin", balance: "2,500.00", usdValue: "$2,500.00", icon: "◎" },
  { symbol: "USDT", name: "Tether", balance: "1,000.00", usdValue: "$1,000.00", icon: "₮" },
];

interface TokenInputProps {
  label: string;
  amount: string;
  onAmountChange: (amount: string) => void;
  selectedToken: Token;
  onTokenSelect: (token: Token) => void;
  showBalance?: boolean;
  readOnly?: boolean;
}

export default function TokenInput({
  label,
  amount,
  onAmountChange,
  selectedToken,
  onTokenSelect,
  showBalance = true,
  readOnly = false,
}: TokenInputProps) {
  const [isTokenListOpen, setIsTokenListOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-2">
        <p className="text-[10px] text-white/30 font-semibold uppercase tracking-[0.15em]">{label}</p>
        {showBalance && (
          <p className="text-[11px] text-white/30">
            Balance: <span className="text-white/50 font-medium">{selectedToken.balance} {selectedToken.symbol}</span>
          </p>
        )}
      </div>

      <div
        className="relative rounded-2xl p-4 transition-all duration-500"
        style={{
          background: isFocused
            ? "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.015) 100%)"
            : "linear-gradient(135deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.008) 100%)",
          border: isFocused
            ? "1px solid rgba(168, 85, 247, 0.3)"
            : "1px solid rgba(255,255,255,0.06)",
          boxShadow: isFocused
            ? "inset 0 2px 4px rgba(0,0,0,0.1), 0 0 0 3px rgba(168,85,247,0.06), 0 0 20px rgba(168,85,247,0.05)"
            : "inset 0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <div className="flex items-center gap-3">
          {/* Amount input */}
          <input
            type="text"
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="0.00"
            readOnly={readOnly}
            className="flex-1 bg-transparent text-[28px] sm:text-3xl font-bold text-white placeholder-white/15 outline-none w-full min-w-0 tracking-tight"
          />

          {/* Token selector */}
          <motion.button
            onClick={() => setIsTokenListOpen(!isTokenListOpen)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl flex-shrink-0 transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            <span className="text-lg">{selectedToken.icon}</span>
            <span className="font-bold text-white text-sm">{selectedToken.symbol}</span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-white/30">
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>

        {/* USD value & quick actions */}
        <div className="mt-3 flex items-center justify-between">
          <p className="text-[12px] text-white/25">
            {amount && parseFloat(amount) > 0 ? `≈ $${(parseFloat(amount || "0") * 2500).toLocaleString(undefined, { maximumFractionDigits: 2 })}` : "≈ $0.00"}
          </p>
          {showBalance && !readOnly && (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onAmountChange((parseFloat(selectedToken.balance.replace(/,/g, "")) / 2).toString())}
                className="px-2.5 py-1 text-[10px] rounded-lg font-semibold text-neon-purple/80 border border-neon-purple/15 bg-neon-purple/5 hover:bg-neon-purple/10 hover:border-neon-purple/25 transition-all duration-200"
              >
                HALF
              </button>
              <button
                onClick={() => onAmountChange(selectedToken.balance.replace(/,/g, ""))}
                className="px-2.5 py-1 text-[10px] rounded-lg font-semibold text-neon-purple/80 border border-neon-purple/15 bg-neon-purple/5 hover:bg-neon-purple/10 hover:border-neon-purple/25 transition-all duration-200"
              >
                MAX
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Token dropdown */}
      <AnimatePresence>
        {isTokenListOpen && (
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
            {/* Search */}
            <div className="px-2 pb-2 mb-1">
              <input
                type="text"
                placeholder="Search token..."
                className="w-full premium-input text-xs py-2.5 px-3.5 rounded-xl"
              />
            </div>
            {availableTokens.map((token) => (
              <motion.button
                key={token.symbol}
                onClick={() => {
                  onTokenSelect(token);
                  setIsTokenListOpen(false);
                }}
                whileHover={{ x: 2 }}
                className={`
                  w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200
                  ${token.symbol === selectedToken.symbol
                    ? "bg-white/[0.05] border border-white/[0.08]"
                    : "hover:bg-white/[0.03] border border-transparent"
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                    {token.icon}
                  </span>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">{token.symbol}</p>
                    <p className="text-[10px] text-white/25">{token.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/70 font-medium">{token.balance}</p>
                  <p className="text-[10px] text-white/20">{token.usdValue}</p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { availableTokens };
export type { Token };
