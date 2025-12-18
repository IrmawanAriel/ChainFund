// scripts/generate-abi-and-addresses.ts
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// --- ESM replacement for __dirname & __filename ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- Sesuaikan root & path artifacts ---
const root = path.resolve(__dirname, "..");

// SATU HAL PENTING:
// Kalau kamu pakai Hardhat default, JSON ABI ada di:
//   artifacts/contracts/Campaign.sol/Campaign.json
// Jadi biasanya foldernya:
const artifactsDir = path.join(root, "artifacts/contracts");

// Kalau kamu memang sudah taruh JSON-nya langsung di "contracts", ganti jadi:
// const artifactsDir = path.join(root, "contracts");

const outDir = path.join(root, "src/app/lib/.generated");

fs.mkdirSync(path.join(outDir, "abis"), { recursive: true });

// Helper baca artifact JSON
function readArtifact(contractFile: string, contractName: string) {
  const filePath = path.join(artifactsDir, contractFile, `${contractName}.json`);
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw);
}

// copy ABI Campaign
const campaignJson = readArtifact("Campaign.sol", "Campaign");
fs.writeFileSync(
  path.join(outDir, "abis", "Campaign.json"),
  JSON.stringify(campaignJson.abi, null, 2)
);

// copy ABI CampaignFactory
const factoryJson = readArtifact("CampaignFactory.sol", "CampaignFactory");
fs.writeFileSync(
  path.join(outDir, "abis", "CampaignFactory.json"),
  JSON.stringify(factoryJson.abi, null, 2)
);

// addresses.json—sementara hardcode, nanti kamu isi dari hasil deploy
const addresses = {
  chainId: 31337,
  CampaignFactory: "0xFactoryAddressHere", // ganti dengan address hasil deploy
};

fs.writeFileSync(
  path.join(outDir, "addresses.json"),
  JSON.stringify(addresses, null, 2)
);

// console.log("✅ ABI & addresses generated to src/app/lib/.generated");
