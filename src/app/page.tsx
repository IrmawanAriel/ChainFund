"use client";

import Link from "next/link";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useState } from "react";

export default function Home() {
  const { isConnected } = useAccount();
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Network Info Banner */}
      {showBanner && (
        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-white py-3 px-4 relative">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1">
              <span className="text-2xl">⚠️</span>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                <span className="font-semibold">Network Notice:</span>
                <span className="text-sm sm:text-base">
                  Smart contracts are deployed on <strong>Sepolia Testnet</strong>. Please switch to Sepolia network for testing.
                </span>
              </div>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="ml-4 text-white hover:text-amber-100 transition-colors flex-shrink-0"
              aria-label="Close banner"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-6 bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
            Fund Your Dreams on the
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
              {" "}Blockchain
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Create transparent, secure crowdfunding campaigns powered by smart contracts.
            No intermediaries, just direct support from the community.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isConnected ? (
              <>
                <Link
                  href="/campaigns/create"
                  className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white font-bold py-4 px-8 rounded-lg hover:from-blue-700 hover:via-blue-600 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                >
                  🚀 Create Campaign
                </Link>
                <Link
                  href="/campaigns"
                  className="bg-white text-slate-900 font-bold py-4 px-8 rounded-lg hover:bg-slate-50 transition-all shadow-lg border-2 border-slate-200 hover:border-blue-300 hover:shadow-xl"
                >
                  🔍 Browse Campaigns
                </Link>
              </>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <ConnectButton />
                <p className="text-sm text-slate-500">Connect your wallet to get started</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-white via-slate-50 to-blue-50/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">
            Why Choose ChainFund?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:scale-105 border border-slate-100">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Trustless & Secure
              </h3>
              <p className="text-slate-600">
                Smart contracts ensure funds are handled exactly as promised. No middlemen, no hidden fees.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:scale-105 border border-slate-100">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Global Access
              </h3>
              <p className="text-slate-600">
                Anyone with a crypto wallet can create or support campaigns from anywhere in the world.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all hover:scale-105 border border-slate-100">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Refund Protection
              </h3>
              <p className="text-slate-600">
                If a campaign doesn&apos;t reach its goal, donors can easily claim their refunds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-blue-50/30 via-indigo-50/20 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* For Creators */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-600 mb-6">
                For Campaign Creators
              </h3>
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    1
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Connect Your Wallet</p>
                    <p className="text-sm text-slate-600">Use MetaMask or any Web3 wallet</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    2
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Create Campaign</p>
                    <p className="text-sm text-slate-600">Set your goal, duration, and description</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    3
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Share & Promote</p>
                    <p className="text-sm text-slate-600">Get supporters to fund your campaign</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    4
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Withdraw Funds</p>
                    <p className="text-sm text-slate-600">Collect funds if goal is reached</p>
                  </div>
                </li>
              </ol>
            </div>

            {/* For Backers */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-indigo-100">
              <h3 className="text-2xl font-bold text-indigo-600 mb-6">
                For Backers
              </h3>
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                    1
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Browse Campaigns</p>
                    <p className="text-sm text-slate-600">Find projects you want to support</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                    2
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Donate Crypto</p>
                    <p className="text-sm text-slate-600">Support with ETH or tokens</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                    3
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Track Progress</p>
                    <p className="text-sm text-slate-600">Watch campaigns reach their goals</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                    4
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Get Refund if Needed</p>
                    <p className="text-sm text-slate-600">Automatic refunds if goal isn&apos;t met</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-900/20"></div>
        <div className="max-w-4xl mx-auto text-center text-white space-y-6 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold drop-shadow-lg">
            Ready to Get Started?
          </h2>
          <p className="text-xl opacity-95 drop-shadow">
            Join the future of crowdfunding. Create your campaign in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            {isConnected ? (
              <Link
                href="/campaigns/create"
                className="bg-white text-blue-600 font-bold py-4 px-8 rounded-lg hover:bg-slate-50 transition-all shadow-xl hover:shadow-2xl hover:scale-105"
              >
                Launch Your Campaign Now
              </Link>
            ) : (
              <ConnectButton />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
