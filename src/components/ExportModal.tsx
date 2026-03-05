import React, { useState } from 'react';
import { Download, X, Settings2 } from 'lucide-react';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (pixelRatio: number, backgroundColor: string) => void;
  defaultBackground: string;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, onExport, defaultBackground }) => {
  const [pixelRatio, setPixelRatio] = useState<number>(2);
  const [bgType, setBgType] = useState<'transparent' | 'white' | 'theme'>('white');

  if (!isOpen) return null;

  const handleExport = () => {
    let bgColor = 'transparent';
    if (bgType === 'white') bgColor = '#ffffff';
    if (bgType === 'theme') bgColor = defaultBackground;
    
    onExport(pixelRatio, bgColor);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden flex flex-col">
        <div className="flex justify-between items-center p-5 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-indigo-500" />
            导出设置
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">图片清晰度 (Pixel Ratio)</label>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setPixelRatio(ratio)}
                  className={`py-2 px-4 rounded-xl text-sm font-medium transition-all ${
                    pixelRatio === ratio
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {ratio}x
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-2">倍数越高，导出的图片越清晰，但文件也会更大。</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">背景颜色</label>
            <div className="space-y-2">
              <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
                <input 
                  type="radio" 
                  name="bgType" 
                  value="white" 
                  checked={bgType === 'white'} 
                  onChange={() => setBgType('white')}
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium text-slate-700">纯白背景 (推荐)</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
                <input 
                  type="radio" 
                  name="bgType" 
                  value="transparent" 
                  checked={bgType === 'transparent'} 
                  onChange={() => setBgType('transparent')}
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium text-slate-700">透明背景</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors">
                <input 
                  type="radio" 
                  name="bgType" 
                  value="theme" 
                  checked={bgType === 'theme'} 
                  onChange={() => setBgType('theme')}
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-sm font-medium text-slate-700">当前主题背景</span>
              </label>
            </div>
          </div>
        </div>

        <div className="p-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-800 transition-colors">
            取消
          </button>
          <button 
            onClick={handleExport}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-indigo-200 transition-transform active:scale-95 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            确认导出
          </button>
        </div>
      </div>
    </div>
  );
};
