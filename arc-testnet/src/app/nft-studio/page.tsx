"use client";

import { motion } from "framer-motion";
import { useState, useCallback } from "react";
import { NFTUploader, MintForm, MintSuccess } from "@/components/nft";
import { GlassCard } from "@/components/ui";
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
    // Simulate minting process
    setTimeout(() => {
      setIsMinting(false);
      setShowSuccess(true);
    }, 3000);
  }, []);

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
            NFT <span className="neon-text">Studio</span>
          </h1>
          <p className="text-white/40 max-w-md mx-auto">
            Create and mint your unique NFTs on Arc Testnet. Upload your artwork, add metadata, and mint.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
          {/* Left: Upload & Preview */}
          <div className="space-y-6">
            <GlassCard hover={false} padding="p-6">
              <h3 className="text-sm font-semibold text-white/70 mb-4 flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-neon-purple">
                  <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Artwork
              </h3>
              <NFTUploader onFileSelect={handleFileSelect} preview={preview} />
            </GlassCard>

            {/* Preview card */}
            {preview && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <GlassCard hover={false} padding="p-6">
                  <h3 className="text-sm font-semibold text-white/70 mb-4">NFT Preview Card</h3>
                  <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-neon-purple font-medium">Arc Genesis</span>
                        <span className="px-2 py-0.5 text-[10px] rounded-md bg-neon-purple/10 text-neon-purple border border-neon-purple/20">
                          Arc Testnet
                        </span>
                      </div>
                      <h4 className="font-semibold text-white text-sm">Your NFT Name</h4>
                      <p className="text-xs text-white/30 mt-1">Minted just now</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </div>

          {/* Right: Mint Form */}
          <GlassCard hover={false} padding="p-6">
            <h3 className="text-sm font-semibold text-white/70 mb-6 flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-neon-purple">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              NFT Details
            </h3>
            <MintForm
              onMint={handleMint}
              isMinting={isMinting}
              hasImage={!!preview}
            />
          </GlassCard>
        </div>

        {/* Minting tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 max-w-5xl mx-auto"
        >
          <h3 className="text-lg font-semibold text-white mb-6 text-center">Minting Tips</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                title: "High Quality Images",
                desc: "Use high-resolution images (at least 1000x1000px) for best results on marketplaces.",
                icon: "🖼️",
              },
              {
                title: "Descriptive Metadata",
                desc: "Add detailed descriptions and properties to make your NFT discoverable.",
                icon: "📝",
              },
              {
                title: "Testnet First",
                desc: "Always test minting on Arc Testnet before deploying to mainnet.",
                icon: "🧪",
              },
            ].map((tip, i) => (
              <GlassCard
                key={tip.title}
                hover
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                padding="p-5"
              >
                <span className="text-2xl mb-3 block">{tip.icon}</span>
                <h4 className="text-sm font-semibold text-white mb-1">{tip.title}</h4>
                <p className="text-xs text-white/40 leading-relaxed">{tip.desc}</p>
              </GlassCard>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Mint Success Modal */}
      <MintSuccess
        isVisible={showSuccess}
        nftName={mintedName}
        txHash="0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890"
        onClose={() => setShowSuccess(false)}
      />
    </PageWrapper>
  );
}
