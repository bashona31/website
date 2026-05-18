"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ChainSelector, { availableChains, Chain } from "./ChainSelector";
import TokenInput, { availableTokens, Token } from "./TokenInput";
import GlowButton from "../ui/GlowButton";

export default function BridgeCard() {
  const [fromChain, setFromChain] = useState<Chain>(availableChains[0]);
  const [toChain, setToChain] = useState<Chain>(availableChains[1]);
  const [fromToken, setFromToken] = useState<Token>(availableTokens[0]);
  const [toToken, setToToken] = useState<Token>(availableTokens[0]);
  const [amount, setAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSwapChains = () => {
    setFromChain(toChain);
    setToChain(fromChain);
  };

  const estimatedReceived = amount ? (parseFloat(amount) * 0.997).toFixed(6) : "0.00";
  const estimatedGas = "0.0012";
  const bridgeFee = "0.3%";
  const estimatedTime = "~2 min";

  const handleBridge = () => {
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-lg mx-auto"
    >
      {/* Main bridge card */}
      <div className="relative rounded-3xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-xl overflow-hidden">
        {/* Top gradient accent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/40 to-transparent" />
        
        {/* Inner glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/[0.02] to-transparent pointer-events-none" />

        <div className="relative p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">Bridge</h2>
              <p className="text-xs text-white/40 mt-0.5">Transfer assets cross-chain</p>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white/40 hover:text-white hover:border-white/[0.12] transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-white/40 hover:text-white hover:border-white/[0.12] transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 4v6h6M23 20v-6h-6" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.button>
            </div>
          </div>

          {/* From section */}
          <div className="space-y-3">
            <ChainSelector
              label="From"
              selectedChain={fromChain}
              onSelect={setFromChain}
              excludeChainId={toChain.id}
            />
            <TokenInput
              label="You Send"
              amount={amount}
              onAmountChange={setAmount}
              selectedToken={fromToken}
              onTokenSelect={setFromToken}
            />
          </div>

          {/* Swap button */}
          <div className="relative flex items-center justify-center my-4">
            <div className="absolute left-0 right-0 h-px bg-white/[0.04]" />
            <motion.button
              onClick={handleSwapChains}
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative z-10 w-10 h-10 rounded-xl bg-dark-300 border border-white/[0.08] flex items-center justify-center text-white/60 hover:text-white hover:border-neon-purple/30 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)] transition-all duration-300"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
          </div>

          {/* To section */}
          <div className="space-y-3">
            <ChainSelector
              label="To"
              selectedChain={toChain}
              onSelect={setToChain}
              excludeChainId={fromChain.id}
            />
            <TokenInput
              label="You Receive"
              amount={estimatedReceived}
              onAmountChange={() => {}}
              selectedToken={toToken}
              onTokenSelect={setToToken}
              showBalance={false}
              readOnly
            />
          </div>

          {/* Details section */}
          {amount && parseFloat(amount) > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-6 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/40">Exchange Rate</span>
                <span className="text-xs text-white/70 font-medium">1 {fromToken.symbol} = 0.997 {toToken.symbol}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/40">Bridge Fee</span>
                <span className="text-xs text-white/70 font-medium">{bridgeFee}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/40">Estimated Gas</span>
                <span className="text-xs text-white/70 font-medium">{estimatedGas} ETH</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/40">Estimated Time</span>
                <span className="text-xs text-neon-green font-medium">{estimatedTime}</span>
              </div>
              <div className="h-px bg-white/[0.04]" />
              <div className="flex items-center justify-between">
                <span className="text-xs text-white/40">You will receive</span>
                <span className="text-sm text-white font-bold">{estimatedReceived} {toToken.symbol}</span>
              </div>
            </motion.div>
          )}

          {/* Bridge button */}
          <div className="mt-6">
            <GlowButton
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleBridge}
              loading={isProcessing}
              disabled={!amount || parseFloat(amount) <= 0}
            >
              {!amount || parseFloat(amount) <= 0 ? "Enter Amount" : "Bridge Assets"}
            </GlowButton>
          </div>

          {/* Security note */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/30">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Secured by Arc Bridge Protocol</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
