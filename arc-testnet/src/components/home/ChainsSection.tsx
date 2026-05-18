"use client";

import { motion } from "framer-motion";

const chains = [
  { name: "Arc Testnet", symbol: "ARC", color: "#a855f7", status: "Live", desc: "Native L2 Chain" },
  { name: "Sepolia", symbol: "ETH", color: "#627EEA", status: "Live", desc: "Ethereum Testnet" },
  { name: "Goerli", symbol: "ETH", color: "#3b82f6", status: "Coming Soon", desc: "Ethereum Testnet" },
  { name: "Mumbai", symbol: "MATIC", color: "#8247E5", status: "Coming Soon", desc: "Polygon Testnet" },
];

export default function ChainsSection() {
  return (
    <section className="py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[11px] font-semibold text-neon-blue tracking-[0.2em] uppercase mb-4"
          >
            MULTI-CHAIN
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 tracking-tight"
          >
            Supported <span className="neon-text">Networks</span>
          </motion.h2>
          <p className="text-white/35 max-w-md mx-auto">
            Bridge seamlessly across our growing network of supported testnet chains.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {chains.map((chain, i) => (
            <motion.div
              key={chain.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div
                className="relative p-5 rounded-2xl overflow-hidden transition-all duration-500"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)",
                  border: `1px solid ${chain.status === "Live" ? chain.color + "25" : "rgba(255,255,255,0.04)"}`,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
                }}
              >
                {/* Chain icon */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300"
                    style={{
                      background: `${chain.color}12`,
                      border: `1px solid ${chain.color}20`,
                      boxShadow: `0 0 20px ${chain.color}10`,
                    }}
                  >
                    <div
                      className="w-5 h-5 rounded-full transition-shadow duration-300 group-hover:shadow-lg"
                      style={{
                        backgroundColor: chain.color,
                        boxShadow: `0 0 12px ${chain.color}50`,
                      }}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{chain.name}</h4>
                    <p className="text-[10px] text-white/25">{chain.desc}</p>
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-white/20 font-medium">{chain.symbol}</span>
                  <div className="flex items-center gap-1.5">
                    {chain.status === "Live" ? (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.5)]" />
                        <span className="text-[10px] text-green-400 font-medium">{chain.status}</span>
                      </>
                    ) : (
                      <>
                        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                        <span className="text-[10px] text-white/25 font-medium">{chain.status}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
