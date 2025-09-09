import React from 'react';
import { ExternalLink, Copy } from 'lucide-react';

const NFTCard = ({ nft }) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="card overflow-hidden">
      <div className="aspect-square bg-gray-100 overflow-hidden">
        <img
          src={nft.imageUrl}
          alt={nft.prompt}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
        />
      </div>
      <div className="p-4 space-y-3">
        <div>
          <h4 className="font-medium text-primary text-sm line-clamp-2">{nft.prompt}</h4>
          <p className="text-xs text-textSecondary mt-1">Token #{nft.tokenId}</p>
        </div>
        
        <div className="flex items-center justify-between text-xs text-textSecondary">
          <span>{new Date(nft.timestamp).toLocaleDateString()}</span>
          <span className="capitalize">{nft.style}</span>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={() => copyToClipboard(nft.mintTxHash)}
            className="flex-1 flex items-center justify-center space-x-1 py-2 text-xs text-textSecondary hover:text-primary border border-gray-200 rounded-md hover:border-gray-300 transition-colors"
          >
            <Copy className="w-3 h-3" />
            <span>Copy Hash</span>
          </button>
          <button className="flex-1 flex items-center justify-center space-x-1 py-2 text-xs text-textSecondary hover:text-primary border border-gray-200 rounded-md hover:border-gray-300 transition-colors">
            <ExternalLink className="w-3 h-3" />
            <span>View</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const CollectionGrid = ({ nfts }) => {
  if (nfts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Coins className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-primary mb-2">No NFTs Yet</h3>
        <p className="text-textSecondary text-sm max-w-sm mx-auto">
          Start generating and minting AI art to build your collection. Your minted NFTs will appear here.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-primary">Your Collection</h2>
        <p className="text-textSecondary text-sm">
          {nfts.length} NFT{nfts.length !== 1 ? 's' : ''} minted
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {nfts.map((nft) => (
          <NFTCard key={nft.nftId} nft={nft} />
        ))}
      </div>
    </div>
  );
};

export default CollectionGrid;