import axios from 'axios';

// Farcaster Frame Configuration
const FARCASTER_API_BASE = 'https://api.farcaster.xyz';
const APP_URL = import.meta.env.VITE_APP_URL || 'https://artfulmint.app';

class FarcasterService {
  constructor() {
    this.apiBase = FARCASTER_API_BASE;
    this.appUrl = APP_URL;
  }

  // Generate Farcaster Frame HTML
  generateFrameHTML(nftData) {
    const frameUrl = `${this.appUrl}/frame/${nftData.nftId}`;

    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta property="og:title" content="ArtfulMint - ${nftData.prompt}" />
  <meta property="og:description" content="AI-generated NFT artwork created with ArtfulMint" />
  <meta property="og:image" content="${nftData.imageUrl}" />
  <meta property="fc:frame" content="vNext" />
  <meta property="fc:frame:image" content="${nftData.imageUrl}" />
  <meta property="fc:frame:button:1" content="View on ArtfulMint" />
  <meta property="fc:frame:button:1:action" content="link" />
  <meta property="fc:frame:button:1:target" content="${this.appUrl}/nft/${nftData.nftId}" />
  <meta property="fc:frame:button:2" content="Generate Your Own" />
  <meta property="fc:frame:button:2:action" content="link" />
  <meta property="fc:frame:button:2:target" content="${this.appUrl}" />
</head>
<body>
  <div style="display: flex; flex-direction: column; align-items: center; padding: 20px; font-family: Arial, sans-serif;">
    <h1>🎨 ArtfulMint NFT</h1>
    <img src="${nftData.imageUrl}" alt="${nftData.prompt}" style="max-width: 100%; border-radius: 10px;" />
    <p style="text-align: center; margin: 10px 0;">"${nftData.prompt}"</p>
    <p style="text-align: center; color: #666;">Style: ${nftData.style} | Created: ${new Date(nftData.timestamp).toLocaleDateString()}</p>
  </div>
</body>
</html>`;
  }

  // Create shareable frame URL
  createFrameURL(nftData) {
    const params = new URLSearchParams({
      image: nftData.imageUrl,
      prompt: nftData.prompt,
      style: nftData.style,
      nftId: nftData.nftId,
      timestamp: nftData.timestamp
    });

    return `${this.appUrl}/frame?${params.toString()}`;
  }

  // Generate frame metadata for embedding
  generateFrameMetadata(nftData) {
    return {
      'fc:frame': 'vNext',
      'fc:frame:image': nftData.imageUrl,
      'fc:frame:button:1': 'View NFT',
      'fc:frame:button:1:action': 'link',
      'fc:frame:button:1:target': `${this.appUrl}/nft/${nftData.nftId}`,
      'fc:frame:button:2': 'Create Art',
      'fc:frame:button:2:action': 'link',
      'fc:frame:button:2:target': this.appUrl,
      'og:title': `ArtfulMint - ${nftData.prompt}`,
      'og:description': 'AI-generated NFT artwork',
      'og:image': nftData.imageUrl
    };
  }

  // Share NFT to Farcaster (requires user authentication)
  async shareToFarcaster(nftData, userFid) {
    try {
      if (!userFid) {
        throw new Error('User Farcaster ID required for sharing');
      }

      const frameUrl = this.createFrameURL(nftData);

      const castData = {
        text: `🎨 Just minted this AI-generated NFT on ArtfulMint!\n\n"${nftData.prompt}"\n\n#NFT #AIArt #ArtfulMint`,
        embeds: [{
          url: frameUrl
        }],
        parent: null // Root cast
      };

      // This would require Farcaster API authentication
      // For now, return the cast data that would be sent
      console.log('Farcaster cast data prepared:', castData);

      return {
        success: true,
        castData: castData,
        frameUrl: frameUrl,
        shareUrl: `https://warpcast.com/~/compose?text=${encodeURIComponent(castData.text)}&embeds[]=${encodeURIComponent(frameUrl)}`
      };

    } catch (error) {
      console.error('Farcaster sharing error:', error);
      throw new Error('Failed to prepare Farcaster share');
    }
  }

  // Validate Farcaster frame request
  validateFrameRequest(frameData) {
    try {
      // Basic validation for frame requests
      if (!frameData || typeof frameData !== 'object') {
        return { valid: false, error: 'Invalid frame data' };
      }

      // Check required fields
      const requiredFields = ['image', 'prompt', 'nftId'];
      for (const field of requiredFields) {
        if (!frameData[field]) {
          return { valid: false, error: `Missing required field: ${field}` };
        }
      }

      return { valid: true };
    } catch (error) {
      console.error('Frame validation error:', error);
      return { valid: false, error: 'Frame validation failed' };
    }
  }

  // Handle frame button interactions
  handleFrameAction(action, nftData) {
    switch (action) {
      case 'view_nft':
        return `${this.appUrl}/nft/${nftData.nftId}`;
      case 'generate_art':
        return `${this.appUrl}?prompt=${encodeURIComponent(nftData.prompt)}`;
      case 'share':
        return this.createFrameURL(nftData);
      default:
        return this.appUrl;
    }
  }
}

// Export singleton instance
export const farcasterService = new FarcasterService();
export default farcasterService;

