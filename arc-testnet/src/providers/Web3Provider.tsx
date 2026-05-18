"use client";

import { ReactNode } from "react";

// Note: In production, this would wrap RainbowKit + wagmi providers
// For the UI showcase, we provide a simple context wrapper

interface Web3ProviderProps {
  children: ReactNode;
}

export default function Web3Provider({ children }: Web3ProviderProps) {
  return <>{children}</>;
}

// Mock wallet hook for UI demonstration
export function useWallet() {
  return {
    isConnected: false,
    address: null as string | null,
    chainId: 1234567,
    balance: "0.0",
    connect: () => {},
    disconnect: () => {},
    switchNetwork: (chainId: number) => {},
  };
}
