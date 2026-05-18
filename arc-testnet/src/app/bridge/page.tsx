"use client";

import { motion } from "framer-motion";
import { BridgeCard } from "@/components/bridge";
import PageWrapper from "@/components/layout/PageWrapper";

const recentBridges = [
  { id: 1, from: "Arc Testnet", to: "Sepolia", amount: "0.5 ETH", status: "completed", time: "2 min ago" },
  { id: 2, from: "Sepolia", to: "Arc Testnet", amount: "100 USDC", status: "completed", time: "5 min ago" },
  { id: 3, from: "Arc Testnet", to: "Sepolia", amount: "1.2 ETH", status: "pending", time: "Just now" },
];

export default function BridgePage() {
  return (
    <PageWrapper>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-[11px] font-semibold text-neon-purple tracking-[0.2em] uppercase mb-3"
          >
            CROSS-CHAIN TRANSFER
          </motion.p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight">
            Cross-Chain <span className="neon-text">Bridge</span>
          </h1>
          <p className="text-white/30 max-w-md mx-auto text-sm">
            Transfer your assets seamlessly between Arc Testnet and Sepolia with minimal fees and maximum speed.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Bridge Card - Center */}
          <div className="lg:col-span-2 flex justify-center">
            <BridgeCard />
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Bridge info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="p-5 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)",
                border: "1px solid rgba(255,255,255,0.05)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              <h3 className="text-xs font-semibold text-white/60 mb-4 uppercase tracking-wider">Bridge Info</h3>
              <div className="space-y-3">
                {[
                  { label: "Protocol", value: "Arc Bridge v2" },
                  { label: "TVL", value: "$1.2M" },
                  { label: "24h Volume", value: "$342K" },
                  { label: "Avg. Time", value: "~2 min", highlight: true },
                  { label: "Status", value: "Operational", status: true },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-[11px] text-white/25">{item.label}</span>
                    {item.status ? (
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.5)]" />
                        <span className="text-[11px] text-green-400 font-medium">{item.value}</span>
                      </div>
                    ) : (
                      <span className={`text-[11px] font-medium ${item.highlight ? "text-green-400" : "text-white/60"}`}>
                        {item.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent bridges */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="p-5 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)",
                border: "1px solid rgba(255,255,255,0.05)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              <h3 className="text-xs font-semibold text-white/60 mb-4 uppercase tracking-wider">Recent Bridges</h3>
              <div className="space-y-2.5">
                {recentBridges.map((bridge) => (
                  <div
                    key={bridge.id}
                    className="flex items-center justify-between p-3 rounded-xl transition-all duration-200 hover:bg-white/[0.02]"
                    style={{ border: "1px solid rgba(255,255,255,0.03)" }}
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-white">{bridge.amount}</p>
                      <p className="text-[9px] text-white/20 mt-0.5">
                        {bridge.from} → {bridge.to}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] rounded-md font-semibold ${
                          bridge.status === "completed"
                            ? "bg-green-500/8 text-green-400 border border-green-500/15"
                            : "bg-yellow-500/8 text-yellow-400 border border-yellow-500/15"
                        }`}
                      >
                        <span className={`w-1 h-1 rounded-full ${bridge.status === "completed" ? "bg-green-400" : "bg-yellow-400 animate-pulse"}`} />
                        {bridge.status}
                      </span>
                      <p className="text-[9px] text-white/15 mt-1">{bridge.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Supported routes */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="p-5 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)",
                border: "1px solid rgba(255,255,255,0.05)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              <h3 className="text-xs font-semibold text-white/60 mb-4 uppercase tracking-wider">Supported Routes</h3>
              <div className="space-y-2">
                {[
                  { from: "Arc Testnet", to: "Sepolia", tokens: "ETH, USDC, USDT", color: "#a855f7" },
                  { from: "Sepolia", to: "Arc Testnet", tokens: "ETH, USDC, USDT", color: "#627EEA" },
                ].map((route, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 p-3 rounded-xl"
                    style={{ border: "1px solid rgba(255,255,255,0.03)", background: "rgba(255,255,255,0.01)" }}
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{ background: `${route.color}12`, border: `1px solid ${route.color}20` }}
                    >
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: route.color, boxShadow: `0 0 6px ${route.color}40` }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] font-medium text-white">{route.from} → {route.to}</p>
                      <p className="text-[9px] text-white/20">{route.tokens}</p>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_4px_rgba(74,222,128,0.5)]" />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
