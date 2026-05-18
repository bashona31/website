"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import GlowButton from "../ui/GlowButton";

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

  const addProperty = () => {
    setProperties([...properties, { trait: "", value: "" }]);
  };

  const removeProperty = (index: number) => {
    setProperties(properties.filter((_, i) => i !== index));
  };

  const updateProperty = (index: number, field: "trait" | "value", val: string) => {
    const updated = [...properties];
    updated[index][field] = val;
    setProperties(updated);
  };

  const handleSubmit = () => {
    onMint({
      name,
      description,
      collection,
      properties: properties.filter((p) => p.trait && p.value),
      supply,
      chain,
    });
  };

  const isValid = name && description && hasImage;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="space-y-5"
    >
      {/* NFT Name */}
      <div>
        <label className="block text-xs text-white/40 font-medium uppercase tracking-wider mb-2">
          NFT Name *
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Cosmic Voyager #001"
          className="w-full bg-white/[0.03] border border-white/[0.06] rounded-2xl px-4 py-3.5 text-sm text-white placeholder-white/20 outline-none focus:border-neon-purple/30 focus:shadow-[0_0_20px_rgba(168,85,247,0.08)] transition-all duration-300"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs text-white/40 font-medium uppercase tracking-wider mb-2">
          Description *
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your NFT artwork..."
          rows={3}
          className="w-full bg-white/[0.03] border border-white/[0.06] rounded-2xl px-4 py-3.5 text-sm text-white placeholder-white/20 outline-none focus:border-neon-purple/30 focus:shadow-[0_0_20px_rgba(168,85,247,0.08)] transition-all duration-300 resize-none"
        />
      </div>

      {/* Collection */}
      <div>
        <label className="block text-xs text-white/40 font-medium uppercase tracking-wider mb-2">
          Collection
        </label>
        <input
          type="text"
          value={collection}
          onChange={(e) => setCollection(e.target.value)}
          placeholder="e.g. Arc Genesis Collection"
          className="w-full bg-white/[0.03] border border-white/[0.06] rounded-2xl px-4 py-3.5 text-sm text-white placeholder-white/20 outline-none focus:border-neon-purple/30 focus:shadow-[0_0_20px_rgba(168,85,247,0.08)] transition-all duration-300"
        />
      </div>

      {/* Chain & Supply row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-white/40 font-medium uppercase tracking-wider mb-2">
            Chain
          </label>
          <select
            value={chain}
            onChange={(e) => setChain(e.target.value)}
            className="w-full bg-white/[0.03] border border-white/[0.06] rounded-2xl px-4 py-3.5 text-sm text-white outline-none focus:border-neon-purple/30 transition-all duration-300 appearance-none cursor-pointer"
          >
            <option value="arc-testnet" className="bg-dark-400">Arc Testnet</option>
            <option value="sepolia" className="bg-dark-400">Sepolia</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-white/40 font-medium uppercase tracking-wider mb-2">
            Supply
          </label>
          <input
            type="number"
            value={supply}
            onChange={(e) => setSupply(parseInt(e.target.value) || 1)}
            min={1}
            max={10000}
            className="w-full bg-white/[0.03] border border-white/[0.06] rounded-2xl px-4 py-3.5 text-sm text-white outline-none focus:border-neon-purple/30 transition-all duration-300"
          />
        </div>
      </div>

      {/* Properties */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs text-white/40 font-medium uppercase tracking-wider">
            Properties
          </label>
          <button
            onClick={addProperty}
            className="text-xs text-neon-purple hover:text-neon-purple/80 font-medium transition-colors"
          >
            + Add Property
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
                className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-xl px-3 py-2.5 text-xs text-white placeholder-white/20 outline-none focus:border-neon-purple/30 transition-all"
              />
              <input
                type="text"
                value={prop.value}
                onChange={(e) => updateProperty(i, "value", e.target.value)}
                placeholder="Value"
                className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-xl px-3 py-2.5 text-xs text-white placeholder-white/20 outline-none focus:border-neon-purple/30 transition-all"
              />
              {properties.length > 1 && (
                <button
                  onClick={() => removeProperty(i)}
                  className="p-2 rounded-lg text-white/20 hover:text-red-400 hover:bg-red-500/10 transition-all"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* IPFS Status */}
      <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-xs text-white/40">Metadata will be stored on IPFS</span>
        </div>
      </div>

      {/* Mint button */}
      <GlowButton
        variant="primary"
        size="lg"
        className="w-full"
        onClick={handleSubmit}
        loading={isMinting}
        disabled={!isValid}
      >
        {!hasImage ? "Upload Image First" : !name ? "Enter NFT Name" : "Mint NFT"}
      </GlowButton>

      {/* Estimated cost */}
      <div className="flex items-center justify-center gap-2 text-xs text-white/30">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>Estimated gas: ~0.002 ETH</span>
      </div>
    </motion.div>
  );
}
