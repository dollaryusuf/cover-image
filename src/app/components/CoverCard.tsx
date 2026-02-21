"use client";

import { CoverImage, UIState } from '../../lib/types';
import { Download, Copy } from 'lucide-react';

interface CoverCardProps {
  data: CoverImage;
  uiState: UIState;
}

export default function CoverCard({ data, uiState }: CoverCardProps) {
  const displayText = uiState.sampleText || data.title;
  const textColor = data.isDark ? 'text-white' : 'text-gray-900';

  return (
    <div className="group relative w-full h-48 rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-xl transition-all duration-300">
      {/* Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{ 
          backgroundImage: `url(${data.url})`,
          filter: `blur(${uiState.blurLevel}px)`,
        }}
      />
      {/* Dimmer */}
      <div 
        className="absolute inset-0 bg-black pointer-events-none transition-opacity"
        style={{ opacity: uiState.dimLevel / 100 }}
      />
      {/* Text */}
      <div className="absolute inset-0 flex items-end p-5 z-10 pointer-events-none">
        <h3 className={`font-bold text-2xl tracking-tight drop-shadow-md ${textColor}`}>
          {displayText}
        </h3>
      </div>
      {/* Actions */}
      <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button className="p-2 bg-white/90 rounded-md hover:bg-white text-gray-800 backdrop-blur-sm shadow-sm">
          <Copy size={16} />
        </button>
        <button className="p-2 bg-blue-600 rounded-md hover:bg-blue-500 text-white shadow-sm">
          <Download size={16} />
        </button>
      </div>
    </div>
  );
}