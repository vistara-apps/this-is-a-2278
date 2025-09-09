import React from 'react';
import { Download, Eye } from 'lucide-react';

const ImageDisplay = ({ image }) => {
  if (!image) return null;

  return (
    <div className="space-y-4">
      <div className="relative rounded-lg overflow-hidden bg-gray-100">
        <img
          src={image.url}
          alt={image.prompt}
          className="w-full h-auto max-h-96 object-cover"
        />
        <div className="absolute top-2 right-2 flex space-x-2">
          <button className="p-2 bg-black bg-opacity-50 text-white rounded-lg hover:bg-opacity-70 transition-opacity">
            <Eye className="w-4 h-4" />
          </button>
          <button className="p-2 bg-black bg-opacity-50 text-white rounded-lg hover:bg-opacity-70 transition-opacity">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="space-y-2">
        <div>
          <h4 className="font-medium text-primary text-sm">Prompt</h4>
          <p className="text-textSecondary text-sm">{image.prompt}</p>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-textSecondary">Style: {image.style}</span>
          <span className="text-textSecondary">
            {new Date(image.timestamp).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ImageDisplay;