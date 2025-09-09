import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import AppShell from './components/AppShell';
import PromptInput from './components/PromptInput';
import StyleSelector from './components/StyleSelector';
import ImageDisplay from './components/ImageDisplay';
import MintButton from './components/MintButton';
import CollectionGrid from './components/CollectionGrid';
import { usePaymentContext } from './hooks/usePaymentContext';
import { generateAIArt } from './services/aiService';
import { Palette, Sparkles, Wallet } from 'lucide-react';

function App() {
  const { address, isConnected } = useAccount();
  const { createSession } = usePaymentContext();
  
  // App state
  const [currentView, setCurrentView] = useState('generate'); // 'generate' | 'collection'
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('photorealistic');
  const [generatedImage, setGeneratedImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isMinting, setIsMinting] = useState(false);
  const [userCredits, setUserCredits] = useState(5); // Free credits
  const [mintedNFTs, setMintedNFTs] = useState([]);
  const [showPaywall, setShowPaywall] = useState(false);

  // Load user data from localStorage
  useEffect(() => {
    if (address) {
      const savedCredits = localStorage.getItem(`credits_${address}`);
      const savedNFTs = localStorage.getItem(`nfts_${address}`);
      
      if (savedCredits) setUserCredits(parseInt(savedCredits));
      if (savedNFTs) setMintedNFTs(JSON.parse(savedNFTs));
    }
  }, [address]);

  // Save user data to localStorage
  useEffect(() => {
    if (address) {
      localStorage.setItem(`credits_${address}`, userCredits.toString());
      localStorage.setItem(`nfts_${address}`, JSON.stringify(mintedNFTs));
    }
  }, [address, userCredits, mintedNFTs]);

  const handleGenerateArt = async () => {
    if (!prompt.trim()) return;
    
    if (userCredits <= 0) {
      setShowPaywall(true);
      return;
    }

    setIsGenerating(true);
    try {
      const imageUrl = await generateAIArt(prompt, selectedStyle);
      setGeneratedImage({
        url: imageUrl,
        prompt: prompt,
        style: selectedStyle,
        timestamp: new Date().toISOString()
      });
      setUserCredits(prev => prev - 1);
    } catch (error) {
      console.error('Failed to generate art:', error);
      alert('Failed to generate art. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleMintNFT = async () => {
    if (!generatedImage || !isConnected) return;

    setIsMinting(true);
    try {
      // Simulate minting process (in real app, this would interact with smart contracts)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newNFT = {
        nftId: `nft_${Date.now()}`,
        imageUrl: generatedImage.url,
        prompt: generatedImage.prompt,
        style: generatedImage.style,
        mintTxHash: `0x${Math.random().toString(16).substr(2, 64)}`,
        tokenId: mintedNFTs.length + 1,
        contractAddress: '0x1234...abcd',
        timestamp: new Date().toISOString()
      };
      
      setMintedNFTs(prev => [newNFT, ...prev]);
      setGeneratedImage(null); // Clear current generation
      alert('NFT minted successfully!');
    } catch (error) {
      console.error('Failed to mint NFT:', error);
      alert('Failed to mint NFT. Please try again.');
    } finally {
      setIsMinting(false);
    }
  };

  const handlePurchaseCredits = async () => {
    try {
      await createSession();
      setUserCredits(prev => prev + 10); // Add 10 credits after payment
      setShowPaywall(false);
      alert('Credits purchased successfully!');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <AppShell>
      {/* Header */}
      <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-primary">ArtfulMint</h1>
            <p className="text-sm text-textSecondary">From Prompt to NFT Art</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {isConnected && (
            <div className="hidden sm:flex items-center space-x-2 px-3 py-2 bg-purple-100 rounded-lg">
              <Wallet className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700">{userCredits} credits</span>
            </div>
          )}
          <ConnectButton />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setCurrentView('generate')}
          className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
            currentView === 'generate'
              ? 'text-accent border-b-2 border-accent'
              : 'text-textSecondary hover:text-primary'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <Palette className="w-4 h-4" />
            <span>Generate</span>
          </div>
        </button>
        <button
          onClick={() => setCurrentView('collection')}
          className={`flex-1 py-3 px-4 text-center font-medium transition-colors ${
            currentView === 'collection'
              ? 'text-accent border-b-2 border-accent'
              : 'text-textSecondary hover:text-primary'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <Wallet className="w-4 h-4" />
            <span>Collection ({mintedNFTs.length})</span>
          </div>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {currentView === 'generate' ? (
          <div className="max-w-2xl mx-auto p-4 sm:p-6 space-y-6">
            {/* Credits Display (Mobile) */}
            {isConnected && (
              <div className="sm:hidden flex items-center justify-center space-x-2 p-3 bg-purple-100 rounded-lg">
                <Wallet className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-700">{userCredits} credits remaining</span>
              </div>
            )}

            {/* Art Generation Section */}
            <div className="card p-6 space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-primary mb-2">Create AI Art</h2>
                <p className="text-textSecondary text-sm">Describe the art you want to create</p>
              </div>

              <PromptInput
                value={prompt}
                onChange={setPrompt}
                placeholder="A majestic dragon flying over a cyberpunk city at sunset..."
              />

              <StyleSelector
                selectedStyle={selectedStyle}
                onStyleChange={setSelectedStyle}
              />

              <button
                onClick={handleGenerateArt}
                disabled={!prompt.trim() || isGenerating || !isConnected}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? 'Generating...' : `Generate Art (${userCredits} credits)`}
              </button>

              {!isConnected && (
                <p className="text-center text-sm text-textSecondary">
                  Connect your wallet to start generating art
                </p>
              )}
            </div>

            {/* Generated Image Display */}
            {generatedImage && (
              <div className="card p-6 space-y-4">
                <ImageDisplay image={generatedImage} />
                <MintButton
                  onMint={handleMintNFT}
                  isLoading={isMinting}
                  disabled={!isConnected}
                />
              </div>
            )}

            {/* Paywall Modal */}
            {showPaywall && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div className="card p-6 max-w-sm w-full">
                  <h3 className="text-lg font-semibold mb-4">Out of Credits</h3>
                  <p className="text-textSecondary mb-6 text-sm">
                    You need more credits to generate art. Purchase 10 credits for $0.001.
                  </p>
                  <div className="space-y-3">
                    <button
                      onClick={handlePurchaseCredits}
                      className="w-full btn-primary"
                    >
                      Purchase 10 Credits ($0.001)
                    </button>
                    <button
                      onClick={() => setShowPaywall(false)}
                      className="w-full py-2 text-textSecondary hover:text-primary"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-4xl mx-auto p-4 sm:p-6">
            <CollectionGrid nfts={mintedNFTs} />
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default App;