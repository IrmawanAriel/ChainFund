"use client";

import { useParams, useRouter } from "next/navigation";
import {
  useAccount,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
  useBalance,
} from "wagmi";
import { ABI } from "../../lib/contracts";
import { formatEther, parseEther, Address } from "viem";
import { useState, useEffect } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";

type CampaignDetails = {
  owner: Address;
  title: string;
  description: string;
  token: Address;
  goal: bigint;
  deadline: bigint;
  totalDonated: bigint;
  balance: bigint;
};

export default function CampaignDetailPage() {
  const params = useParams();
  const router = useRouter();
  const campaignAddress = params.address as Address;
  const { address: userAddress, isConnected } = useAccount();

  const [donateAmount, setDonateAmount] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const {
    data: summary,
    isLoading: loadingSummary,
    refetch: refetchSummary,
  } = useReadContract({
    address: campaignAddress,
    abi: ABI.Campaign,
    functionName: "getSummary",
  });

  const { data: isEthCampaign } = useReadContract({
    address: campaignAddress,
    abi: ABI.Campaign,
    functionName: "isEthCampaign",
  });

  const { data: userDonation, refetch: refetchUserDonation } = useReadContract({
    address: campaignAddress,
    abi: ABI.Campaign,
    functionName: "donations",
    args: userAddress ? [userAddress] : undefined,
    query: {
      enabled: !!userAddress,
    },
  });

  const { data: ethBalance } = useBalance({
    address: userAddress,
  });

  const campaign: CampaignDetails | null = summary
    ? {
        owner: (summary as readonly [Address, string, string, Address, bigint, bigint, bigint, bigint])[0],
        title: (summary as readonly [Address, string, string, Address, bigint, bigint, bigint, bigint])[1],
        description: (summary as readonly [Address, string, string, Address, bigint, bigint, bigint, bigint])[2],
        token: (summary as readonly [Address, string, string, Address, bigint, bigint, bigint, bigint])[3],
        goal: (summary as readonly [Address, string, string, Address, bigint, bigint, bigint, bigint])[4],
        deadline: (summary as readonly [Address, string, string, Address, bigint, bigint, bigint, bigint])[5],
        totalDonated: (summary as readonly [Address, string, string, Address, bigint, bigint, bigint, bigint])[6],
        balance: (summary as readonly [Address, string, string, Address, bigint, bigint, bigint, bigint])[7],
      }
    : null;

  const {
    writeContract: donateETH,
    data: donateETHHash,
    isPending: isDonatingETH,
  } = useWriteContract();

  const {
    writeContract: donateERC20,
    data: donateERC20Hash,
    isPending: isDonatingERC20,
  } = useWriteContract();

  const {
    writeContract: withdraw,
    data: withdrawHash,
    isPending: isWithdrawing,
  } = useWriteContract();

  const {
    writeContract: refund,
    data: refundHash,
    isPending: isRefunding,
  } = useWriteContract();

  const { isLoading: isWaitingDonateETH, isSuccess: donateETHSuccess } =
    useWaitForTransactionReceipt({ hash: donateETHHash });

  const { isLoading: isWaitingDonateERC20, isSuccess: donateERC20Success } =
    useWaitForTransactionReceipt({ hash: donateERC20Hash });

  const { isLoading: isWaitingWithdraw, isSuccess: withdrawSuccess } =
    useWaitForTransactionReceipt({ hash: withdrawHash });

  const { isLoading: isWaitingRefund, isSuccess: refundSuccess } =
    useWaitForTransactionReceipt({ hash: refundHash });

  useEffect(() => {
    if (
      donateETHSuccess ||
      donateERC20Success ||
      withdrawSuccess ||
      refundSuccess
    ) {
      setIsRefreshing(true);
      Promise.all([refetchSummary(), refetchUserDonation()]).finally(() => {
        setIsRefreshing(false);
        setDonateAmount("");
      });
    }
  }, [
    donateETHSuccess,
    donateERC20Success,
    withdrawSuccess,
    refundSuccess,
    refetchSummary,
    refetchUserDonation,
  ]);

  const handleDonate = () => {
    if (!donateAmount || parseFloat(donateAmount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    try {
      const amount = parseEther(donateAmount);

      if (isEthCampaign) {
        donateETH({
          address: campaignAddress,
          abi: ABI.Campaign,
          functionName: "donateETH",
          value: amount,
        });
      } else {
        donateERC20({
          address: campaignAddress,
          abi: ABI.Campaign,
          functionName: "donateERC20",
          args: [amount],
        });
      }
    } catch (error) {
      console.error("Error donating:", error);
      alert("Error: " + (error as Error).message);
    }
  };

  const handleWithdraw = () => {
    if (!campaign) return;

    if (userAddress !== campaign.owner) {
      alert("Only campaign owner can withdraw");
      return;
    }

    withdraw({
      address: campaignAddress,
      abi: ABI.Campaign,
      functionName: "withdraw",
    });
  };

  const handleRefund = () => {
    const donation = userDonation as bigint | undefined;
    if (!donation || donation === BigInt(0)) {
      alert("You have no donations to refund");
      return;
    }

    refund({
      address: campaignAddress,
      abi: ABI.Campaign,
      functionName: "refund",
    });
  };

  if (loadingSummary) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">Loading campaign...</div>
        </div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">Campaign not found</div>
        </div>
      </div>
    );
  }

  const now = BigInt(Math.floor(Date.now() / 1000));
  const isEnded = now > campaign.deadline;
  const isGoalReached = campaign.totalDonated >= campaign.goal;
  const progress = campaign.goal > BigInt(0)
    ? Number((campaign.totalDonated * BigInt(100)) / campaign.goal)
    : 0;
  const daysLeft = isEnded
    ? 0
    : Number((campaign.deadline - now) / BigInt(86400));

  const donation = userDonation as bigint | undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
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
          <div className="space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {campaign.title}
              </h1>
              <p className="text-sm text-gray-500 font-mono mt-2">
                {campaignAddress}
              </p>
            </div>

            <p className="text-gray-700 leading-relaxed">
              {campaign.description}
            </p>

            <div className="flex flex-wrap gap-2">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  isEnded
                    ? "bg-red-100 text-red-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {isEnded ? "Ended" : "Active"}
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                {isEthCampaign ? "ETH Campaign" : "ERC20 Campaign"}
              </span>
              {isGoalReached && (
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  Goal Reached ✓
                </span>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-700">Progress</span>
                <span className="font-bold text-blue-600">{progress.toFixed(2)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>
                  {formatEther(campaign.totalDonated)} /{" "}
                  {formatEther(campaign.goal)} {isEthCampaign ? "ETH" : "Tokens"}
                </span>
                <span>
                  {daysLeft > 0 ? `${daysLeft} days left` : "Campaign ended"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-xs text-gray-600 uppercase">Goal</div>
                <div className="text-lg font-bold text-gray-900">
                  {formatEther(campaign.goal)}
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-xs text-gray-600 uppercase">Raised</div>
                <div className="text-lg font-bold text-gray-900">
                  {formatEther(campaign.totalDonated)}
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-xs text-gray-600 uppercase">Balance</div>
                <div className="text-lg font-bold text-gray-900">
                  {formatEther(campaign.balance)}
                </div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <div className="text-xs text-gray-600 uppercase">Your Donation</div>
                <div className="text-lg font-bold text-gray-900">
                  {donation ? formatEther(donation) : "0"}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              💰 Donate to this Campaign
            </h2>

            {!isConnected ? (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">
                  Connect your wallet to donate
                </p>
                <ConnectButton />
              </div>
            ) : isEnded ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                <p className="text-red-700">This campaign has ended</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount {isEthCampaign ? "(ETH)" : "(Tokens)"}
                  </label>
                  <input
                    type="number"
                    value={donateAmount}
                    onChange={(e) => setDonateAmount(e.target.value)}
                    placeholder="0.0"
                    step="0.01"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={isDonatingETH || isDonatingERC20 || isWaitingDonateETH || isWaitingDonateERC20}
                  />
                  {ethBalance && Boolean(isEthCampaign) && (
                    <p className="text-xs text-gray-500 mt-1">
                      Balance: {parseFloat(formatEther(ethBalance.value)).toFixed(4)} ETH
                    </p>
                  )}
                </div>

                <button
                  onClick={handleDonate}
                  disabled={
                    !donateAmount ||
                    isDonatingETH ||
                    isDonatingERC20 ||
                    isWaitingDonateETH ||
                    isWaitingDonateERC20 ||
                    isRefreshing
                  }
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isDonatingETH || isDonatingERC20
                    ? "Confirming..."
                    : isWaitingDonateETH || isWaitingDonateERC20
                    ? "Processing..."
                    : isRefreshing
                    ? "Refreshing..."
                    : "Donate Now"}
                </button>

                {!isEthCampaign && (
                  <p className="text-xs text-amber-600 bg-amber-50 p-3 rounded-lg">
                    ⚠️ Make sure you have approved the campaign contract to spend your tokens first
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              ⚙️ Actions
            </h2>

            {!isConnected ? (
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">
                  Connect your wallet for actions
                </p>
                <ConnectButton />
              </div>
            ) : (
              <div className="space-y-3">
                {userAddress === campaign.owner && (
                  <div className="space-y-2">
                    <button
                      onClick={handleWithdraw}
                      disabled={
                        !isEnded ||
                        !isGoalReached ||
                        isWithdrawing ||
                        isWaitingWithdraw ||
                        isRefreshing ||
                        campaign.balance === BigInt(0)
                      }
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold py-3 px-6 rounded-lg hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      {isWithdrawing
                        ? "Confirming..."
                        : isWaitingWithdraw
                        ? "Processing..."
                        : isRefreshing
                        ? "Refreshing..."
                        : "Withdraw Funds"}
                    </button>
                    {!isEnded && (
                      <p className="text-xs text-gray-500 text-center">
                        Campaign must end first
                      </p>
                    )}
                    {isEnded && !isGoalReached && (
                      <p className="text-xs text-amber-600 text-center">
                        Goal not reached - cannot withdraw
                      </p>
                    )}
                    {isEnded && isGoalReached && campaign.balance === BigInt(0) && (
                      <p className="text-xs text-gray-500 text-center">
                        No funds to withdraw
                      </p>
                    )}
                  </div>
                )}

                {userAddress !== campaign.owner && donation && donation > BigInt(0) && (
                  <div className="space-y-2">
                    <button
                      onClick={handleRefund}
                      disabled={
                        !isEnded ||
                        isGoalReached ||
                        isRefunding ||
                        isWaitingRefund ||
                        isRefreshing
                      }
                      className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold py-3 px-6 rounded-lg hover:from-amber-700 hover:to-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      {isRefunding
                        ? "Confirming..."
                        : isWaitingRefund
                        ? "Processing..."
                        : isRefreshing
                        ? "Refreshing..."
                        : "Request Refund"}
                    </button>
                    {!isEnded && (
                      <p className="text-xs text-gray-500 text-center">
                        Campaign must end first
                      </p>
                    )}
                    {isEnded && isGoalReached && (
                      <p className="text-xs text-gray-500 text-center">
                        Goal reached - refunds not available
                      </p>
                    )}
                  </div>
                )}

                <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
                  {userAddress === campaign.owner ? (
                    <>
                      <p className="font-medium text-gray-900 mb-1">
                        Owner Actions:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-xs">
                        <li>Withdraw funds after campaign ends if goal is reached</li>
                        <li>Cannot withdraw if goal is not reached</li>
                      </ul>
                    </>
                  ) : (
                    <>
                      <p className="font-medium text-gray-900 mb-1">
                        Donor Actions:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-xs">
                        <li>Request refund if campaign ends without reaching goal</li>
                        <li>Refunds only available after deadline</li>
                      </ul>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {(donateETHSuccess || donateERC20Success || withdrawSuccess || refundSuccess) && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800 font-medium">
              ✓ Transaction successful! Data has been refreshed.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
