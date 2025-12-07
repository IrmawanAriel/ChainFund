"use client";

import Link from "next/link";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Fund Your Dreams on the
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {" "}Blockchain
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Create transparent, secure crowdfunding campaigns powered by smart contracts.
            No intermediaries, just direct support from the community.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isConnected ? (
              <>
                <Link
                  href="/campaigns/create"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 px-8 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
                >
                  🚀 Create Campaign
                </Link>
                <Link
                  href="/campaigns"
                  className="bg-white text-gray-900 font-bold py-4 px-8 rounded-lg hover:bg-gray-50 transition-all shadow-lg border-2 border-gray-200"
                >
                  🔍 Browse Campaigns
                </Link>
              </>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <ConnectButton />
                <p className="text-sm text-gray-500">Connect your wallet to get started</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Why Choose ChainFund?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Trustless & Secure
              </h3>
              <p className="text-gray-600">
                Smart contracts ensure funds are handled exactly as promised. No middlemen, no hidden fees.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Global Access
              </h3>
              <p className="text-gray-600">
                Anyone with a crypto wallet can create or support campaigns from anywhere in the world.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Refund Protection
              </h3>
              <p className="text-gray-600">
                If a campaign doesn't reach its goal, donors can easily claim their refunds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* For Creators */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-blue-600 mb-6">
                For Campaign Creators
              </h3>
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    1
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Connect Your Wallet</p>
                    <p className="text-sm text-gray-600">Use MetaMask or any Web3 wallet</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    2
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Create Campaign</p>
                    <p className="text-sm text-gray-600">Set your goal, duration, and description</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    3
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Share & Promote</p>
                    <p className="text-sm text-gray-600">Get supporters to fund your campaign</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    4
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Withdraw Funds</p>
                    <p className="text-sm text-gray-600">Collect funds if goal is reached</p>
                  </div>
                </li>
              </ol>
            </div>

            {/* For Backers */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-indigo-600 mb-6">
                For Backers
              </h3>
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                    1
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Browse Campaigns</p>
                    <p className="text-sm text-gray-600">Find projects you want to support</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                    2
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Donate Crypto</p>
                    <p className="text-sm text-gray-600">Support with ETH or tokens</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                    3
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Track Progress</p>
                    <p className="text-sm text-gray-600">Watch campaigns reach their goals</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                    4
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">Get Refund if Needed</p>
                    <p className="text-sm text-gray-600">Automatic refunds if goal isn't met</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center text-white space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Get Started?
          </h2>
          <p className="text-xl opacity-90">
            Join the future of crowdfunding. Create your campaign in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            {isConnected ? (
              <Link
                href="/campaigns/create"
                className="bg-white text-blue-600 font-bold py-4 px-8 rounded-lg hover:bg-gray-100 transition-all shadow-lg"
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
