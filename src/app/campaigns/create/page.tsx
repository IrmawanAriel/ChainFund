"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  useAccount,
  useWriteContract,
  useWaitForTransactionReceipt,
  useConfig,
  useWatchContractEvent,
} from "wagmi";
import { ABI, getCampaignFactoryAddress } from "../../lib/contracts";
import { parseEther, Address } from "viem";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function CreateCampaignPage() {
  const router = useRouter();
  const config = useConfig();
  const { isConnected } = useAccount();
  const factoryAddress = getCampaignFactoryAddress(config.chains[0].id);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    goal: "",
    duration: "",
  });

  const [newCampaignAddress, setNewCampaignAddress] = useState<Address | null>(
    null
  );

  const {
    writeContract,
    data: hash,
    isPending,
    error,
  } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  useWatchContractEvent({
    address: factoryAddress,
    abi: ABI.CampaignFactory,
    eventName: "CampaignCreated",
    onLogs(logs) {
      if (logs.length > 0 && hash) {
        const log = logs[0];
        const campaignAddress = (log as unknown as { args: { campaign: Address } }).args.campaign;
        setNewCampaignAddress(campaignAddress);
      }
    },
  });

  useEffect(() => {
    if (isSuccess && newCampaignAddress) {
      setTimeout(() => {
        router.push(`/campaigns/${newCampaignAddress}`);
      }, 2000);
    }
  }, [isSuccess, newCampaignAddress, router]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isConnected) {
      alert("Please connect your wallet first");
      return;
    }

    if (!formData.title.trim()) {
      alert("Please enter a campaign title");
      return;
    }

    if (!formData.description.trim()) {
      alert("Please enter a campaign description");
      return;
    }

    if (!formData.goal || parseFloat(formData.goal) <= 0) {
      alert("Please enter a valid goal amount");
      return;
    }

    if (!formData.duration || parseInt(formData.duration) <= 0) {
      alert("Please enter a valid duration in days");
      return;
    }

    try {
      const goalInWei = parseEther(formData.goal);
      const durationInSeconds = BigInt(parseInt(formData.duration) * 86400);

      writeContract({
        address: factoryAddress,
        abi: ABI.CampaignFactory,
        functionName: "createCampaign",
        args: [formData.title, formData.description, goalInWei, durationInSeconds],
      });
    } catch (err: unknown) {
      console.error("Error creating campaign:", err);
      alert("Error: " + (err as Error).message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.push("/campaigns")}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Campaigns
          </button>
          {!isConnected && <ConnectButton />}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🚀 Create New Campaign
          </h1>
          <p className="text-gray-600 mb-8">
            Launch your fundraising campaign on the blockchain
          </p>

          {!isConnected ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-6">
                Connect your wallet to create a campaign
              </p>
              <div className="flex justify-center">
                <ConnectButton />
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Campaign Title *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g., Save the Ocean Campaign"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-500"
                  disabled={isPending || isConfirming}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Tell people about your campaign..."
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none placeholder:text-gray-500"
                  disabled={isPending || isConfirming}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="goal"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Funding Goal (ETH) *
                </label>
                <input
                  type="number"
                  id="goal"
                  name="goal"
                  value={formData.goal}
                  onChange={handleChange}
                  placeholder="0.0"
                  step="0.01"
                  min="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-500"
                  disabled={isPending || isConfirming}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  The amount you want to raise in ETH
                </p>
              </div>

              <div>
                <label
                  htmlFor="duration"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Campaign Duration (Days) *
                </label>
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="30"
                  min="1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder:text-gray-500"
                  disabled={isPending || isConfirming}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  How long the campaign will run (in days)
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2">
                  📋 Campaign Terms
                </h3>
                <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                  <li>Your campaign will use ETH as the funding token</li>
                  <li>
                    If the goal is reached by the deadline, you can withdraw the
                    funds
                  </li>
                  <li>
                    If the goal is not reached, donors can request refunds after
                    the deadline
                  </li>
                  <li>You will be set as the campaign owner</li>
                </ul>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 text-sm">
                    Error: {error.message}
                  </p>
                </div>
              )}

              {isSuccess && newCampaignAddress && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium mb-2">
                    ✓ Campaign created successfully!
                  </p>
                  <p className="text-green-700 text-sm font-mono break-all">
                    {newCampaignAddress}
                  </p>
                  <p className="text-green-600 text-sm mt-2">
                    Redirecting to your campaign...
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={isPending || isConfirming || isSuccess}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-lg"
              >
                {isPending
                  ? "Confirming..."
                  : isConfirming
                  ? "Creating Campaign..."
                  : isSuccess
                  ? "Campaign Created! ✓"
                  : "Create Campaign"}
              </button>
            </form>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-semibold text-gray-900 mb-3">💡 Tips for Success</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>• Write a clear and compelling campaign title</li>
            <li>• Provide detailed description of how funds will be used</li>
            <li>• Set a realistic funding goal</li>
            <li>• Choose an appropriate duration (30-60 days is common)</li>
            <li>• Share your campaign link after creation to attract donors</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
