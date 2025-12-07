// src/app/lib/contracts.ts
import CampaignAbi from "./.generated/abis/Campaign.json";
import CampaignFactoryAbi from "./.generated/abis/CampaignFactory.json";
import addressesJson from "./.generated/addresses.json";
import type { Abi } from "viem";

// bentuk addresses.json yang kita generate di script TS
type AddressesFile = {
  chainId: number;
  CampaignFactory: `0x${string}`;
};

export const ADDRESSES = addressesJson as AddressesFile;

export const ABI = {
  Campaign: CampaignAbi as Abi,
  CampaignFactory: CampaignFactoryAbi as Abi,
} as const;

// helper untuk ambil address factory sesuai chain
export function getCampaignFactoryAddress(chainId: number): `0x${string}` {
  // nanti kalau kamu mau support multi-chain, bisa per chainId
  if (chainId !== ADDRESSES.chainId) {
    console.warn(
      `ChainId mismatch: frontend=${chainId}, addresses.json=${ADDRESSES.chainId}`
    );
  }
  return ADDRESSES.CampaignFactory;
}
