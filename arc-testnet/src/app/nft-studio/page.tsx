"use client";

import { motion } from "framer-motion";
import { useState, useCallback } from "react";
import { NFTUploader, MintForm, MintSuccess } from "@/components/nft";
import PageWrapper from "@/components/layout/PageWrapper";
import { MintData } from "@/components/nft/MintForm";

export default function NFTStudioPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isMinting, setIsMinting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [mintedName, setMintedName] = useState("");

  const handleFileSelect = useCallback((file: File | null) => {
    setSelectedFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  }, []);

  const handleMint = useCallback((data: MintData) => {
    setIsMinting(true);
    setMintedName(data.name);
    setTimeout(() => {
      setIsMinting(false);
      setShowSuccess(true);
    }, 4000);
  }, []);

  return (
    <PageWrapper>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
            CREATE & MINT
          </motion.p>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight">
            NFT <span className="neon-text">Studio</span>
          </h1>
          <p className="text-white/30 max-w-md mx-auto text-sm">
            Create and mint unique NFTs on Arc Testnet. Upload your artwork, add metadata, and bring it on-chain.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
          {/* Left: Upload & Preview */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="p-6 rounded-2xl"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)",
                border: "1px solid rgba(255,255,255,0.05)",
                boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
              }}
            >
              <h3 className="text-xs font-semibold text-white/60 mb-5 flex items-center gap-2 uppercase tracking-wider">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Artwork
              </h3>
              <NFTUploader onFileSelect={handleFileSelect} preview={preview} />
            </motion.div>

            {/* Live preview card */}
            {preview && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
                }}
              >
                <h3 className="text-xs font-semibold text-white/60 mb-4 uppercase tracking-wider">Preview Card</h3>
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.01)" }}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] text-neon-purple font-semibold">Arc Genesis</span>
                      <span
                        className="px-2 py-0.5 text-[9px] rounded-md font-medium"
                        style={{ background: "rgba(168,85,247,0.08)", border: "1px solid rgba(168,85,247,0.15)", color: "#a855f7" }}
                      >
                        Arc Testnet
                      </span>
                    </div>
                    <h4 className="font-semibold text-white text-sm">Your NFT Name</h4>
                    <p className="text-[10px] text-white/20 mt-1">Minted just now</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right: Mint Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)",
              border: "1px solid rgba(255,255,255,0.05)",
              boxShadow: "0 12px 40px rgba(0,0,0,0.3)",
            }}
          >
            <h3 className="text-xs font-semibold text-white/60 mb-6 flex items-center gap-2 uppercase tracking-wider">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              NFT Details
            </h3>
            <MintForm onMint={handleMint} isMinting={isMinting} hasImage={!!preview} />
          </motion.div>
        </div>

        {/* Tips section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 max-w-5xl mx-auto"
        >
          <h3 className="text-sm font-semibold text-white/50 mb-6 text-center uppercase tracking-wider">Pro Tips</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: "High Quality Images", desc: "Use at least 1000x1000px resolution for best marketplace display.", icon: "🖼️" },
              { title: "Rich Metadata", desc: "Detailed descriptions and properties increase discoverability.", icon: "📝" },
              { title: "Test First", desc: "Always verify your mint on testnet before mainnet deployment.", icon: "🧪" },
            ].map((tip, i) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "rgba(255,255,255,0.015)",
                  border: "1px solid rgba(255,255,255,0.04)",
                }}
              >
                <span className="text-2xl mb-3 block">{tip.icon}</span>
                <h4 className="text-[13px] font-semibold text-white mb-1.5">{tip.title}</h4>
                <p className="text-[11px] text-white/25 leading-relaxed">{tip.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Success Modal */}
      <MintSuccess
        isVisible={showSuccess}
        nftName={mintedName}
        txHash="0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890"
        onClose={() => setShowSuccess(false)}
      />
    </PageWrapper>
  );
}
