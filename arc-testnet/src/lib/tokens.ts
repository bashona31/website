export interface Token {
  symbol: string;
  name: string;
  decimals: number;
  address: string;
  icon: string;
  chainId: number;
}

export const tokens: Token[] = [
  {
    symbol: "ETH",
    name: "Ethereum",
    decimals: 18,
    address: "0x0000000000000000000000000000000000000000",
    icon: "/tokens/eth.svg",
    chainId: 11155111,
  },
  {
    symbol: "ARC",
    name: "Arc Token",
    decimals: 18,
    address: "0x0000000000000000000000000000000000000000",
    icon: "/tokens/arc.svg",
    chainId: 1234567,
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    decimals: 6,
    address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    icon: "/tokens/usdc.svg",
    chainId: 11155111,
  },
  {
    symbol: "USDT",
    name: "Tether",
    decimals: 6,
    address: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
    icon: "/tokens/usdt.svg",
    chainId: 11155111,
  },
  {
    symbol: "WETH",
    name: "Wrapped ETH",
    decimals: 18,
    address: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
    icon: "/tokens/weth.svg",
    chainId: 11155111,
  },
];

export function getTokensByChain(chainId: number): Token[] {
  return tokens.filter((t) => t.chainId === chainId || t.address === "0x0000000000000000000000000000000000000000");
}
