"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui";

const features = [
  {
    title: "Lightning Fast Bridge",
    description: "Bridge assets between Arc Testnet and Sepolia in under 2 minutes with our optimized cross-chain messaging protocol.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-purple-500/20 to-indigo-500/10",
    borderColor: "rgba(168, 85, 247, 0.15)",
    iconBg: "rgba(168, 85, 247, 0.1)",
  },
  {
    title: "NFT Studio",
    description: "Create, mint, and manage your NFT collection with our intuitive drag-and-drop studio and IPFS storage.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-blue-500/20 to-cyan-500/10",
    borderColor: "rgba(59, 130, 246, 0.15)",
    iconBg: "rgba(59, 130, 246, 0.1)",
  },
  {
    title: "Multi-Chain Native",
    description: "Seamlessly interact across chains with automatic network detection, switching, and real-time balance updates.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    gradient: "from-cyan-500/20 to-teal-500/10",
    borderColor: "rgba(6, 182, 212, 0.15)",
    iconBg: "rgba(6, 182, 212, 0.1)",
  },
  {
    title: "Battle-tested Security",
    description: "Built on audited smart contracts with full transparency, decentralized validation, and multi-sig governance.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-green-500/20 to-emerald-500/10",
    borderColor: "rgba(16, 185, 129, 0.15)",
    iconBg: "rgba(16, 185, 129, 0.1)",
  },
  {
    title: "Real-time Tracking",
    description: "Monitor all bridge transactions with live status updates, push notifications, and direct explorer links.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-pink-500/20 to-rose-500/10",
    borderColor: "rgba(236, 72, 153, 0.15)",
    iconBg: "rgba(236, 72, 153, 0.1)",
  },
  {
    title: "Gas Optimized",
    description: "Intelligent gas estimation and batch processing to minimize your transaction costs across all operations.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-amber-500/20 to-orange-500/10",
    borderColor: "rgba(245, 158, 11, 0.15)",
    iconBg: "rgba(245, 158, 11, 0.1)",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-semibold text-neon-purple tracking-[0.2em] uppercase mb-4"
          >
            WHY ARC TESTNET
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 tracking-tight"
          >
            Built for the{" "}
            <span className="neon-text">Next Generation</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/35 max-w-2xl mx-auto text-base leading-relaxed"
          >
            Experience the most advanced cross-chain infrastructure with premium features
            designed for both developers and power users.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group"
            >
              <div
                className="relative h-full p-6 rounded-3xl overflow-hidden transition-all duration-500"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.005) 100%)",
                  border: `1px solid ${feature.borderColor}`,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.03)",
                }}
              >
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Top line accent */}
                <div
                  className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${feature.borderColor.replace('0.15', '0.4')}, transparent)` }}
                />

                <div className="relative z-10">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 text-white/80 group-hover:text-white transition-colors duration-300"
                    style={{
                      background: feature.iconBg,
                      border: `1px solid ${feature.borderColor}`,
                    }}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-[15px] font-semibold text-white mb-2.5 group-hover:text-white transition-colors">{feature.title}</h3>
                  <p className="text-[13px] text-white/35 leading-relaxed group-hover:text-white/50 transition-colors duration-300">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
