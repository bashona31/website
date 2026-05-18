"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { GlassCard, GlowButton, StatCard } from "@/components/ui";
import { SectionWrapper } from "@/components/layout/PageWrapper";

// Hero animated network graphic
function NetworkGraphic() {
  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square">
      {/* Outer ring */}
      <motion.div
        className="absolute inset-0 rounded-full border border-neon-purple/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      {/* Middle ring */}
      <motion.div
        className="absolute inset-8 rounded-full border border-neon-blue/20"
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      {/* Inner ring */}
      <motion.div
        className="absolute inset-16 rounded-full border border-neon-cyan/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Center logo */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-24 h-24 rounded-3xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{ boxShadow: "0 0 60px rgba(168, 85, 247, 0.3)" }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-white">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </div>

      {/* Orbiting nodes */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <motion.div
          key={i}
          className="absolute w-4 h-4"
          style={{
            top: "50%",
            left: "50%",
            transform: `rotate(${angle}deg) translateX(140px) rotate(-${angle}deg)`,
          }}
          animate={{
            rotate: [angle, angle + 360],
          }}
          transition={{ duration: 20 + i * 2, repeat: Infinity, ease: "linear" }}
        >
          <div
            className={`w-3 h-3 rounded-full ${
              i % 3 === 0 ? "bg-neon-purple" : i % 3 === 1 ? "bg-neon-blue" : "bg-neon-cyan"
            }`}
            style={{
              boxShadow: `0 0 10px ${i % 3 === 0 ? "rgba(168,85,247,0.5)" : i % 3 === 1 ? "rgba(59,130,246,0.5)" : "rgba(6,182,212,0.5)"}`,
            }}
          />
        </motion.div>
      ))}

      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.15 }}>
        <motion.line
          x1="50%" y1="25%" x2="75%" y2="50%"
          stroke="url(#purpleGradient)" strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.line
          x1="50%" y1="75%" x2="25%" y2="50%"
          stroke="url(#blueGradient)" strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <defs>
          <linearGradient id="purpleGradient">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="blueGradient">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// Features data
const features = [
  {
    title: "Lightning Fast Bridge",
    description: "Bridge assets between Arc Testnet and Sepolia in seconds with our optimized cross-chain protocol.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-neon-purple to-neon-blue",
  },
  {
    title: "NFT Studio",
    description: "Create, mint, and manage your NFT collection with our intuitive drag-and-drop studio.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-neon-blue to-neon-cyan",
  },
  {
    title: "Multi-Chain Support",
    description: "Seamlessly interact across chains with automatic network detection and switching.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    gradient: "from-neon-cyan to-neon-green",
  },
  {
    title: "Secure & Trustless",
    description: "Built on battle-tested smart contracts with full transparency and decentralized validation.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-neon-green to-neon-purple",
  },
  {
    title: "Real-time Tracking",
    description: "Monitor all your bridge transactions with real-time status updates and explorer links.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-neon-purple to-neon-pink",
  },
  {
    title: "Gas Optimized",
    description: "Intelligent gas estimation and optimization to minimize your transaction costs.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-neon-pink to-neon-blue",
  },
];

// Supported chains section
const chains = [
  { name: "Arc Testnet", color: "#a855f7", status: "Live" },
  { name: "Sepolia", color: "#627EEA", status: "Live" },
  { name: "Goerli", color: "#3b82f6", status: "Coming Soon" },
  { name: "Mumbai", color: "#8247E5", status: "Coming Soon" },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Hero background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-neon-purple/5 blur-[120px]" />
          <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-neon-blue/5 blur-[80px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Content */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-purple/10 border border-neon-purple/20 mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                <span className="text-sm text-neon-purple font-medium">Arc Testnet is Live</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6"
              >
                Bridge the{" "}
                <span className="relative">
                  <span className="neon-text">Future</span>
                  <motion.span
                    className="absolute -bottom-2 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  />
                </span>
                <br />
                of Arc
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg sm:text-xl text-white/50 max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed"
              >
                The next-generation cross-chain bridge connecting Arc Testnet with Sepolia. 
                Bridge assets, mint NFTs, and explore the decentralized future.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
              >
                <Link href="/bridge">
                  <GlowButton size="lg" variant="primary">
                    Launch App
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-1">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </GlowButton>
                </Link>
                <Link href="/nft-studio">
                  <GlowButton size="lg" variant="secondary">
                    Mint NFT
                  </GlowButton>
                </Link>
              </motion.div>

              {/* Quick stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="mt-12 flex items-center gap-8 justify-center lg:justify-start"
              >
                {[
                  { label: "Total Bridged", value: "$2.4M" },
                  { label: "Transactions", value: "48.2K" },
                  { label: "Active Users", value: "12.8K" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs text-white/40">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Network Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block"
            >
              <NetworkGraphic />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
            <div className="w-1 h-3 rounded-full bg-white/40" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <SectionWrapper className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              label="Total Bridged Volume"
              value="$2.4M"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              trend="+23.5% this week"
              trendUp
              delay={0}
            />
            <StatCard
              label="Total NFTs Minted"
              value="3,847"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              trend="+156 today"
              trendUp
              delay={0.1}
            />
            <StatCard
              label="Active Users"
              value="12,847"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              trend="+842 this week"
              trendUp
              delay={0.2}
            />
            <StatCard
              label="Total Transactions"
              value="48,291"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              trend="+1.2K today"
              trendUp
              delay={0.3}
            />
          </div>
        </div>
      </SectionWrapper>

      {/* Features Section */}
      <SectionWrapper className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-16">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm font-medium text-neon-purple mb-4"
            >
              WHY ARC TESTNET
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Built for the{" "}
              <span className="neon-text">Next Generation</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/40 max-w-2xl mx-auto"
            >
              Experience the most advanced cross-chain infrastructure with premium features
              designed for both developers and users.
            </motion.p>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <GlassCard
                key={feature.title}
                hover
                glow
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 text-white`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{feature.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Supported Chains Section */}
      <SectionWrapper className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold mb-4"
            >
              Supported <span className="neon-text">Networks</span>
            </motion.h2>
            <p className="text-white/40">Bridge seamlessly across our supported testnet chains.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {chains.map((chain, i) => (
              <GlassCard
                key={chain.name}
                hover
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${chain.color}20` }}
                  >
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: chain.color, boxShadow: `0 0 12px ${chain.color}60` }}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{chain.name}</h4>
                    <span className={`text-xs ${chain.status === "Live" ? "text-neon-green" : "text-white/30"}`}>
                      {chain.status}
                    </span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <GlassCard hover={false} padding="p-12 sm:p-16" className="text-center relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-blue/5" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-neon-purple/40 to-transparent" />
            
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to <span className="neon-text">Bridge</span>?
              </h2>
              <p className="text-white/40 mb-8 max-w-lg mx-auto">
                Start bridging your assets between Arc Testnet and Sepolia today. 
                Fast, secure, and completely free on testnet.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/bridge">
                  <GlowButton size="lg" variant="primary">
                    Start Bridging
                  </GlowButton>
                </Link>
                <Link href="/nft-studio">
                  <GlowButton size="lg" variant="outline">
                    Explore NFTs
                  </GlowButton>
                </Link>
              </div>
            </div>
          </GlassCard>
        </div>
      </SectionWrapper>
    </div>
  );
}
