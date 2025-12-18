"use client";

import { useConfig, useReadContract, useReadContracts } from "wagmi";
import { ABI, getCampaignFactoryAddress } from "../lib/contracts";
import { formatEther, Address } from "viem";
import Link from "next/link";

type CampaignSummary = {
  address: `0x${string}`;
  title: string;
  description: string;
  goal: bigint;
  deadline: bigint;
  totalDonated: bigint;
  token: `0x${string}`;
};

export default function CampaignListPage() {
  const config = useConfig();
  const factoryAddress = getCampaignFactoryAddress(config.chains[0].id);

  // Get all campaign addresses using the new function
  const { data: campaignAddresses, isLoading: loadingAddresses } =
    useReadContract({
      address: factoryAddress,
      abi: ABI.CampaignFactory,
      functionName: "getAllCampaigns",
    });

  const addresses = (campaignAddresses ?? []) as `0x${string}`[];
  
  // console.log('🔍 Debug Info:');
  // console.log('Factory Address:', factoryAddress);
  // console.log('Campaign Addresses:', campaignAddresses);
  // console.log('Addresses Array:', addresses);
  // console.log('Loading Addresses:', loadingAddresses);

  // Get summary for each campaign
  const { data: summaries, isLoading: loadingSummaries } = useReadContracts({
    contracts: addresses.map((addr) => ({
      address: addr,
      abi: ABI.Campaign,
      functionName: "getSummary",
    })),
    query: {
      enabled: addresses.length > 0,
    },
  });

  const loading = loadingAddresses || loadingSummaries;

  const campaigns: CampaignSummary[] =
    summaries
      ?.map((res, i) => {
        if (!res || !res.result) return null;

        const [, title, description, token, goal, deadline, totalDonated] =
          res.result as [Address, string, string, Address, bigint, bigint, bigint];

        return {
          address: addresses[i],
          title,
          description,
          goal,
          deadline,
          totalDonated,
          token,
        } as CampaignSummary;
      })
      .filter(Boolean) as CampaignSummary[];

  // console.log('📊 Summaries:', summaries);
  // console.log('🎯 Campaigns:', campaigns);
  // console.log('⏳ Loading:', loading);

  const now = BigInt(Math.floor(Date.now() / 1000));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">All Campaigns</h1>
            <p className="text-gray-600 mt-2">
              Discover and support amazing projects
            </p>
          </div>
          <Link
            href="/campaigns/create"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg"
          >
            + Create Campaign
          </Link>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="text-gray-600 mt-4">Loading campaigns...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && campaigns && campaigns.length === 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🚀</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No campaigns yet
            </h2>
            <p className="text-gray-600 mb-6">
              Be the first to create a campaign!
            </p>
            <Link
              href="/campaigns/create"
              className="inline-block bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
            >
              Create First Campaign
            </Link>
          </div>
        )}

        {/* Campaign Grid */}
        {!loading && campaigns && campaigns.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((c) => {
              const isEnded = now > c.deadline;
              const isGoalReached = c.totalDonated >= c.goal;
              const progress =
                c.goal > 0n ? Number((c.totalDonated * 100n) / c.goal) : 0;
              const daysLeft = isEnded
                ? 0
                : Number((c.deadline - now) / BigInt(86400));

              return (
                <Link
                  key={c.address}
                  href={`/campaigns/${c.address}`}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 space-y-4 hover:scale-105"
                >
                  {/* Status Badges */}
                  <div className="flex gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        isEnded
                          ? "bg-red-100 text-red-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {isEnded ? "Ended" : "Active"}
                    </span>
                    {isGoalReached && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Goal Reached ✓
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {c.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {c.description}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Progress</span>
                      <span className="font-semibold">{Math.min(progress, 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <p className="text-xs text-gray-500">Raised</p>
                      <p className="text-lg font-bold text-gray-900">
                        {parseFloat(formatEther(c.totalDonated)).toFixed(4)} ETH
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Goal</p>
                      <p className="text-lg font-bold text-gray-900">
                        {parseFloat(formatEther(c.goal)).toFixed(4)} ETH
                      </p>
                    </div>
                  </div>

                  {/* Time Left */}
                  <div className="text-sm text-gray-600">
                    {isEnded ? (
                      <span className="text-red-600 font-medium">Campaign Ended</span>
                    ) : (
                      <span className="text-green-600 font-medium">
                        {daysLeft} days left
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Statistics Footer */}
        {!loading && campaigns && campaigns.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              📊 Platform Statistics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-3xl font-bold text-blue-600">
                  {campaigns.length}
                </div>
                <div className="text-sm text-gray-600">Total Campaigns</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600">
                  {campaigns.filter((c) => now <= c.deadline).length}
                </div>
                <div className="text-sm text-gray-600">Active Campaigns</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600">
                  {campaigns.filter((c) => c.totalDonated >= c.goal).length}
                </div>
                <div className="text-sm text-gray-600">Successful</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-indigo-600">
                  {parseFloat(
                    formatEther(
                      campaigns.reduce((sum, c) => sum + c.totalDonated, 0n)
                    )
                  ).toFixed(2)}
                </div>
                <div className="text-sm text-gray-600">Total Raised (ETH)</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
