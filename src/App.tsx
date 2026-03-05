import React, { useState, useRef } from 'react';
import { ChartRenderer } from './chart-workspace/ChartRenderer';
import { defaultChartCode } from './chart-workspace/defaultChartCode';
import { Tuner } from './components/Tuner';
import { AIAssistantPanel } from './components/AIAssistantPanel';
import { ExportModal } from './components/ExportModal';
import { ChartLibraryModal } from './components/ChartLibraryModal';
import { themes } from './theme';
import { TunerState, SavedChart } from './types';
import { Download, Sparkles, Palette, FolderOpen } from 'lucide-react';
import * as echarts from 'echarts';

export default function App() {
  const [chartCode, setChartCode] = useState<string>(defaultChartCode);
  const [themeId, setThemeId] = useState<string>(themes[0].id);
  const [offsets, setOffsets] = useState<Record<string, [number, number]>>({
    '3-0': [35, -5], '3-1': [35, -5], '3-2': [35, -5],
    '4-0': [35, 5], '4-1': [35, 5], '4-2': [35, 5],
  });
  
  const [tunerState, setTunerState] = useState<TunerState>({
    visible: false,
    seriesIndex: -1,
    dataIndex: -1,
    seriesName: '',
    categoryName: '',
    x: 0,
    y: 0
  });

  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  
  const chartRef = useRef<echarts.ECharts | null>(null);

  const activeTheme = themes.find(t => t.id === themeId) || themes[0];

  const handlePointClick = (seriesIndex: number, dataIndex: number, seriesName: string, categoryName: string, currentOffset: [number, number]) => {
    setTunerState({
      visible: true,
      seriesIndex,
      dataIndex,
      seriesName,
      categoryName,
      x: currentOffset[0],
      y: currentOffset[1]
    });
  };

  const handleTunerChange = (x: number, y: number) => {
    setTunerState(prev => ({ ...prev, x, y }));
    setOffsets(prev => ({
      ...prev,
      [`${tunerState.seriesIndex}-${tunerState.dataIndex}`]: [x, y]
    }));
  };

  const handleExport = (pixelRatio: number, backgroundColor: string) => {
    if (!chartRef.current) return;
    
    const isGradient = backgroundColor.includes('gradient');
    const finalBg = isGradient ? '#ffffff' : backgroundColor;

    const imgData = chartRef.current.getDataURL({
      type: 'png',
      pixelRatio,
      backgroundColor: finalBg
    });
    
    const link = document.createElement('a');
    link.href = imgData;
    link.download = `图表导出.png`;
    link.click();
  };

  const handleDataSuccess = (newCode: string) => {
    setChartCode(newCode);
    setOffsets({});
    setTunerState(prev => ({ ...prev, visible: false }));
  };

  const handleLoadChart = (chart: SavedChart) => {
    setChartCode(chart.code);
    setThemeId(chart.themeId);
    setOffsets(chart.offsets);
    setTunerState(prev => ({ ...prev, visible: false }));
  };

  return (
    <div 
      className="min-h-screen flex flex-col p-4 md:p-6 transition-all duration-500 font-sans"
      style={{ background: activeTheme.backgroundColor }}
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 px-2 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight" style={{ color: activeTheme.textColor }}>
            智能数据看板
          </h1>
          <p className="mt-2 text-sm flex items-center gap-2 font-medium opacity-80" style={{ color: activeTheme.textColor }}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            点击图表中的柱子或折线点，即可自由微调数字位置
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Theme Selector */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 rounded-xl text-sm font-bold shadow-sm transition-all" style={{ color: activeTheme.textColor }}>
              <Palette className="w-4 h-4" />
              {activeTheme.name}
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
              {themes.map(theme => (
                <button
                  key={theme.id}
                  onClick={() => setThemeId(theme.id)}
                  className={`w-full text-left px-4 py-3 text-sm font-medium hover:bg-slate-50 transition-colors ${themeId === theme.id ? 'text-indigo-600 bg-indigo-50/50' : 'text-slate-700'}`}
                >
                  {theme.name}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setIsLibraryOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white/80 hover:bg-white text-indigo-600 border border-white rounded-xl text-sm font-bold shadow-sm transition-all"
          >
            <FolderOpen className="w-4 h-4" />
            图表库
          </button>

          <button 
            onClick={() => setIsAIPanelOpen(true)}
            disabled={isAIPanelOpen}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all ${
              isAIPanelOpen 
                ? 'bg-indigo-100 text-indigo-400 border border-indigo-200 cursor-not-allowed' 
                : 'bg-white/80 hover:bg-white text-indigo-600 border border-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            AI 读图生成
          </button>

          <button 
            onClick={() => setIsExportOpen(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-200/50 transition-transform active:scale-95"
          >
            <Download className="w-4 h-4" />
            导出图表
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col gap-4">
        {/* Chart Area */}
        <div 
          className={`relative flex-grow min-h-[500px] ${activeTheme.panelBorder} ${activeTheme.panelShadow} rounded-3xl p-4 overflow-hidden backdrop-blur-xl transition-colors duration-500`}
          style={{ backgroundColor: activeTheme.panelBackground }}
        >
          <ChartRenderer 
            code={chartCode} 
            theme={activeTheme} 
            offsets={offsets} 
            onPointClick={handlePointClick}
            chartRef={chartRef}
          />

          <Tuner 
            state={tunerState} 
            onClose={() => setTunerState(prev => ({ ...prev, visible: false }))} 
            onChange={handleTunerChange} 
          />
        </div>

        {/* AI Assistant Panel */}
        {isAIPanelOpen && (
          <AIAssistantPanel 
            currentCode={chartCode}
            onUpdateChart={handleDataSuccess}
            onComplete={() => setIsAIPanelOpen(false)}
          />
        )}
      </div>

      <ChartLibraryModal 
        isOpen={isLibraryOpen} 
        onClose={() => setIsLibraryOpen(false)} 
        currentCode={chartCode}
        currentThemeId={themeId}
        currentOffsets={offsets}
        onLoad={handleLoadChart}
      />

      <ExportModal 
        isOpen={isExportOpen} 
        onClose={() => setIsExportOpen(false)} 
        onExport={handleExport}
        defaultBackground={activeTheme.backgroundColor}
      />
    </div>
  );
}
