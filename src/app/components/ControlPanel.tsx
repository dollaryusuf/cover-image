"use client";

import { UIState } from '../../../src/lib/types';
import { Type, Activity, Eye } from 'lucide-react';

interface ControlPanelProps {
  uiState: UIState;
  setUiState: (state: UIState) => void;
}

export default function ControlPanel({ uiState, setUiState }: ControlPanelProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-lg w-full mx-auto transform transition-all hover:scale-[1.01]">
      <div className="flex items-center gap-2 mb-4 text-gray-500 text-sm font-semibold uppercase tracking-wider">
        <Activity size={16} className="text-blue-600" />
        <span>Customize Your Cover</span>
      </div>

      <div className="space-y-5">
        {/* Main Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Type size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Type your title here..."
            className="w-full pl-10 pr-4 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:outline-none transition-all text-lg font-medium text-gray-800"
            value={uiState.sampleText}
            onChange={(e) => setUiState({ ...uiState, sampleText: e.target.value })}
          />
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
            <div className="flex justify-between mb-2">
              <label className="text-xs font-bold text-gray-500">DIMNESS</label>
              <span className="text-xs font-bold text-blue-600">{uiState.dimLevel}%</span>
            </div>
            <input
              type="range"
              min="0" max="90"
              value={uiState.dimLevel}
              onChange={(e) => setUiState({ ...uiState, dimLevel: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
             <div className="flex justify-between mb-2">
              <label className="text-xs font-bold text-gray-500">BLUR</label>
              <span className="text-xs font-bold text-blue-600">{uiState.blurLevel}px</span>
            </div>
            <input
              type="range"
              min="0" max="10"
              value={uiState.blurLevel}
              onChange={(e) => setUiState({ ...uiState, blurLevel: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </div>
      </div>
      
      <div className="mt-6 text-center">
         <p className="text-xs text-gray-400">Updates previews instantly below</p>
      </div>
    </div>
  );
}