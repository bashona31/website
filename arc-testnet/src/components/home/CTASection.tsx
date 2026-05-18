"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-24 relative">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.008) 100%)",
            border: "1px solid rgba(168, 85, 247, 0.12)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(168,85,247,0.05)",
          }}
        >
          {/* Background effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/[0.04] via-transparent to-neon-blue/[0.03]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-neon-purple/40 to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent" />
          
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-neon-purple/10 to-transparent rounded-br-full" />
          <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-neon-blue/10 to-transparent rounded-tl-full" />

          <div className="relative z-10 px-8 sm:px-12 lg:px-16 py-14 sm:py-16 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 tracking-tight">
                Ready to{" "}
                <span className="neon-text">Bridge</span>?
              </h2>
              <p className="text-white/35 mb-10 max-w-lg mx-auto text-base leading-relaxed">
                Start bridging your assets between Arc Testnet and Sepolia today.
                Fast, secure, and completely free on testnet.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/bridge">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="relative overflow-hidden flex items-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-white"
                    style={{
                      background: "linear-gradient(135deg, #a855f7 0%, #6366f1 50%, #3b82f6 100%)",
                      boxShadow: "0 0 30px rgba(168, 85, 247, 0.3), 0 8px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                      animate={{ x: ["-200%", "200%"] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 4 }}
                    />
                    <span className="relative z-10">Start Bridging</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="relative z-10">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.button>
                </Link>
                <Link href="/nft-studio">
                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-white/70 transition-all duration-300 hover:text-white"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(168, 85, 247, 0.2)",
                    }}
                  >
                    Explore NFTs
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
