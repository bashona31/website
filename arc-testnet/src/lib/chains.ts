import { defineChain } from "viem";

export const arcTestnet = defineChain({
  id: 1_234_567,
  name: "Arc Testnet",
  nativeCurrency: {
    name: "ARC",
    symbol: "ARC",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.arc-testnet.io"],
    },
  },
  blockExplorers: {
    default: {
      name: "Arc Explorer",
      url: "https://explorer.arc-testnet.io",
    },
  },
  testnet: true,
});

export const sepoliaChain = defineChain({
  id: 11155111,
  name: "Sepolia",
  nativeCurrency: {
    name: "Sepolia ETH",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.sepolia.org"],
    },
  },
  blockExplorers: {
    default: {
      name: "Etherscan",
      url: "https://sepolia.etherscan.io",
    },
  },
  testnet: true,
});

export const supportedChains = [arcTestnet, sepoliaChain] as const;

export const chainLogos: Record<number, string> = {
  1234567: "/chains/arc.svg",
  11155111: "/chains/sepolia.svg",
};

export const chainColors: Record<number, string> = {
  1234567: "#a855f7",
  11155111: "#627EEA",
};
