// src/lib/wagmi.ts
"use client";

import { http, createConfig } from "wagmi";
import { sepolia, localhost } from "wagmi/chains";
import { getDefaultConfig } from "@rainbow-me/rainbowkit";

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!;
const envChainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID || 11155111);

const chains = envChainId === localhost.id ? [localhost] as const : [sepolia] as const;

export const config = getDefaultConfig({
  appName: "Next Wagmi Rainbow",
  projectId,
  chains,
  transports: {
    [sepolia.id]: http("https://ethereum-sepolia-rpc.publicnode.com"),   // otomatis pakai public RPC; ganti dengan Alchemy/Infura bila perlu
    [localhost.id]: http("http://127.0.0.1:8545"),
  },
  ssr: false, // Disable SSR for WalletConnect
});

// Opsional: akses createConfig di luar RainbowKit
export const wagmiConfig = createConfig({
  chains,
  transports: {
    [sepolia.id]: http("https://ethereum-sepolia-rpc.publicnode.com"),
    [localhost.id]: http("http://127.0.0.1:8545"),
  },
  ssr: false, // Disable SSR for WalletConnect
});
