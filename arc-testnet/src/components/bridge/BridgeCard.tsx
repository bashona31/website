"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import ChainSelector, { availableChains, Chain } from "./ChainSelector";
import TokenInput, { availableTokens, Token } from "./TokenInput";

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

  const hasAmount = amount && parseFloat(amount) > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-[480px] mx-auto"
    >
      {/* Main bridge card */}
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.005) 100%)",
          border: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(168,85,247,0.03), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      >
        {/* Top gradient accent */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent" />
        
        {/* Inner ambient glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/[0.015] via-transparent to-neon-blue/[0.01] pointer-events-none" />

        <div className="relative p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-7">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Bridge</h2>
              <p className="text-[11px] text-white/25 mt-0.5 font-medium">Transfer assets cross-chain</p>
            </div>
            <div className="flex items-center gap-2">
              {/* Settings */}
              <motion.button
                whileHover={{ scale: 1.08, rotate: 45 }}
                whileTap={{ scale: 0.92 }}
                className="p-2.5 rounded-xl transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
              </motion.button>
              {/* Refresh */}
              <motion.button
                whileHover={{ scale: 1.08, rotate: 180 }}
                whileTap={{ scale: 0.92 }}
                className="p-2.5 rounded-xl transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2">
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

          {/* Premium swap button */}
          <div className="relative flex items-center justify-center my-5">
            <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
            <motion.button
              onClick={handleSwapChains}
              whileHover={{ scale: 1.15, rotate: 180 }}
              whileTap={{ scale: 0.85 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="relative z-10 w-11 h-11 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(15,15,30,0.95), rgba(10,10,26,0.95))",
                border: "1px solid rgba(168,85,247,0.2)",
                boxShadow: "0 0 20px rgba(168,85,247,0.1), 0 4px 12px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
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

          {/* Transaction details */}
          <AnimatePresence>
            {hasAmount && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6"
              >
                <div
                  className="p-4 rounded-2xl space-y-2.5"
                  style={{
                    background: "rgba(255,255,255,0.015)",
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}
                >
                  {[
                    { label: "Exchange Rate", value: `1 ${fromToken.symbol} = 0.997 ${toToken.symbol}` },
                    { label: "Bridge Fee", value: bridgeFee },
                    { label: "Estimated Gas", value: `${estimatedGas} ETH` },
                    { label: "Estimated Time", value: estimatedTime, highlight: true },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-[11px] text-white/25 font-medium">{item.label}</span>
                      <span className={`text-[11px] font-semibold ${item.highlight ? "text-green-400" : "text-white/60"}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                  <div className="h-px bg-white/[0.04] my-1" />
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-white/30">You will receive</span>
                    <span className="text-sm text-white font-bold">{estimatedReceived} {toToken.symbol}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bridge button */}
          <div className="mt-6">
            <motion.button
              onClick={handleBridge}
              disabled={!hasAmount || isProcessing}
              whileHover={hasAmount ? { scale: 1.02, y: -2 } : {}}
              whileTap={hasAmount ? { scale: 0.98 } : {}}
              className={`
                w-full relative overflow-hidden flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-500
                ${hasAmount
                  ? "text-white cursor-pointer"
                  : "text-white/30 cursor-not-allowed"
                }
              `}
              style={{
                background: hasAmount
                  ? "linear-gradient(135deg, #a855f7 0%, #6366f1 50%, #3b82f6 100%)"
                  : "rgba(255,255,255,0.03)",
                border: hasAmount
                  ? "1px solid rgba(168,85,247,0.3)"
                  : "1px solid rgba(255,255,255,0.06)",
                boxShadow: hasAmount
                  ? "0 0 30px rgba(168,85,247,0.25), 0 8px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15)"
                  : "none",
              }}
            >
              {/* Shimmer */}
              {hasAmount && !isProcessing && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                  animate={{ x: ["-200%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
                />
              )}
              
              {isProcessing ? (
                <div className="flex items-center gap-2.5 relative z-10">
                  <motion.svg
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <path d="M21 12a9 9 0 11-6.219-8.56" strokeLinecap="round"/>
                  </motion.svg>
                  <span>Bridging...</span>
                </div>
              ) : (
                <span className="relative z-10">{!hasAmount ? "Enter Amount" : "Bridge Assets"}</span>
              )}
            </motion.button>
          </div>

          {/* Security note */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[10px] text-white/20 font-medium">Secured by Arc Bridge Protocol v2</span>
          </div>
        </div>
      </div>

      {/* Live price ticker below card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-5 flex items-center justify-center gap-4"
      >
        {[
          { token: "ETH", price: "$2,547.82", change: "+2.4%" },
          { token: "ARC", price: "$0.10", change: "+8.7%" },
        ].map((item) => (
          <div key={item.token} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <span className="text-[10px] text-white/40 font-medium">{item.token}</span>
            <span className="text-[10px] text-white/60 font-semibold">{item.price}</span>
            <span className="text-[10px] text-green-400 font-medium">{item.change}</span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
