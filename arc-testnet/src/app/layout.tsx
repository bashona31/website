import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { Navbar } from "@/components/layout";
import { Footer } from "@/components/layout";
import { ParticleBackground } from "@/components/ui";
import Web3Provider from "@/providers/Web3Provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Arc Testnet | Bridge the Future",
  description: "The next-generation cross-chain bridge connecting Arc Testnet with Sepolia. Bridge assets, mint NFTs, and explore the Arc ecosystem.",
  keywords: ["Arc", "Testnet", "Bridge", "NFT", "Web3", "DeFi", "Cross-chain"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans bg-dark-500 text-white`}>
        <Web3Provider>
          <ParticleBackground particleCount={25} showGrid showOrbs />
          <div className="relative z-10">
            <Navbar />
            {children}
            <Footer />
          </div>
        </Web3Provider>
      </body>
    </html>
  );
}
