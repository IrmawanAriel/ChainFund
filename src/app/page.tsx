"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useBalance } from "wagmi";
import { formatEther } from "viem";

export default function Home() {
  const { address, chainId, isConnected } = useAccount();
  const { data: bal } = useBalance({ address, query: { enabled: !!address } });

  return (
    <main className="min-h-screen p-6 grid place-items-center">
      <div className="max-w-xl w-full space-y-6">
        <h1 className="text-2xl font-semibold">Next.js 15 + Wagmi + RainbowKitt</h1>
        <ConnectButton />

        {isConnected && (
          <div className="rounded-xl border p-4">
            <div>Address: <span className="font-mono">{address}</span></div>
            <div>Chain ID: {chainId}</div>
            <div>
              Balance: {bal ? `${formatEther(bal.value)} ${bal.symbol}` : "—"}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
