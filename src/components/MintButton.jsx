import React from 'react';
import { Coins, Loader } from 'lucide-react';

const MintButton = ({ onMint, isLoading, disabled }) => {
  return (
    <button
      onClick={onMint}
      disabled={disabled || isLoading}
      className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <Loader className="w-5 h-5 animate-spin" />
      ) : (
        <Coins className="w-5 h-5" />
      )}
      <span>{isLoading ? 'Minting...' : 'Mint as NFT ($0.50 + gas)'}</span>
    </button>
  );
};

export default MintButton;