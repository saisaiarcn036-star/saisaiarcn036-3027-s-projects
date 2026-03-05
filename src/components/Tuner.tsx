import React from 'react';
import { TunerState } from '../types';
import { X, SlidersHorizontal } from 'lucide-react';

interface TunerProps {
  state: TunerState;
  onClose: () => void;
  onChange: (x: number, y: number) => void;
}

export const Tuner: React.FC<TunerProps> = ({ state, onClose, onChange }) => {
  if (!state.visible) return null;

  return (
    <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md border border-white/90 shadow-2xl rounded-2xl p-5 w-72 z-50 transition-all duration-300">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-indigo-500" />
          数据位置微调器
        </h3>
        <button onClick={onClose} className="text-slate-400 hover:text-red-500 transition-colors">
          <X className="h-5 w-5" />
        </button>
      </div>
      
      <div className="bg-indigo-50 text-indigo-700 font-bold text-sm text-center py-2 rounded-lg mb-4 truncate px-2" title={`[${state.categoryName}] - ${state.seriesName}`}>
        [{state.categoryName}] - {state.seriesName}
      </div>

      <div className="mb-5">
        <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
          <span>左右偏移 (X)</span>
          <span className="text-indigo-600 w-8 text-right">{state.x}</span>
        </div>
        <input 
          type="range" 
          min="-120" 
          max="120" 
          value={state.x} 
          onChange={(e) => onChange(parseInt(e.target.value), state.y)}
          className="w-full accent-indigo-600" 
        />
      </div>
      
      <div className="mb-2">
        <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
          <span>上下偏移 (Y)</span>
          <span className="text-indigo-600 w-8 text-right">{state.y}</span>
        </div>
        <input 
          type="range" 
          min="-120" 
          max="120" 
          value={state.y} 
          onChange={(e) => onChange(state.x, parseInt(e.target.value))}
          className="w-full accent-indigo-600" 
        />
      </div>
    </div>
  );
};
