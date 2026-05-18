"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { GlassCard, GlowButton } from "@/components/ui";
import PageWrapper from "@/components/layout/PageWrapper";

interface NFT {
  id: number;
  name: string;
  image: string;
  collection: string;
  chain: string;
  chainColor: string;
  mintDate: string;
  tokenId: string;
}

const mockNFTs: NFT[] = [
  {
    id: 1,
    name: "Cosmic Voyager #001",
    image: "https://via.placeholder.com/400/1a1a2e/a855f7?text=NFT+1",
    collection: "Arc Genesis",
    chain: "Arc Testnet",
    chainColor: "#a855f7",
    mintDate: "2024-03-15",
    tokenId: "0x1a...3f4d",
  },
  {
    id: 2,
    name: "Digital Horizon #042",
    image: "https://via.placeholder.com/400/1a1a2e/3b82f6?text=NFT+2",
    collection: "Arc Genesis",
    chain: "Arc Testnet",
    chainColor: "#a855f7",
    mintDate: "2024-03-14",
    tokenId: "0x2b...5e6f",
  },
  {
    id: 3,
    name: "Neon Pulse #007",
    image: "https://via.placeholder.com/400/1a1a2e/06b6d4?text=NFT+3",
    collection: "Cyber Collection",
    chain: "Sepolia",
    chainColor: "#627EEA",
    mintDate: "2024-03-13",
    tokenId: "0x3c...7g8h",
  },
  {
    id: 4,
    name: "Arc Fragment #128",
    image: "https://via.placeholder.com/400/1a1a2e/ec4899?text=NFT+4",
    collection: "Arc Fragments",
    chain: "Arc Testnet",
    chainColor: "#a855f7",
    mintDate: "2024-03-12",
    tokenId: "0x4d...9i0j",
  },
  {
    id: 5,
    name: "Stellar Dream #003",
    image: "https://via.placeholder.com/400/1a1a2e/10b981?text=NFT+5",
    collection: "Stellar Series",
    chain: "Sepolia",
    chainColor: "#627EEA",
    mintDate: "2024-03-11",
    tokenId: "0x5e...1k2l",
  },
  {
    id: 6,
    name: "Void Walker #055",
    image: "https://via.placeholder.com/400/1a1a2e/f59e0b?text=NFT+6",
    collection: "Cyber Collection",
    chain: "Arc Testnet",
    chainColor: "#a855f7",
    mintDate: "2024-03-10",
    tokenId: "0x6f...3m4n",
  },
];

const filters = ["All", "Arc Testnet", "Sepolia"];

function NFTCard({ nft, index }: { nft: NFT; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
    >
      <div className="relative rounded-3xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04] hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(168,85,247,0.1)]">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          {/* Placeholder gradient instead of actual image */}
          <div className={`w-full h-full bg-gradient-to-br from-dark-100 to-dark-400 flex items-center justify-center`}>
            <div className="text-center">
              <div
                className="w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center"
                style={{ backgroundColor: `${nft.chainColor}20` }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={nft.chainColor} strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-xs text-white/20">{nft.name}</span>
            </div>
          </div>

          {/* Chain badge */}
          <div className="absolute top-3 left-3">
            <span
              className="px-2.5 py-1 text-[10px] rounded-lg font-medium backdrop-blur-md border"
              style={{
                backgroundColor: `${nft.chainColor}15`,
                borderColor: `${nft.chainColor}30`,
                color: nft.chainColor,
              }}
            >
              {nft.chain}
            </span>
          </div>

          {/* Hover overlay */}
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-gradient-to-t from-dark-500/90 via-dark-500/40 to-transparent flex items-end p-4"
          >
            <div className="w-full flex gap-2">
              <GlowButton variant="primary" size="sm" className="flex-1 text-xs">
                View
              </GlowButton>
              <GlowButton variant="secondary" size="sm" className="text-xs">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="15,3 21,3 21,9" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="10" y1="14" x2="21" y2="3" strokeLinecap="round"/>
                </svg>
              </GlowButton>
            </div>
          </motion.div>
        </div>

        {/* Card content */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-neon-purple font-medium">{nft.collection}</span>
            <span className="text-[10px] text-white/20">{nft.tokenId}</span>
          </div>
          <h4 className="font-semibold text-white text-sm mb-2">{nft.name}</h4>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-white/30">Minted {nft.mintDate}</span>
            <div className="flex items-center gap-1">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: nft.chainColor }}
              />
              <span className="text-[10px] text-white/40">{nft.chain}</span>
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
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            My <span className="neon-text">NFTs</span>
          </h1>
          <p className="text-white/40 max-w-md mx-auto">
            Your NFT collection across Arc Testnet and Sepolia networks.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-6 mb-8 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04]"
        >
          <div className="text-center">
            <p className="text-xl font-bold text-white">{mockNFTs.length}</p>
            <p className="text-[10px] text-white/40">Total NFTs</p>
          </div>
          <div className="w-px h-8 bg-white/[0.06]" />
          <div className="text-center">
            <p className="text-xl font-bold text-white">3</p>
            <p className="text-[10px] text-white/40">Collections</p>
          </div>
          <div className="w-px h-8 bg-white/[0.06]" />
          <div className="text-center">
            <p className="text-xl font-bold text-white">2</p>
            <p className="text-[10px] text-white/40">Networks</p>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`
                px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300
                ${activeFilter === filter
                  ? "bg-neon-purple/10 border border-neon-purple/30 text-neon-purple shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                  : "bg-white/[0.02] border border-white/[0.06] text-white/40 hover:text-white/70 hover:bg-white/[0.04]"
                }
              `}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* NFT Grid */}
        {filteredNFTs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNFTs.map((nft, i) => (
              <NFTCard key={nft.id} nft={nft} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 rounded-3xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-4">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-white/60 mb-2">No NFTs Found</h3>
            <p className="text-sm text-white/30 mb-6">Start minting NFTs in the NFT Studio</p>
            <GlowButton variant="primary" size="md">
              Go to NFT Studio
            </GlowButton>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  );
}
