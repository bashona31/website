"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface MintFormProps {
  onMint: (data: MintData) => void;
  isMinting: boolean;
  hasImage: boolean;
}

export interface MintData {
  name: string;
  description: string;
  collection: string;
  properties: { trait: string; value: string }[];
  supply: number;
  chain: string;
}

export default function MintForm({ onMint, isMinting, hasImage }: MintFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [collection, setCollection] = useState("");
  const [supply, setSupply] = useState(1);
  const [chain, setChain] = useState("arc-testnet");
  const [properties, setProperties] = useState([{ trait: "", value: "" }]);

  const addProperty = () => setProperties([...properties, { trait: "", value: "" }]);

  const removeProperty = (index: number) => setProperties(properties.filter((_, i) => i !== index));

  const updateProperty = (index: number, field: "trait" | "value", val: string) => {
    const updated = [...properties];
    updated[index][field] = val;
    setProperties(updated);
  };

  const handleSubmit = () => {
    onMint({ name, description, collection, properties: properties.filter((p) => p.trait && p.value), supply, chain });
  };

  const isValid = name && description && hasImage;

  // Minting progress steps
  const mintSteps = ["Upload to IPFS", "Create Metadata", "Sign Transaction", "Mint NFT"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="space-y-5"
    >
      {/* NFT Name */}
      <div>
        <label className="block text-[10px] text-white/30 font-semibold uppercase tracking-[0.15em] mb-2">
          NFT Name *
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Cosmic Voyager #001"
          className="premium-input"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-[10px] text-white/30 font-semibold uppercase tracking-[0.15em] mb-2">
          Description *
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your NFT artwork..."
          rows={3}
          className="premium-input resize-none"
        />
      </div>

      {/* Collection */}
      <div>
        <label className="block text-[10px] text-white/30 font-semibold uppercase tracking-[0.15em] mb-2">
          Collection
        </label>
        <input
          type="text"
          value={collection}
          onChange={(e) => setCollection(e.target.value)}
          placeholder="e.g. Arc Genesis Collection"
          className="premium-input"
        />
      </div>

      {/* Chain & Supply */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] text-white/30 font-semibold uppercase tracking-[0.15em] mb-2">Chain</label>
          <select
            value={chain}
            onChange={(e) => setChain(e.target.value)}
            className="premium-input appearance-none cursor-pointer"
          >
            <option value="arc-testnet" className="bg-[#0a0a1a]">Arc Testnet</option>
            <option value="sepolia" className="bg-[#0a0a1a]">Sepolia</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] text-white/30 font-semibold uppercase tracking-[0.15em] mb-2">Supply</label>
          <input
            type="number"
            value={supply}
            onChange={(e) => setSupply(parseInt(e.target.value) || 1)}
            min={1}
            max={10000}
            className="premium-input"
          />
        </div>
      </div>

      {/* Properties */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-[10px] text-white/30 font-semibold uppercase tracking-[0.15em]">Properties</label>
          <button
            onClick={addProperty}
            className="text-[10px] text-neon-purple font-semibold hover:text-neon-purple/80 transition-colors flex items-center gap-1"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" strokeLinecap="round"/>
            </svg>
            Add
          </button>
        </div>
        <div className="space-y-2">
          {properties.map((prop, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="text"
                value={prop.trait}
                onChange={(e) => updateProperty(i, "trait", e.target.value)}
                placeholder="Trait"
                className="premium-input text-xs py-2.5 px-3.5 rounded-xl flex-1"
              />
              <input
                type="text"
                value={prop.value}
                onChange={(e) => updateProperty(i, "value", e.target.value)}
                placeholder="Value"
                className="premium-input text-xs py-2.5 px-3.5 rounded-xl flex-1"
              />
              {properties.length > 1 && (
                <motion.button
                  onClick={() => removeProperty(i)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg text-white/15 hover:text-red-400 hover:bg-red-500/8 transition-all"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
                  </svg>
                </motion.button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* IPFS / Storage info */}
      <div
        className="p-3.5 rounded-xl flex items-center gap-3"
        style={{
          background: "rgba(255,255,255,0.015)",
          border: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.15)" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <p className="text-[11px] text-white/50 font-medium">Decentralized Storage</p>
          <p className="text-[9px] text-white/20">Metadata & image stored on IPFS via Pinata</p>
        </div>
      </div>

      {/* Minting progress (visible when minting) */}
      {isMinting && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="p-4 rounded-xl"
          style={{ background: "rgba(168,85,247,0.03)", border: "1px solid rgba(168,85,247,0.1)" }}
        >
          <div className="space-y-2.5">
            {mintSteps.map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.8 }}
                className="flex items-center gap-2.5"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.8 + 0.5 }}
                  className="w-5 h-5 rounded-full bg-neon-purple/15 border border-neon-purple/30 flex items-center justify-center"
                >
                  <motion.svg
                    width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: i * 0.8 + 0.6, duration: 0.3 }}
                  >
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                  </motion.svg>
                </motion.div>
                <span className="text-[11px] text-white/50 font-medium">{step}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Mint button */}
      <motion.button
        onClick={handleSubmit}
        disabled={!isValid || isMinting}
        whileHover={isValid ? { scale: 1.02, y: -2 } : {}}
        whileTap={isValid ? { scale: 0.98 } : {}}
        className={`
          w-full relative overflow-hidden flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-500
          ${isValid && !isMinting ? "text-white cursor-pointer" : "text-white/30 cursor-not-allowed"}
        `}
        style={{
          background: isValid && !isMinting
            ? "linear-gradient(135deg, #a855f7 0%, #6366f1 50%, #3b82f6 100%)"
            : "rgba(255,255,255,0.03)",
          border: isValid && !isMinting
            ? "1px solid rgba(168,85,247,0.3)"
            : "1px solid rgba(255,255,255,0.06)",
          boxShadow: isValid && !isMinting
            ? "0 0 30px rgba(168,85,247,0.25), 0 8px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15)"
            : "none",
        }}
      >
        {isValid && !isMinting && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
            animate={{ x: ["-200%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
          />
        )}
        {isMinting ? (
          <div className="flex items-center gap-2.5 relative z-10">
            <motion.svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
              <path d="M21 12a9 9 0 11-6.219-8.56" strokeLinecap="round"/>
            </motion.svg>
            <span>Minting...</span>
          </div>
        ) : (
          <span className="relative z-10">
            {!hasImage ? "Upload Image First" : !name ? "Enter NFT Name" : !description ? "Add Description" : "Mint NFT"}
          </span>
        )}
      </motion.button>

      {/* Cost estimate */}
      <div className="flex items-center justify-center gap-2">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="text-[10px] text-white/20 font-medium">Estimated gas: ~0.002 ETH</span>
      </div>
    </motion.div>
  );
}
