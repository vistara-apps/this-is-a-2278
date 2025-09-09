import React from 'react';
import { Type } from 'lucide-react';

const PromptInput = ({ value, onChange, placeholder }) => {
  return (
    <div className="relative">
      <div className="absolute left-3 top-3 text-textSecondary">
        <Type className="w-5 h-5" />
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none resize-none text-primary placeholder-textSecondary"
        rows={3}
      />
      <div className="absolute bottom-2 right-2 text-xs text-textSecondary">
        {value.length}/500
      </div>
    </div>
  );
};

export default PromptInput;