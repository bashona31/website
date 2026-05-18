"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useRef } from "react";
import PageWrapper from "@/components/layout/PageWrapper";

interface NFT {
  id: number;
  name: string;
  collection: string;
  chain: string;
  chainColor: string;
  mintDate: string;
  tokenId: string;
  rarity: string;
  gradientFrom: string;
  gradientTo: string;
}

const mockNFTs: NFT[] = [
  { id: 1, name: "Cosmic Voyager #001", collection: "Arc Genesis", chain: "Arc Testnet", chainColor: "#a855f7", mintDate: "Mar 15, 2024", tokenId: "0x1a...3f4d", rarity: "Legendary", gradientFrom: "#a855f7", gradientTo: "#6366f1" },
  { id: 2, name: "Digital Horizon #042", collection: "Arc Genesis", chain: "Arc Testnet", chainColor: "#a855f7", mintDate: "Mar 14, 2024", tokenId: "0x2b...5e6f", rarity: "Epic", gradientFrom: "#3b82f6", gradientTo: "#06b6d4" },
  { id: 3, name: "Neon Pulse #007", collection: "Cyber Collection", chain: "Sepolia", chainColor: "#627EEA", mintDate: "Mar 13, 2024", tokenId: "0x3c...7g8h", rarity: "Rare", gradientFrom: "#06b6d4", gradientTo: "#10b981" },
  { id: 4, name: "Arc Fragment #128", collection: "Arc Fragments", chain: "Arc Testnet", chainColor: "#a855f7", mintDate: "Mar 12, 2024", tokenId: "0x4d...9i0j", rarity: "Uncommon", gradientFrom: "#ec4899", gradientTo: "#a855f7" },
  { id: 5, name: "Stellar Dream #003", collection: "Stellar Series", chain: "Sepolia", chainColor: "#627EEA", mintDate: "Mar 11, 2024", tokenId: "0x5e...1k2l", rarity: "Epic", gradientFrom: "#f59e0b", gradientTo: "#ef4444" },
  { id: 6, name: "Void Walker #055", collection: "Cyber Collection", chain: "Arc Testnet", chainColor: "#a855f7", mintDate: "Mar 10, 2024", tokenId: "0x6f...3m4n", rarity: "Legendary", gradientFrom: "#8b5cf6", gradientTo: "#ec4899" },
];

const filters = ["All", "Arc Testnet", "Sepolia"];

const rarityColors: Record<string, string> = {
  Legendary: "#f59e0b",
  Epic: "#a855f7",
  Rare: "#3b82f6",
  Uncommon: "#10b981",
};

function NFTCard({ nft, index }: { nft: NFT; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["4deg", "-4deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-4deg", "4deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPos = (e.clientX - rect.left) / rect.width - 0.5;
    const yPos = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPos);
    y.set(yPos);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className="group cursor-pointer"
    >
      <div
        className="relative rounded-2xl overflow-hidden transition-all duration-500 group-hover:shadow-[0_20px_60px_rgba(168,85,247,0.12)]"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.005) 100%)",
          border: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          transform: "translateZ(0)",
        }}
      >
        {/* Image area */}
        <div className="relative aspect-square overflow-hidden">
          {/* Gradient placeholder art */}
          <div
            className="w-full h-full flex items-center justify-center transition-transform duration-700 group-hover:scale-110"
            style={{
              background: `linear-gradient(135deg, ${nft.gradientFrom}15 0%, ${nft.gradientTo}10 100%)`,
            }}
          >
            <div className="text-center" style={{ transform: "translateZ(20px)" }}>
              <div
                className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center transition-all duration-500 group-hover:scale-110"
                style={{
                  background: `linear-gradient(135deg, ${nft.gradientFrom}20, ${nft.gradientTo}15)`,
                  border: `1px solid ${nft.gradientFrom}30`,
                  boxShadow: `0 0 25px ${nft.gradientFrom}15`,
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={nft.gradientFrom} strokeWidth="1.5" className="opacity-70">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-[10px] text-white/15 font-medium">{nft.name}</span>
            </div>
          </div>

          {/* Top badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            {/* Chain badge */}
            <span
              className="px-2.5 py-1 text-[9px] rounded-lg font-semibold backdrop-blur-md"
              style={{
                background: `${nft.chainColor}12`,
                border: `1px solid ${nft.chainColor}25`,
                color: nft.chainColor,
              }}
            >
              {nft.chain}
            </span>
            {/* Rarity badge */}
            <span
              className="px-2 py-1 text-[9px] rounded-lg font-semibold backdrop-blur-md"
              style={{
                background: `${rarityColors[nft.rarity]}10`,
                border: `1px solid ${rarityColors[nft.rarity]}20`,
                color: rarityColors[nft.rarity],
              }}
            >
              {nft.rarity}
            </span>
          </div>

          {/* Hover overlay with actions */}
          <motion.div
            className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-400"
            style={{
              background: "linear-gradient(to top, rgba(3,1,8,0.9) 0%, rgba(3,1,8,0.4) 50%, transparent 100%)",
            }}
          >
            <div className="w-full flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-2.5 rounded-xl text-[11px] font-semibold text-white"
                style={{
                  background: "linear-gradient(135deg, #a855f7, #6366f1)",
                  boxShadow: "0 0 15px rgba(168,85,247,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                }}
              >
                View Details
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="py-2.5 px-3 rounded-xl text-[11px] font-medium"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="15,3 21,3 21,9" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="10" y1="14" x2="21" y2="3" strokeLinecap="round"/>
                </svg>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Card content */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] text-neon-purple font-semibold">{nft.collection}</span>
            <span className="text-[9px] text-white/15 font-mono">{nft.tokenId}</span>
          </div>
          <h4 className="font-semibold text-white text-[13px] mb-2 group-hover:text-white transition-colors">{nft.name}</h4>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-white/20">{nft.mintDate}</span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: nft.chainColor, boxShadow: `0 0 4px ${nft.chainColor}50` }} />
              <span className="text-[10px] text-white/25">{nft.chain}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function MyNFTsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredNFTs = activeFilter === "All"
    ? mockNFTs
    : mockNFTs.filter((nft) => nft.chain === activeFilter);

  return (
    <PageWrapper>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
            YOUR COLLECTION
          </motion.p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight">
            My <span className="neon-text">NFTs</span>
          </h1>
          <p className="text-white/30 max-w-md mx-auto text-sm">
            Your NFT collection across Arc Testnet and Sepolia networks.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-8 mb-8 p-5 rounded-2xl"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.015) 0%, rgba(255,255,255,0.005) 100%)",
            border: "1px solid rgba(255,255,255,0.04)",
          }}
        >
          {[
            { label: "Total NFTs", value: mockNFTs.length.toString(), color: "text-white" },
            { label: "Collections", value: "3", color: "text-neon-purple" },
            { label: "Networks", value: "2", color: "text-neon-blue" },
            { label: "Floor Value", value: "0.8 ETH", color: "text-neon-cyan" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-[10px] text-white/25 font-medium mt-0.5">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex items-center justify-center gap-2 mb-10"
        >
          <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`
                  relative px-5 py-2 rounded-lg text-[12px] font-semibold transition-all duration-300
                  ${activeFilter === filter
                    ? "text-white"
                    : "text-white/35 hover:text-white/60"
                  }
                `}
              >
                {activeFilter === filter && (
                  <motion.div
                    layoutId="nftFilter"
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: "linear-gradient(135deg, rgba(168,85,247,0.12), rgba(59,130,246,0.06))",
                      border: "1px solid rgba(168,85,247,0.2)",
                      boxShadow: "0 0 15px rgba(168,85,247,0.08)",
                    }}
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* NFT Grid */}
        {filteredNFTs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredNFTs.map((nft, i) => (
              <NFTCard key={nft.id} nft={nft} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-base font-semibold text-white/50 mb-2">No NFTs Found</h3>
            <p className="text-[12px] text-white/25 mb-6">Start minting NFTs in the NFT Studio</p>
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white"
              style={{
                background: "linear-gradient(135deg, #a855f7, #6366f1)",
                boxShadow: "0 0 20px rgba(168,85,247,0.25), inset 0 1px 0 rgba(255,255,255,0.15)",
              }}
            >
              Go to NFT Studio
            </motion.button>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  );
}
