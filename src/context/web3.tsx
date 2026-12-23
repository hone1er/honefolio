"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createWeb3Modal } from "@web3modal/wagmi/react";
import { SessionProvider } from "next-auth/react";
import type { PropsWithChildren } from "react";
import { WagmiProvider, createConfig, http } from "wagmi";
import {
  arbitrum,
  base,
  baseSepolia,
  mainnet,
  polygon,
  polygonAmoy,
} from "wagmi/chains";
import { coinbaseWallet, injected, metaMask } from "wagmi/connectors";
import { site } from "~/content/site";

const queryClient = new QueryClient();

// Get a project ID at https://cloud.walletconnect.com
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;

const config = createConfig({
  chains: [baseSepolia, base, polygon, polygonAmoy, mainnet, arbitrum],
  connectors: [
    coinbaseWallet({
      appName: "Honefolio",
      chainId: baseSepolia.id,
      preference: "smartWalletOnly",
    }),
    injected(),
    metaMask({ dappMetadata: { name: "Honefolio", url: site.url } }),
  ],
  ssr: true,
  transports: {
    [polygon.id]: http(),
    [polygonAmoy.id]: http(),
    [baseSepolia.id]: http(),
    [base.id]: http(),
    [mainnet.id]: http(),
    [arbitrum.id]: http(),
  },
});

if (projectId) {
  createWeb3Modal({
    metadata: {
      name: "Honefolio",
      description: "Joe Villavicencio's portfolio",
      url: site.url, // origin must match your domain & subdomain
      icons: [`${site.url}/icon.svg`],
    },
    projectId,
    wagmiConfig: config,
    enableAnalytics: false,
    enableOnramp: true,
    themeMode: "light",
    themeVariables: {
      "--w3m-accent": "#15181a",
      "--w3m-border-radius-master": "1px",
    },
  });
}

/** Wallet and session state for the web3 demo. Only that page loads it. */
export function Web3Provider({ children }: PropsWithChildren) {
  if (!projectId) {
    return (
      <p className="my-16 max-w-[56ch] border-t pt-6 [overflow-wrap:anywhere]">
        The wallet part isn&apos;t switched on here. To run it, set
        NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID.
      </p>
    );
  }
  return (
    <SessionProvider>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </WagmiProvider>
    </SessionProvider>
  );
}
