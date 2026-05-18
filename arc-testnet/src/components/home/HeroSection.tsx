"use client";

import { motion } from "framer-motion";
import Link from "next/link";

function NetworkGraphic() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto aspect-square">
      {/* Ambient glow behind */}
      <div className="absolute inset-0 rounded-full bg-neon-purple/5 blur-[80px]" />
      
      {/* Outer ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ border: "1px solid rgba(168, 85, 247, 0.12)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {/* Dot on outer ring */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-neon-purple shadow-[0_0_12px_rgba(168,85,247,0.6)]" />
      </motion.div>

      {/* Middle ring */}
      <motion.div
        className="absolute inset-12 rounded-full"
        style={{ border: "1px solid rgba(99, 102, 241, 0.1)" }}
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-neon-blue shadow-[0_0_10px_rgba(59,130,246,0.6)]" />
      </motion.div>

      {/* Inner ring */}
      <motion.div
        className="absolute inset-24 rounded-full"
        style={{ border: "1px solid rgba(6, 182, 212, 0.08)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_rgba(6,182,212,0.6)]" />
      </motion.div>

      {/* Center logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative w-28 h-28 rounded-3xl flex items-center justify-center"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background: "linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(99, 102, 241, 0.1), rgba(59, 130, 246, 0.15))",
            border: "1px solid rgba(168, 85, 247, 0.2)",
            boxShadow: "0 0 60px rgba(168, 85, 247, 0.15), inset 0 1px 0 rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
          }}
        >
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" className="text-white">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {/* Pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-3xl border border-neon-purple/30"
            animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.div
            className="absolute inset-0 rounded-3xl border border-neon-purple/20"
            animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
          />
        </motion.div>
      </div>

      {/* Orbiting chain nodes */}
      {[
        { angle: 0, label: "ARC", color: "#a855f7", size: 44 },
        { angle: 90, label: "ETH", color: "#627EEA", size: 40 },
        { angle: 180, label: "OP", color: "#ff0420", size: 36 },
        { angle: 270, label: "ARB", color: "#28a0f0", size: 36 },
      ].map((node, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            top: "50%",
            left: "50%",
            width: node.size,
            height: node.size,
            marginLeft: -node.size / 2,
            marginTop: -node.size / 2,
          }}
          animate={{
            rotate: [node.angle, node.angle + 360],
          }}
          transition={{ duration: 35 + i * 5, repeat: Infinity, ease: "linear" }}
        >
          <motion.div
            style={{
              transform: `translateX(${180 + i * 10}px)`,
            }}
            animate={{ rotate: [-(node.angle), -(node.angle + 360)] }}
            transition={{ duration: 35 + i * 5, repeat: Infinity, ease: "linear" }}
          >
            <div
              className="flex items-center justify-center rounded-xl text-[9px] font-bold text-white/90 backdrop-blur-md"
              style={{
                width: node.size,
                height: node.size,
                background: `linear-gradient(135deg, ${node.color}20, ${node.color}08)`,
                border: `1px solid ${node.color}30`,
                boxShadow: `0 0 15px ${node.color}20`,
              }}
            >
              {node.label}
            </div>
          </motion.div>
        </motion.div>
      ))}

      {/* Animated data flow lines */}
      <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.3 }}>
        <defs>
          <linearGradient id="flowGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
            <stop offset="50%" stopColor="#a855f7" stopOpacity="1" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => (
          <motion.circle
            key={i}
            r="2"
            fill={i % 2 === 0 ? "#a855f7" : "#3b82f6"}
            initial={{ offsetDistance: "0%" }}
            animate={{ offsetDistance: "100%" }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
              delay: i * 1,
            }}
          >
            <animateMotion
              dur={`${3 + i}s`}
              repeatCount="indefinite"
              path={`M ${130 + i * 20} 260 Q 260 ${200 - i * 30} ${260 + i * 10} 130`}
            />
          </motion.circle>
        ))}
      </svg>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
      {/* Additional hero-specific background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full bg-neon-purple/[0.04] blur-[120px]" />
        <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] rounded-full bg-neon-blue/[0.03] blur-[80px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: Content */}
          <div className="text-center lg:text-left">
            {/* Premium badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 premium-badge mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.6)]" />
              </span>
              <span className="text-white/70 font-medium">Arc Testnet is Live</span>
              <span className="text-white/20">|</span>
              <span className="text-neon-purple font-medium">v2.0 Released</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-[72px] font-bold leading-[1.05] tracking-[-0.02em] mb-7"
            >
              Bridge the{" "}
              <span className="relative inline-block">
                <span className="neon-text">Future</span>
                <motion.span
                  className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #a855f7, #6366f1, #3b82f6, #06b6d4)",
                  }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>
              <br />
              <span className="text-white/90">of Arc</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg sm:text-xl text-white/40 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed font-light"
            >
              The next-generation cross-chain infrastructure connecting Arc Testnet 
              with Sepolia. Bridge assets, mint NFTs, and explore the decentralized future
              — all in one premium experience.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <Link href="/bridge">
                <motion.button
                  whileHover={{ scale: 1.03, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative overflow-hidden flex items-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-white text-base"
                  style={{
                    background: "linear-gradient(135deg, #a855f7 0%, #6366f1 50%, #3b82f6 100%)",
                    boxShadow: "0 0 30px rgba(168, 85, 247, 0.3), 0 8px 25px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.15)",
                  }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                    animate={{ x: ["-200%", "200%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
                  />
                  <span className="relative z-10">Launch Bridge</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="relative z-10 transition-transform group-hover:translate-x-1">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.button>
              </Link>
              <Link href="/nft-studio">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-white/80 text-base transition-all duration-300 hover:text-white"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round"/>
                    <path d="M12 8v8M8 12h8" strokeLinecap="round"/>
                  </svg>
                  Mint NFT
                </motion.button>
              </Link>
            </motion.div>

            {/* Quick stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-14 flex items-center gap-8 justify-center lg:justify-start"
            >
              {[
                { label: "Total Bridged", value: "$2.4M", icon: "💎" },
                { label: "Transactions", value: "48.2K", icon: "⚡" },
                { label: "Active Users", value: "12.8K", icon: "👥" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  className="text-center lg:text-left"
                >
                  <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
                  <p className="text-[11px] text-white/30 font-medium mt-0.5">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Network Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <NetworkGraphic />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] text-white/20 font-medium tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center pt-1.5">
            <motion.div
              className="w-1 h-2 rounded-full bg-white/30"
              animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
