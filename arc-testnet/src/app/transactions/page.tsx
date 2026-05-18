"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import PageWrapper from "@/components/layout/PageWrapper";

interface Transaction {
  id: string;
  type: "bridge" | "mint" | "transfer";
  status: "completed" | "pending" | "failed";
  amount: string;
  token: string;
  txHash: string;
  timestamp: string;
  fromChain: string;
  toChain: string;
  gasUsed: string;
  usdValue: string;
}

const mockTransactions: Transaction[] = [
  { id: "1", type: "bridge", status: "completed", amount: "0.5", token: "ETH", txHash: "0xabcd...ef12", timestamp: "2 min ago", fromChain: "Arc Testnet", toChain: "Sepolia", gasUsed: "0.0012 ETH", usdValue: "$1,250" },
  { id: "2", type: "mint", status: "completed", amount: "1", token: "NFT", txHash: "0x3456...7890", timestamp: "5 min ago", fromChain: "Arc Testnet", toChain: "Arc Testnet", gasUsed: "0.0024 ETH", usdValue: "—" },
  { id: "3", type: "bridge", status: "pending", amount: "100", token: "USDC", txHash: "0x9012...3456", timestamp: "Just now", fromChain: "Sepolia", toChain: "Arc Testnet", gasUsed: "~0.0015 ETH", usdValue: "$100" },
  { id: "4", type: "bridge", status: "completed", amount: "1.2", token: "ETH", txHash: "0x7890...abcd", timestamp: "1 hour ago", fromChain: "Arc Testnet", toChain: "Sepolia", gasUsed: "0.0011 ETH", usdValue: "$3,000" },
  { id: "5", type: "transfer", status: "completed", amount: "250", token: "USDT", txHash: "0xdef0...1234", timestamp: "2 hours ago", fromChain: "Arc Testnet", toChain: "Arc Testnet", gasUsed: "0.0008 ETH", usdValue: "$250" },
  { id: "6", type: "bridge", status: "failed", amount: "0.3", token: "ETH", txHash: "0x5678...9abc", timestamp: "3 hours ago", fromChain: "Sepolia", toChain: "Arc Testnet", gasUsed: "0.0010 ETH", usdValue: "$750" },
  { id: "7", type: "mint", status: "completed", amount: "1", token: "NFT", txHash: "0xcdef...0123", timestamp: "5 hours ago", fromChain: "Arc Testnet", toChain: "Arc Testnet", gasUsed: "0.0022 ETH", usdValue: "—" },
];

const typeFilters = ["All", "Bridge", "Mint", "Transfer"];
const statusFilters = ["All Status", "Completed", "Pending", "Failed"];

const typeConfig: Record<string, { icon: JSX.Element; color: string; bg: string }> = {
  bridge: {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#3b82f6",
    bg: "rgba(59, 130, 246, 0.08)",
  },
  mint: {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#a855f7",
    bg: "rgba(168, 85, 247, 0.08)",
  },
  transfer: {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#06b6d4",
    bg: "rgba(6, 182, 212, 0.08)",
  },
};

const statusConfig: Record<string, { color: string; bg: string; dot: string }> = {
  completed: { color: "#34d399", bg: "rgba(16,185,129,0.06)", dot: "bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.5)]" },
  pending: { color: "#fbbf24", bg: "rgba(245,158,11,0.06)", dot: "bg-yellow-400 animate-pulse shadow-[0_0_6px_rgba(251,191,36,0.5)]" },
  failed: { color: "#f87171", bg: "rgba(239,68,68,0.06)", dot: "bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.4)]" },
};

function TransactionRow({ tx, index }: { tx: Transaction; index: number }) {
  const type = typeConfig[tx.type];
  const status = statusConfig[tx.status];

  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <div
        className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl transition-all duration-400 hover:-translate-y-0.5"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.015) 0%, rgba(255,255,255,0.003) 100%)",
          border: "1px solid rgba(255,255,255,0.04)",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        {/* Type icon */}
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-105"
          style={{ background: type.bg, border: `1px solid ${type.color}20`, color: type.color }}
        >
          {type.icon}
        </div>

        {/* Main info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[13px] font-semibold text-white capitalize">{tx.type}</span>
            <span className="text-white/10">•</span>
            <span className="text-[11px] text-white/25">{tx.timestamp}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-white/20">
            <span>{tx.fromChain}</span>
            {tx.fromChain !== tx.toChain && (
              <>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/15">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>{tx.toChain}</span>
              </>
            )}
          </div>
        </div>

        {/* Amount & USD */}
        <div className="text-right hidden sm:block">
          <p className="text-[13px] font-bold text-white">{tx.amount} {tx.token}</p>
          <p className="text-[10px] text-white/20 mt-0.5">{tx.usdValue}</p>
        </div>

        {/* Status badge */}
        <div
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg flex-shrink-0"
          style={{ background: status.bg, border: `1px solid ${status.color}15` }}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
          <span className="text-[10px] font-semibold capitalize" style={{ color: status.color }}>
            {tx.status}
          </span>
        </div>

        {/* Explorer link */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 rounded-lg text-white/10 hover:text-white/50 hover:bg-white/[0.03] transition-all opacity-0 group-hover:opacity-100 flex-shrink-0"
          title="View on explorer"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="15,3 21,3 21,9" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="10" y1="14" x2="21" y2="3" strokeLinecap="round"/>
          </svg>
        </motion.button>
      </div>

      {/* Left accent bar on hover */}
      <div
        className="absolute left-0 top-3 bottom-3 w-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{ background: type.color }}
      />
    </motion.div>
  );
}

export default function TransactionsPage() {
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const filteredTransactions = mockTransactions.filter((tx) => {
    const typeMatch = typeFilter === "All" || tx.type === typeFilter.toLowerCase();
    const statusMatch = statusFilter === "All Status" || tx.status === statusFilter.toLowerCase();
    return typeMatch && statusMatch;
  });

  const stats = {
    total: mockTransactions.length,
    completed: mockTransactions.filter((t) => t.status === "completed").length,
    pending: mockTransactions.filter((t) => t.status === "pending").length,
    failed: mockTransactions.filter((t) => t.status === "failed").length,
  };

  return (
    <PageWrapper>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-[11px] font-semibold text-neon-purple tracking-[0.2em] uppercase mb-3"
          >
            ACTIVITY LOG
          </motion.p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight">
            Transaction <span className="neon-text">History</span>
          </h1>
          <p className="text-white/30 max-w-md mx-auto text-sm">
            Track all your bridge transfers, NFT mints, and token transactions.
          </p>
        </motion.div>

        {/* Summary stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-4 gap-3 mb-8"
        >
          {[
            { label: "Total", value: stats.total, color: "text-white" },
            { label: "Completed", value: stats.completed, color: "text-green-400" },
            { label: "Pending", value: stats.pending, color: "text-yellow-400" },
            { label: "Failed", value: stats.failed, color: "text-red-400" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              className="p-4 rounded-xl text-center"
              style={{
                background: "rgba(255,255,255,0.015)",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-[10px] text-white/20 font-medium mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap items-center gap-3 mb-7"
        >
          {/* Type filters */}
          <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
            {typeFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setTypeFilter(filter)}
                className={`
                  relative px-3.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-300
                  ${typeFilter === filter
                    ? "text-white"
                    : "text-white/30 hover:text-white/55"
                  }
                `}
              >
                {typeFilter === filter && (
                  <motion.div
                    layoutId="txTypeFilter"
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: "linear-gradient(135deg, rgba(168,85,247,0.1), rgba(59,130,246,0.05))",
                      border: "1px solid rgba(168,85,247,0.18)",
                    }}
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            ))}
          </div>

          {/* Status filters */}
          <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
            {statusFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`
                  relative px-3.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-300
                  ${statusFilter === filter
                    ? "text-white"
                    : "text-white/30 hover:text-white/55"
                  }
                `}
              >
                {statusFilter === filter && (
                  <motion.div
                    layoutId="txStatusFilter"
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Transaction list */}
        <div className="space-y-2.5">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((tx, i) => (
              <TransactionRow key={tx.id} tx={tx} index={i} />
            ))
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5">
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-white/50 mb-1">No Transactions Found</h3>
              <p className="text-[11px] text-white/25">Try adjusting your filters</p>
            </motion.div>
          )}
        </div>

        {/* Load more */}
        {filteredTransactions.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center mt-8"
          >
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 rounded-xl text-[12px] font-semibold text-white/50 transition-all hover:text-white/70"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              Load More Transactions
            </motion.button>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  );
}
