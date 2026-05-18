"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { name: "Bridge", href: "/bridge", icon: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )},
  { name: "NFT Studio", href: "/nft-studio", icon: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round"/>
      <circle cx="8.5" cy="8.5" r="1.5"/>
      <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )},
  { name: "My NFTs", href: "/my-nfts", icon: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )},
  { name: "Transactions", href: "/transactions", icon: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )},
  { name: "Docs", href: "#", external: true, icon: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="14,2 14,8 20,8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )},
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 100], [0.6, 0.95]);
  const navBlur = useTransform(scrollY, [0, 100], [12, 24]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className={`
              mt-4 flex items-center justify-between rounded-2xl px-5 lg:px-6 py-3
              transition-all duration-700
              ${isScrolled
                ? "border-white/[0.08] bg-[#0a0a1a]/90 shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
                : "border-white/[0.04] bg-[#0a0a1a]/60"
              }
            `}
            style={{
              border: "1px solid",
              borderColor: isScrolled ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
              backdropFilter: `blur(${isScrolled ? 24 : 12}px) saturate(1.5)`,
              WebkitBackdropFilter: `blur(${isScrolled ? 24 : 12}px) saturate(1.5)`,
            }}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <motion.div
                  className="w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    background: "linear-gradient(135deg, #a855f7 0%, #6366f1 50%, #3b82f6 100%)",
                    boxShadow: "0 0 20px rgba(168, 85, 247, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)",
                  }}
                >
                  {/* Logo shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
                  />
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white relative z-10">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.div>
                {/* Logo glow on hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60" />
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold tracking-tight text-white">
                  Arc<span className="neon-text">.</span>
                </span>
                <span className="block text-[9px] text-white/30 font-medium tracking-widest uppercase -mt-0.5">
                  TESTNET
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-0.5 p-1 rounded-xl bg-white/[0.02]">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`
                      relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-300
                      ${isActive
                        ? "text-white"
                        : "text-white/40 hover:text-white/75"
                      }
                    `}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 rounded-xl"
                        style={{
                          background: "linear-gradient(135deg, rgba(168, 85, 247, 0.12), rgba(59, 130, 246, 0.06))",
                          border: "1px solid rgba(168, 85, 247, 0.2)",
                          boxShadow: "0 0 15px rgba(168, 85, 247, 0.08), inset 0 1px 0 rgba(255,255,255,0.04)",
                        }}
                        transition={{ type: "spring", bounce: 0.15, duration: 0.6 }}
                      />
                    )}
                    <span className={`relative z-10 ${isActive ? "text-neon-purple" : ""}`}>{link.icon}</span>
                    <span className="relative z-10">{link.name}</span>
                    {link.external && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="relative z-10 opacity-40">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" strokeLinecap="round" strokeLinejoin="round"/>
                        <polyline points="15,3 21,3 21,9" strokeLinecap="round" strokeLinejoin="round"/>
                        <line x1="10" y1="14" x2="21" y2="3" strokeLinecap="round"/>
                      </svg>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right section */}
            <div className="flex items-center gap-3">
              {/* Network Status */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="hidden md:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05]"
              >
                <div className="relative">
                  <span className="status-dot-live" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/30 font-medium leading-none">Network</span>
                  <span className="text-[11px] text-white/70 font-semibold leading-tight">Arc Testnet</span>
                </div>
              </motion.div>

              {/* Connect Wallet Button */}
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="relative overflow-hidden flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white"
                style={{
                  background: "linear-gradient(135deg, #a855f7 0%, #6366f1 50%, #3b82f6 100%)",
                  boxShadow: "0 0 20px rgba(168, 85, 247, 0.25), 0 4px 12px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
                }}
              >
                {/* Button shimmer */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                  animate={{ x: ["-200%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 4 }}
                />
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="relative z-10">
                  <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="relative z-10">Connect</span>
              </motion.button>

              {/* Mobile menu button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="lg:hidden p-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/[0.08] transition-all duration-300"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {isMobileMenuOpen ? (
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                  ) : (
                    <>
                      <path d="M4 7h16M4 12h12M4 17h8" strokeLinecap="round" />
                    </>
                  )}
                </svg>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Navbar bottom glow line */}
        <div className="mx-auto max-w-5xl px-8">
          <motion.div
            className="h-px"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.15), rgba(59, 130, 246, 0.1), transparent)",
              opacity: isScrolled ? 1 : 0,
              transition: "opacity 0.5s",
            }}
          />
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            
            {/* Menu panel */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-24 left-4 right-4 z-50 rounded-2xl border border-white/[0.08] bg-[#0a0a1a]/95 backdrop-blur-2xl p-5 lg:hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent" />
              
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`
                          flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-300
                          ${isActive
                            ? "text-white bg-gradient-to-r from-neon-purple/10 to-transparent border border-neon-purple/20"
                            : "text-white/50 hover:text-white/80 hover:bg-white/[0.03]"
                          }
                        `}
                      >
                        <span className={isActive ? "text-neon-purple" : "text-white/30"}>{link.icon}</span>
                        <span>{link.name}</span>
                        {isActive && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-purple shadow-[0_0_6px_rgba(168,85,247,0.6)]" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile wallet connect */}
              <div className="mt-4 pt-4 border-t border-white/[0.06]">
                <button className="w-full glow-button px-5 py-3.5 text-sm flex items-center justify-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M18 12a2 2 0 0 0 0 4h4v-4h-4z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Connect Wallet
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
