# 🔗 ChainFund - Decentralized Crowdfunding Platform

A modern, decentralized crowdfunding platform built on Ethereum blockchain using Next.js, Wagmi, and RainbowKit.

## ✨ Features

- **Create Campaigns**: Launch fundraising campaigns with customizable goals and durations
- **Smart Contract Powered**: All transactions secured by Ethereum smart contracts
- **ETH Fundraising**: Support campaigns with ETH directly from your wallet
- **Refund Protection**: Automatic refunds if campaign goals aren't met
- **Owner Withdrawal**: Campaign owners can withdraw funds when goals are reached
- **Beautiful UI**: Modern, responsive interface with Tailwind CSS
- **RainbowKit Integration**: Seamless wallet connection experience
- **Real-time Updates**: Live campaign progress tracking

## �� Tech Stack

- **Frontend**: Next.js 15 (App Router)
- **Blockchain**: Ethereum, Wagmi v2, Viem
- **Wallet**: RainbowKit
- **Styling**: Tailwind CSS
- **Smart Contracts**: Solidity (Hardhat)
- **Package Manager**: pnpm

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd web3-chainfund-project

# Install dependencies
pnpm install
```

## ⚙️ Configuration

1. Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
NEXT_PUBLIC_CHAIN_ID=31337  # 31337 for localhost, 11155111 for Sepolia
```

2. Get your WalletConnect Project ID:
   - Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
   - Create a new project
   - Copy the Project ID

## 🛠️ Development

### Start Local Hardhat Node

```bash
# Terminal 1: Start local blockchain
npx hardhat node
```

### Deploy Contracts

```bash
# Terminal 2: Deploy to localhost
npx hardhat ignition deploy ignition/modules/CampaignFactory.ts --network localhost

# Or deploy to Sepolia testnet
npx hardhat ignition deploy ignition/modules/CampaignFactory.ts --network sepolia
```

### Generate ABI and Addresses

After deploying contracts, generate the ABI and addresses:

```bash
pnpm gen:abi
```

This will create:
- `src/app/lib/.generated/abis/Campaign.json`
- `src/app/lib/.generated/abis/CampaignFactory.json`
- `src/app/lib/.generated/addresses.json`

### Start Development Server

```bash
# Terminal 3: Start Next.js dev server
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
web3-chainfund-project/
├── contracts/              # Solidity smart contracts
│   ├── Campaign.sol       # Individual campaign contract
│   └── CampaignFactory.sol # Factory for creating campaigns
├── src/
│   ├── app/
│   │   ├── campaigns/
│   │   │   ├── [address]/  # Campaign detail page
│   │   │   ├── create/     # Create campaign page
│   │   │   └── page.tsx    # All campaigns list
│   │   ├── lib/
│   │   │   ├── contracts.ts    # Contract ABIs and addresses
│   │   │   ├── wagmi.ts        # Wagmi configuration
│   │   │   └── .generated/     # Auto-generated files
│   │   ├── layout.tsx      # Root layout with navigation
│   │   ├── page.tsx        # Home page
│   │   └── providers.tsx   # Web3 providers wrapper
│   └── components/         # Reusable React components
├── scripts/
│   └── generate-abi-and-addresses.ts  # ABI generation script
└── ignition/              # Hardhat Ignition deployment modules
```

## 🎯 Main Features

### 1. Create Campaign
- Set campaign title and description
- Define funding goal in ETH
- Set campaign duration in days
- Automatic campaign deployment

### 2. Browse Campaigns
- View all active and ended campaigns
- See campaign progress and statistics
- Filter by status (Active/Ended/Successful)

### 3. Campaign Details
- View complete campaign information
- Real-time progress tracking
- Donate to campaigns
- Owner can withdraw if goal reached
- Donors can request refunds if goal not met

### 4. Wallet Integration
- Connect with MetaMask, WalletConnect, etc.
- View wallet balance
- Track personal donations
- Manage transactions

## 🔧 Smart Contracts

### Campaign Contract
- `donateETH()`: Donate ETH to campaign
- `withdraw()`: Owner withdraws funds (goal reached)
- `refund()`: Donors request refund (goal not reached)
- `getSummary()`: Get campaign details

### CampaignFactory Contract
- `createCampaign()`: Deploy new campaign
- `getAllCampaigns()`: Get all campaign addresses

## 🎨 UI Components

All pages feature:
- Gradient backgrounds
- Responsive design
- Loading states
- Transaction feedback
- Error handling
- Success notifications

## 📝 Scripts

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server

# Smart Contracts
pnpm compile          # Compile contracts
pnpm test             # Run contract tests
pnpm gen:abi          # Generate ABIs and addresses

# Hardhat
npx hardhat node      # Start local blockchain
npx hardhat console   # Hardhat console
```

## 🌐 Supported Networks

- **Localhost** (Chain ID: 31337) - For development
- **Sepolia Testnet** (Chain ID: 11155111) - For testing

## 🔒 Security Features

- ReentrancyGuard protection
- Owner-only functions
- Time-based validations
- Goal-based withdrawal conditions
- Safe ETH transfers

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Wagmi](https://wagmi.sh/)
- UI by [Tailwind CSS](https://tailwindcss.com/)
- Wallets by [RainbowKit](https://www.rainbowkit.com/)

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

**Made with ❤️ by the ChainFund Team**
