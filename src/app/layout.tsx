import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export const metadata: Metadata = {
  title: "ChainFund - Decentralized Crowdfunding",
  description: "Create and support campaigns on the blockchain",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
        <Providers>
          {/* Navigation Bar */}
          <nav className="bg-white shadow-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                {/* Logo and Brand */}
                <div className="flex items-center space-x-8">
                  <Link href="/" className="flex items-center space-x-2">
                    <span className="text-2xl">🔗</span>
                    <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      ChainFund
                    </span>
                  </Link>
                  
                  {/* Navigation Links */}
                  <div className="hidden md:flex space-x-4">
                    <Link
                      href="/campaigns"
                      className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      All Campaigns
                    </Link>
                    <Link
                      href="/campaigns/create"
                      className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      Create Campaign
                    </Link>
                  </div>
                </div>

                {/* Connect Button */}
                <div className="flex items-center">
                  <ConnectButton />
                </div>
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <main>{children}</main>

          {/* Footer */}
          <footer className="mt-12 py-6 text-center text-gray-600 text-sm">
            <p>Built with Next.js, Wagmi, and RainbowKit</p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
