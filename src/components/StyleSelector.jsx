import React from 'react';

const styles = [
  { id: 'photorealistic', name: 'Photorealistic', description: 'Realistic photography style' },
  { id: 'digital-art', name: 'Digital Art', description: 'Modern digital illustration' },
  { id: 'oil-painting', name: 'Oil Painting', description: 'Classic oil painting style' },
  { id: 'anime', name: 'Anime', description: 'Japanese animation style' },
  { id: 'cyberpunk', name: 'Cyberpunk', description: 'Futuristic neon aesthetic' },
  { id: 'watercolor', name: 'Watercolor', description: 'Soft watercolor painting' },
];

const StyleSelector = ({ selectedStyle, onStyleChange }) => {
  return (
    <div>
      <h3 className="text-sm font-medium text-primary mb-3">Art Style</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {styles.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleChange(style.id)}
            className={`p-3 rounded-lg border-2 transition-all text-left ${
              selectedStyle === style.id
                ? 'border-accent bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="font-medium text-sm text-primary">{style.name}</div>
            <div className="text-xs text-textSecondary mt-1">{style.description}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StyleSelector;