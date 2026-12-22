import {
  arbitrum,
  base,
  baseSepolia,
  mainnet,
  polygon,
  polygonAmoy,
} from "viem/chains";

const scanners: Record<number, string> = {
  [mainnet.id]: "https://etherscan.org",
  [baseSepolia.id]: "https://sepolia.basescan.org",
  [base.id]: "https://basescan.org",
  [arbitrum.id]: "https://arbiscan.io",
  [polygon.id]: "https://polygonscan.com",
  [polygonAmoy.id]: "https://amoy.polygonscan.com",
};

export const transactionUrl = (chainId: number, hash: string) =>
  `${scanners[chainId] ?? scanners[mainnet.id]}/tx/${hash}`;
