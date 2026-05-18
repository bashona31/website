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

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs text-white/40 font-medium uppercase tracking-wider">{label}</p>
        {showBalance && (
          <p className="text-xs text-white/40">
            Balance: <span className="text-white/60">{selectedToken.balance} {selectedToken.symbol}</span>
          </p>
        )}
      </div>

      <div className="relative rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:border-white/[0.1] transition-all duration-300 focus-within:border-neon-purple/30 focus-within:shadow-[0_0_20px_rgba(168,85,247,0.1)]">
        <div className="flex items-center gap-3">
          {/* Amount input */}
          <input
            type="text"
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
            placeholder="0.00"
            readOnly={readOnly}
            className="flex-1 bg-transparent text-2xl sm:text-3xl font-bold text-white placeholder-white/20 outline-none w-full min-w-0"
          />

          {/* Token selector */}
          <motion.button
            onClick={() => setIsTokenListOpen(!isTokenListOpen)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-200 flex-shrink-0"
          >
            <span className="text-lg">{selectedToken.icon}</span>
            <span className="font-semibold text-white text-sm">{selectedToken.symbol}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/40">
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>

        {/* USD value */}
        <div className="mt-2 flex items-center justify-between">
          <p className="text-sm text-white/30">
            {amount ? `≈ $${(parseFloat(amount || "0") * 2500).toLocaleString(undefined, { maximumFractionDigits: 2 })}` : "≈ $0.00"}
          </p>
          {showBalance && !readOnly && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onAmountChange((parseFloat(selectedToken.balance.replace(/,/g, "")) / 2).toString())}
                className="px-2 py-0.5 text-xs rounded-md bg-neon-purple/10 text-neon-purple border border-neon-purple/20 hover:bg-neon-purple/20 transition-colors"
              >
                Half
              </button>
              <button
                onClick={() => onAmountChange(selectedToken.balance.replace(/,/g, ""))}
                className="px-2 py-0.5 text-xs rounded-md bg-neon-purple/10 text-neon-purple border border-neon-purple/20 hover:bg-neon-purple/20 transition-colors"
              >
                Max
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Token dropdown */}
      <AnimatePresence>
        {isTokenListOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 z-50 rounded-2xl border border-white/[0.08] bg-dark-300/95 backdrop-blur-2xl p-2 shadow-glass-lg"
          >
            <div className="px-3 py-2 mb-2">
              <input
                type="text"
                placeholder="Search token..."
                className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-neon-purple/30"
              />
            </div>
            {availableTokens.map((token) => (
              <button
                key={token.symbol}
                onClick={() => {
                  onTokenSelect(token);
                  setIsTokenListOpen(false);
                }}
                className={`
                  w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200
                  ${token.symbol === selectedToken.symbol
                    ? "bg-white/[0.06] border border-white/[0.08]"
                    : "hover:bg-white/[0.04]"
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center">
                    {token.icon}
                  </span>
                  <div className="text-left">
                    <p className="text-sm font-medium text-white">{token.symbol}</p>
                    <p className="text-xs text-white/30">{token.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-white/80">{token.balance}</p>
                  <p className="text-xs text-white/30">{token.usdValue}</p>
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { availableTokens };
export type { Token };
