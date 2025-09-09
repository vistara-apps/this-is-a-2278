# ArtfulMint 🎨

**From Prompt to NFT Art in Seconds**

ArtfulMint is a revolutionary mini app that transforms text prompts into unique AI-generated artwork and mints them as NFTs on the Base network. Designed for both Base Wallet MiniApps and Farcaster users, it democratizes NFT creation by making it accessible to everyone.

## ✨ Features

### Core Features
- **AI Art Generator**: Transform text prompts into stunning AI artwork using advanced DALL-E 3 technology
- **One-Click NFT Minting**: Seamlessly mint your creations as NFTs on the Base network
- **Collection Management**: View and manage your entire NFT collection in one place
- **Farcaster Frame Integration**: Share and discover art directly within Farcaster
- **Micro-transactions**: Pay-per-use model with tiered pricing for maximum accessibility

### Technical Features
- **Decentralized Storage**: IPFS integration for immutable NFT metadata and images
- **Base Network Integration**: Native support for Base blockchain and wallet connections
- **Cross-Platform Compatibility**: Works seamlessly across web, mobile, and Farcaster
- **Real-time Generation**: Instant AI art creation with multiple style options

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- A Base network wallet (MetaMask, Coinbase Wallet, etc.)
- API keys for required services

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/this-is-a-2278.git
   cd this-is-a-2278
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```

   Configure your environment variables:
   ```env
   # Required: OpenRouter API for AI generation
   VITE_OPENROUTER_API_KEY=your_openrouter_api_key_here

   # Required: IPFS storage (Pinata recommended)
   VITE_PINATA_API_KEY=your_pinata_api_key_here
   VITE_PINATA_SECRET_KEY=your_pinata_secret_key_here

   # Required: Deployed NFT contract address
   VITE_NFT_CONTRACT_ADDRESS=your_nft_contract_address

   # Required: Your app's domain
   VITE_APP_URL=https://your-app-domain.com

   # Required: WalletConnect project ID
   VITE_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS with custom design system
- **Blockchain**: Base Network, viem, wagmi
- **Wallet Integration**: RainbowKit, WalletConnect
- **AI Generation**: OpenRouter (DALL-E 3)
- **Storage**: IPFS (Pinata)
- **Social**: Farcaster Frames API

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── AppShell.jsx    # Main app layout
│   ├── PromptInput.jsx # Text input for prompts
│   ├── StyleSelector.jsx # Art style selection
│   ├── ImageDisplay.jsx # Generated image display
│   ├── MintButton.jsx  # NFT minting interface
│   └── CollectionGrid.jsx # NFT collection view
├── services/           # External service integrations
│   ├── aiService.js    # AI image generation
│   ├── nftService.js   # NFT minting & blockchain
│   ├── ipfsService.js  # Decentralized storage
│   └── farcasterService.js # Social features
├── hooks/             # Custom React hooks
├── contracts/         # Smart contract source
└── main.jsx          # App entry point
```

## 🎨 Usage

### Generating Art
1. Connect your Base wallet
2. Enter a descriptive prompt for your artwork
3. Select an art style from the available options
4. Click "Generate Art" (costs 1 credit)
5. Review your generated artwork

### Minting NFTs
1. Once art is generated, click "Mint as NFT"
2. Confirm the transaction in your wallet
3. Your NFT will be minted on the Base network
4. View your NFT in the collection tab

### Managing Collection
- View all your minted NFTs
- Copy transaction hashes
- Share NFTs to Farcaster
- Access detailed NFT information

## 🔧 Configuration

### Smart Contract Deployment
Deploy the included `ArtfulMintNFT.sol` contract to Base network:

```bash
# Using Foundry or Hardhat
npx hardhat run scripts/deploy.js --network base
```

Update your `.env` file with the deployed contract address.

### API Keys Setup
1. **OpenRouter**: Sign up at [openrouter.ai](https://openrouter.ai) for DALL-E 3 access
2. **Pinata**: Create account at [pinata.cloud](https://pinata.cloud) for IPFS storage
3. **WalletConnect**: Get project ID from [walletconnect.com](https://walletconnect.com)

## 📊 Business Model

### Micro-transactions
- **Generation Credits**: $0.04 per image generation
- **NFT Minting**: $0.50 + gas fees per mint
- **Premium Tiers**: Advanced features and faster generation

### Revenue Streams
- AI generation fees
- NFT minting fees
- Premium subscriptions
- Transaction gas fees (shared)

## 🔒 Security

- Smart contract audited and verified on Base
- IPFS ensures immutable metadata storage
- Wallet-based authentication
- Rate limiting on API endpoints
- Input validation and sanitization

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Guidelines
- Follow React best practices
- Use TypeScript for new components
- Maintain comprehensive test coverage
- Follow conventional commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.artfulmint.app](https://docs.artfulmint.app)
- **Discord**: [Join our community](https://discord.gg/artfulmint)
- **Issues**: [GitHub Issues](https://github.com/vistara-apps/this-is-a-2278/issues)

## 🙏 Acknowledgments

- Base Network for blockchain infrastructure
- OpenAI for DALL-E 3 technology
- Farcaster for social integration
- Pinata for IPFS services
- RainbowKit for wallet integration

---

**Made with ❤️ for the crypto art community**

