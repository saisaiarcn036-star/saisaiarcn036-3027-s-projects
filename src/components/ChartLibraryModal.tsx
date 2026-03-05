import React, { useState, useEffect } from 'react';
import { FolderOpen, X, Trash2, Save, Clock } from 'lucide-react';
import { SavedChart } from '../types';

interface ChartLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCode: string;
  currentThemeId: string;
  currentOffsets: Record<string, [number, number]>;
  onLoad: (chart: SavedChart) => void;
}

export const ChartLibraryModal: React.FC<ChartLibraryModalProps> = ({ 
  isOpen, onClose, currentCode, currentThemeId, currentOffsets, onLoad 
}) => {
  const [savedCharts, setSavedCharts] = useState<SavedChart[]>([]);
  const [saveName, setSaveName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadFromStorage();
    }
  }, [isOpen]);

  const loadFromStorage = () => {
    try {
      const stored = localStorage.getItem('chart_library');
      if (stored) {
        setSavedCharts(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load charts', e);
    }
  };

  const saveToStorage = (charts: SavedChart[]) => {
    try {
      localStorage.setItem('chart_library', JSON.stringify(charts));
      setSavedCharts(charts);
    } catch (e) {
      console.error('Failed to save charts', e);
    }
  };

  const handleSave = () => {
    if (!saveName.trim()) return;
    
    const newChart: SavedChart = {
      id: Date.now().toString(),
      name: saveName.trim(),
      timestamp: Date.now(),
      code: currentCode,
      themeId: currentThemeId,
      offsets: currentOffsets
    };

    // Keep only the latest 30 charts
    const updatedCharts = [newChart, ...savedCharts].slice(0, 30);
    saveToStorage(updatedCharts);
    
    setSaveName('');
    setIsSaving(false);
  };

  const handleDelete = (id: string) => {
    const updatedCharts = savedCharts.filter(c => c.id !== id);
    saveToStorage(updatedCharts);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="flex justify-between items-center p-5 border-b border-slate-100 shrink-0">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-indigo-500" />
            我的图表库
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row h-full overflow-hidden">
          {/* Left: Save Current */}
          <div className="w-full md:w-1/3 bg-slate-50 p-5 border-b md:border-b-0 md:border-r border-slate-200 shrink-0">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
              <Save className="w-4 h-4" />
              保存当前图表
            </h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">图表名称</label>
                <input 
                  type="text" 
                  value={saveName}
                  onChange={(e) => setSaveName(e.target.value)}
                  placeholder="例如：2023 Q4 销售大盘"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 outline-none transition-all"
                />
              </div>
              <button 
                onClick={handleSave}
                disabled={!saveName.trim()}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-bold rounded-lg transition-colors"
              >
                保存到图表库
              </button>
              <p className="text-xs text-slate-400 text-center mt-2">
                最多保存 30 个图表，保存在本地浏览器中
              </p>
            </div>
          </div>

          {/* Right: Library List */}
          <div className="w-full md:w-2/3 p-5 overflow-y-auto bg-white">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              历史记录 ({savedCharts.length}/30)
            </h3>

            {savedCharts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-slate-400">
                <FolderOpen className="w-12 h-12 mb-3 opacity-20" />
                <p className="text-sm">图表库空空如也</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {savedCharts.map(chart => (
                  <div key={chart.id} className="group border border-slate-200 rounded-xl p-4 hover:border-indigo-300 hover:shadow-md transition-all bg-white relative">
                    <h4 className="font-bold text-slate-800 text-sm truncate pr-8" title={chart.name}>
                      {chart.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {new Date(chart.timestamp).toLocaleString()}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button 
                        onClick={() => {
                          onLoad(chart);
                          onClose();
                        }}
                        className="flex-1 py-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 text-xs font-bold rounded-md transition-colors"
                      >
                        加载此图表
                      </button>
                    </div>
                    <button 
                      onClick={() => handleDelete(chart.id)}
                      className="absolute top-3 right-3 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                      title="删除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
