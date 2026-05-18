"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { GlassCard, GlowButton } from "@/components/ui";
import PageWrapper from "@/components/layout/PageWrapper";

interface Transaction {
  id: string;
  type: "bridge" | "mint" | "transfer";
  status: "completed" | "pending" | "failed";
  from: string;
  to: string;
  amount: string;
  token: string;
  txHash: string;
  timestamp: string;
  fromChain: string;
  toChain: string;
  gasUsed: string;
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "bridge",
    status: "completed",
    from: "0x1a2b...3c4d",
    to: "0x5e6f...7g8h",
    amount: "0.5",
    token: "ETH",
    txHash: "0xabcd...ef12",
    timestamp: "2 min ago",
    fromChain: "Arc Testnet",
    toChain: "Sepolia",
    gasUsed: "0.0012 ETH",
  },
  {
    id: "2",
    type: "mint",
    status: "completed",
    from: "0x1a2b...3c4d",
    to: "0x0000...0000",
    amount: "1",
    token: "NFT",
    txHash: "0x3456...7890",
    timestamp: "5 min ago",
    fromChain: "Arc Testnet",
    toChain: "Arc Testnet",
    gasUsed: "0.0024 ETH",
  },
  {
    id: "3",
    type: "bridge",
    status: "pending",
    from: "0x1a2b...3c4d",
    to: "0x5e6f...7g8h",
    amount: "100",
    token: "USDC",
    txHash: "0x9012...3456",
    timestamp: "Just now",
    fromChain: "Sepolia",
    toChain: "Arc Testnet",
    gasUsed: "~0.0015 ETH",
  },
  {
    id: "4",
    type: "bridge",
    status: "completed",
    from: "0x1a2b...3c4d",
    to: "0x5e6f...7g8h",
    amount: "1.2",
    token: "ETH",
    txHash: "0x7890...abcd",
    timestamp: "1 hour ago",
    fromChain: "Arc Testnet",
    toChain: "Sepolia",
    gasUsed: "0.0011 ETH",
  },
  {
    id: "5",
    type: "transfer",
    status: "completed",
    from: "0x1a2b...3c4d",
    to: "0x9i0j...1k2l",
    amount: "250",
    token: "USDT",
    txHash: "0xdef0...1234",
    timestamp: "2 hours ago",
    fromChain: "Arc Testnet",
    toChain: "Arc Testnet",
    gasUsed: "0.0008 ETH",
  },
  {
    id: "6",
    type: "bridge",
    status: "failed",
    from: "0x1a2b...3c4d",
    to: "0x5e6f...7g8h",
    amount: "0.3",
    token: "ETH",
    txHash: "0x5678...9abc",
    timestamp: "3 hours ago",
    fromChain: "Sepolia",
    toChain: "Arc Testnet",
    gasUsed: "0.0010 ETH",
  },
  {
    id: "7",
    type: "mint",
    status: "completed",
    from: "0x1a2b...3c4d",
    to: "0x0000...0000",
    amount: "1",
    token: "NFT",
    txHash: "0xcdef...0123",
    timestamp: "5 hours ago",
    fromChain: "Arc Testnet",
    toChain: "Arc Testnet",
    gasUsed: "0.0022 ETH",
  },
];

const typeFilters = ["All", "Bridge", "Mint", "Transfer"];
const statusFilters = ["All Status", "Completed", "Pending", "Failed"];

function TransactionRow({ tx, index }: { tx: Transaction; index: number }) {
  const typeIcons: Record<string, JSX.Element> = {
    bridge: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    mint: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    transfer: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  };

  const typeColors: Record<string, string> = {
    bridge: "text-neon-blue bg-neon-blue/10 border-neon-blue/20",
    mint: "text-neon-purple bg-neon-purple/10 border-neon-purple/20",
    transfer: "text-neon-cyan bg-neon-cyan/10 border-neon-cyan/20",
  };

  const statusStyles: Record<string, { bg: string; text: string; dot: string }> = {
    completed: { bg: "bg-neon-green/10 border-neon-green/20", text: "text-neon-green", dot: "bg-neon-green" },
    pending: { bg: "bg-yellow-500/10 border-yellow-500/20", text: "text-yellow-400", dot: "bg-yellow-400 animate-pulse" },
    failed: { bg: "bg-red-500/10 border-red-500/20", text: "text-red-400", dot: "bg-red-400" },
  };

  const status = statusStyles[tx.status];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.01] border border-white/[0.04] hover:bg-white/[0.03] hover:border-white/[0.08] transition-all duration-300 group"
    >
      {/* Type icon */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${typeColors[tx.type]}`}>
        {typeIcons[tx.type]}
      </div>

      {/* Main info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-white capitalize">{tx.type}</span>
          <span className="text-xs text-white/20">•</span>
          <span className="text-xs text-white/40">{tx.timestamp}</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-white/30">
          <span>{tx.fromChain}</span>
          {tx.fromChain !== tx.toChain && (
            <>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/20">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>{tx.toChain}</span>
            </>
          )}
        </div>
      </div>

      {/* Amount */}
      <div className="text-right hidden sm:block">
        <p className="text-sm font-semibold text-white">{tx.amount} {tx.token}</p>
        <p className="text-[10px] text-white/30">Gas: {tx.gasUsed}</p>
      </div>

      {/* Status badge */}
      <div className={`px-2.5 py-1 rounded-lg border flex items-center gap-1.5 ${status.bg}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
        <span className={`text-[10px] font-medium capitalize ${status.text}`}>{tx.status}</span>
      </div>

      {/* Explorer link */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="p-2 rounded-lg text-white/20 hover:text-white/60 hover:bg-white/[0.05] transition-all opacity-0 group-hover:opacity-100"
        title="View on explorer"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="15,3 21,3 21,9" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="10" y1="14" x2="21" y2="3" strokeLinecap="round"/>
        </svg>
      </motion.button>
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

  return (
    <PageWrapper>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Transaction <span className="neon-text">History</span>
          </h1>
          <p className="text-white/40 max-w-md mx-auto">
            Track all your bridge transfers, NFT mints, and token transactions.
          </p>
        </motion.div>

        {/* Summary cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: "Total Tx", value: "7", color: "text-white" },
            { label: "Completed", value: "5", color: "text-neon-green" },
            { label: "Pending", value: "1", color: "text-yellow-400" },
            { label: "Failed", value: "1", color: "text-red-400" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04] text-center"
            >
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-[10px] text-white/40 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap items-center gap-3 mb-6"
        >
          {/* Type filters */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            {typeFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setTypeFilter(filter)}
                className={`
                  px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200
                  ${typeFilter === filter
                    ? "bg-neon-purple/15 text-neon-purple border border-neon-purple/20"
                    : "text-white/40 hover:text-white/70"
                  }
                `}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Status filters */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            {statusFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setStatusFilter(filter)}
                className={`
                  px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200
                  ${statusFilter === filter
                    ? "bg-white/[0.06] text-white border border-white/[0.1]"
                    : "text-white/40 hover:text-white/70"
                  }
                `}
              >
                {filter}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Transaction list */}
        <div className="space-y-3">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((tx, i) => (
              <TransactionRow key={tx.id} tx={tx} index={i} />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-white/60 mb-1">No Transactions Found</h3>
              <p className="text-xs text-white/30">Try adjusting your filters</p>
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
            <GlowButton variant="secondary" size="sm">
              Load More Transactions
            </GlowButton>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  );
}
