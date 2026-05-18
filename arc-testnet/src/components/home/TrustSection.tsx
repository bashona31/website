"use client";

import { motion } from "framer-motion";

const partners = [
  { name: "Ethereum", opacity: 0.4 },
  { name: "Chainlink", opacity: 0.35 },
  { name: "The Graph", opacity: 0.3 },
  { name: "Alchemy", opacity: 0.35 },
  { name: "IPFS", opacity: 0.3 },
  { name: "OpenZeppelin", opacity: 0.4 },
];

export default function TrustSection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-16 relative"
    >
      {/* Top divider */}
      <div className="section-divider mb-16" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[11px] text-white/20 font-medium tracking-[0.2em] uppercase mb-10">
          Built with industry-leading infrastructure
        </p>

        {/* Partner logos - text-based for now */}
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 mask-fade-edges">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group"
            >
              <span
                className="text-lg font-bold tracking-tight transition-all duration-500 group-hover:text-white/50"
                style={{ color: `rgba(255,255,255,${partner.opacity})` }}
              >
                {partner.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Trust metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          {[
            { icon: "🔒", text: "Audited Smart Contracts" },
            { icon: "⚡", text: "Sub-2min Bridging" },
            { icon: "🌐", text: "Multi-chain Support" },
            { icon: "💎", text: "Zero Slippage" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-sm">{item.icon}</span>
              <span className="text-[11px] text-white/30 font-medium">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div className="section-divider mt-16" />
    </motion.section>
  );
}
