import { createPublicClient, http, getContract } from "viem";
import { sepolia, localhost } from "viem/chains";

const envChainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID || 11155111);
const chain = envChainId === localhost.id ? localhost : sepolia;

export const publicClient = createPublicClient({
  chain,
  transport: chain.id === localhost.id ? http("http://127.0.0.1:8545") : http(),
});

// contoh: baca name() dari ERC20
export function erc20Contract(address: `0x${string}`) {
  const abi = [
    { type: "function", name: "name", stateMutability: "view", inputs: [], outputs: [{ type: "string" }] },
  ] as const;

  return getContract({ address, abi, client: { public: publicClient } });
}
