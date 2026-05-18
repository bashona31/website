"use client";

import { motion } from "framer-motion";
import { BridgeCard } from "@/components/bridge";
import { GlassCard } from "@/components/ui";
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
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Cross-Chain <span className="neon-text">Bridge</span>
          </h1>
          <p className="text-white/40 max-w-md mx-auto">
            Transfer your assets seamlessly between Arc Testnet and Sepolia with minimal fees.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Bridge Card - Center */}
          <div className="lg:col-span-2 flex justify-center">
            <BridgeCard />
          </div>

          {/* Sidebar - Recent activity */}
          <div className="space-y-6">
            {/* Bridge stats */}
            <GlassCard
              hover={false}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-sm font-semibold text-white/70 mb-4">Bridge Info</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">Protocol</span>
                  <span className="text-xs text-white/70 font-medium">Arc Bridge v2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">TVL</span>
                  <span className="text-xs text-white/70 font-medium">$1.2M</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">24h Volume</span>
                  <span className="text-xs text-white/70 font-medium">$342K</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">Avg. Time</span>
                  <span className="text-xs text-neon-green font-medium">~2 min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/40">Status</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
                    <span className="text-xs text-neon-green font-medium">Operational</span>
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Recent bridges */}
            <GlassCard
              hover={false}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-sm font-semibold text-white/70 mb-4">Recent Bridges</h3>
              <div className="space-y-3">
                {recentBridges.map((bridge) => (
                  <div
                    key={bridge.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]"
                  >
                    <div>
                      <p className="text-xs font-medium text-white">{bridge.amount}</p>
                      <p className="text-[10px] text-white/30">
                        {bridge.from} → {bridge.to}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex px-2 py-0.5 text-[10px] rounded-md font-medium ${
                          bridge.status === "completed"
                            ? "bg-neon-green/10 text-neon-green border border-neon-green/20"
                            : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                        }`}
                      >
                        {bridge.status}
                      </span>
                      <p className="text-[10px] text-white/20 mt-1">{bridge.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Supported routes */}
            <GlassCard
              hover={false}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-sm font-semibold text-white/70 mb-4">Supported Routes</h3>
              <div className="space-y-2">
                {[
                  { from: "Arc Testnet", to: "Sepolia", tokens: "ETH, USDC, USDT" },
                  { from: "Sepolia", to: "Arc Testnet", tokens: "ETH, USDC, USDT" },
                ].map((route, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]"
                  >
                    <div className="w-6 h-6 rounded-lg bg-neon-purple/10 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-neon-purple" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-white">{route.from} → {route.to}</p>
                      <p className="text-[10px] text-white/30">{route.tokens}</p>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-green" />
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
