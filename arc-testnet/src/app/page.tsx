"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { GlassCard, GlowButton, StatCard } from "@/components/ui";
import { SectionWrapper } from "@/components/layout/PageWrapper";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import ChainsSection from "@/components/home/ChainsSection";
import CTASection from "@/components/home/CTASection";
import TrustSection from "@/components/home/TrustSection";

export default function HomePage() {
  return (
    <div className="relative">
      <HeroSection />
      <TrustSection />

      {/* Stats Section */}
      <SectionWrapper className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard
              label="Total Bridged Volume"
              value="$2.4M"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              trend="+23.5% this week"
              trendUp
              delay={0}
            />
            <StatCard
              label="Total NFTs Minted"
              value="3847"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              trend="+156 today"
              trendUp
              delay={0.1}
            />
            <StatCard
              label="Active Users"
              value="12847"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              trend="+842 this week"
              trendUp
              delay={0.2}
            />
            <StatCard
              label="Total Transactions"
              value="48291"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              }
              trend="+1.2K today"
              trendUp
              delay={0.3}
            />
          </div>
        </div>
      </SectionWrapper>

      <FeaturesSection />
      <ChainsSection />
      <CTASection />
    </div>
  );
}
