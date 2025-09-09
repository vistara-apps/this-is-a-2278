import { createPublicClient, http, encodeFunctionData, parseEther } from 'viem';
import { base } from 'viem/chains';

// Base network configuration
const baseClient = createPublicClient({
  chain: base,
  transport: http('https://mainnet.base.org')
});

// ERC-721 ABI for NFT minting
const ERC721_ABI = [
  {
    "inputs": [
      {"name": "to", "type": "address"},
      {"name": "tokenId", "type": "uint256"},
      {"name": "tokenURI", "type": "string"}
    ],
    "name": "mintWithTokenURI",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"name": "tokenId", "type": "uint256"}],
    "name": "tokenURI",
    "outputs": [{"name": "", "type": "string"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalSupply",
    "outputs": [{"name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  }
];

// ArtfulMint NFT Contract Address (deploy this contract first)
const NFT_CONTRACT_ADDRESS = import.meta.env.VITE_NFT_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000';

export class NFTService {
  constructor(walletClient) {
    this.walletClient = walletClient;
  }

  // Mint NFT on Base network
  async mintNFT(recipientAddress, tokenId, metadataURI) {
    try {
      if (!this.walletClient || !this.walletClient.account) {
        throw new Error('Wallet not connected');
      }

      if (!recipientAddress || !tokenId || !metadataURI) {
        throw new Error('Missing required parameters for NFT minting');
      }

      // Prepare the mint transaction
      const mintData = encodeFunctionData({
        abi: ERC721_ABI,
        functionName: 'mintWithTokenURI',
        args: [recipientAddress, BigInt(tokenId), metadataURI]
      });

      // Estimate gas for the transaction
      const gasEstimate = await baseClient.estimateGas({
        account: this.walletClient.account,
        to: NFT_CONTRACT_ADDRESS,
        data: mintData,
        value: parseEther('0') // No ETH value for minting
      });

      // Send the transaction
      const hash = await this.walletClient.sendTransaction({
        account: this.walletClient.account,
        to: NFT_CONTRACT_ADDRESS,
        data: mintData,
        gas: gasEstimate * BigInt(120) / BigInt(100), // Add 20% buffer
        value: parseEther('0')
      });

      console.log('NFT mint transaction sent:', hash);

      // Wait for transaction confirmation
      const receipt = await baseClient.waitForTransactionReceipt({ hash });

      if (receipt.status === 'success') {
        console.log('NFT minted successfully:', receipt);
        return {
          success: true,
          transactionHash: hash,
          tokenId: tokenId,
          contractAddress: NFT_CONTRACT_ADDRESS,
          receipt: receipt
        };
      } else {
        throw new Error('NFT minting transaction failed');
      }

    } catch (error) {
      console.error('NFT Minting Error:', error);

      if (error.message.includes('insufficient funds')) {
        throw new Error('Insufficient funds for gas fees. Please add more ETH to your wallet.');
      }

      if (error.message.includes('user rejected')) {
        throw new Error('Transaction was cancelled by user.');
      }

      if (error.message.includes('network')) {
        throw new Error('Network error. Please check your connection and try again.');
      }

      throw new Error(`Failed to mint NFT: ${error.message}`);
    }
  }

  // Get NFT metadata URI
  async getTokenURI(tokenId) {
    try {
      const tokenURI = await baseClient.readContract({
        address: NFT_CONTRACT_ADDRESS,
        abi: ERC721_ABI,
        functionName: 'tokenURI',
        args: [BigInt(tokenId)]
      });

      return tokenURI;
    } catch (error) {
      console.error('Error fetching token URI:', error);
      throw new Error('Failed to fetch NFT metadata');
    }
  }

  // Get total supply of NFTs
  async getTotalSupply() {
    try {
      const totalSupply = await baseClient.readContract({
        address: NFT_CONTRACT_ADDRESS,
        abi: ERC721_ABI,
        functionName: 'totalSupply',
        args: []
      });

      return Number(totalSupply);
    } catch (error) {
      console.error('Error fetching total supply:', error);
      throw new Error('Failed to fetch total NFT supply');
    }
  }

  // Generate unique token ID
  generateTokenId() {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  // Validate contract address
  isValidContractAddress() {
    return NFT_CONTRACT_ADDRESS !== '0x0000000000000000000000000000000000000000';
  }
}

// Utility functions
export function formatNFTMetadata(imageUrl, prompt, style, creatorAddress) {
  const metadata = {
    name: `ArtfulMint #${Date.now()}`,
    description: `AI-generated artwork: "${prompt}"`,
    image: imageUrl,
    attributes: [
      {
        trait_type: "Style",
        value: style
      },
      {
        trait_type: "Creator",
        value: creatorAddress
      },
      {
        trait_type: "Generation Date",
        value: new Date().toISOString().split('T')[0]
      },
      {
        trait_type: "AI Model",
        value: "DALL-E 3"
      }
    ],
    external_url: "https://artfulmint.app"
  };

  return metadata;
}

export function calculateMintingFee() {
  // Base fee + estimated gas cost
  const baseFee = 0.50; // $0.50 in USD
  const estimatedGasCost = 0.001; // ~0.001 ETH at current prices

  return {
    baseFee,
    estimatedGasCost,
    total: baseFee + estimatedGasCost
  };
}

