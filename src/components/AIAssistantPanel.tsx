import React, { useState, useRef } from 'react';
import { Sparkles, Upload, X, Loader2, CheckCircle2, Edit3, Image as ImageIcon } from 'lucide-react';
import { ChatMessage } from '../types';
import { processChartRequest } from '../services/geminiService';

interface AIAssistantPanelProps {
  currentCode: string;
  onUpdateChart: (newCode: string) => void;
  onComplete: () => void;
}

export const AIAssistantPanel: React.FC<AIAssistantPanelProps> = ({ currentCode, onUpdateChart, onComplete }) => {
  const [phase, setPhase] = useState<'input' | 'loading' | 'review'>('input');
  const [input, setInput] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [reasoning, setReasoning] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (selectedFile: File) => {
    if (!selectedFile.type.startsWith('image/')) {
      setError('请上传图片文件');
      return;
    }
    setError(null);
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleGenerate = async () => {
    if (!input.trim() && !file) {
      setError('请提供图片或文字说明');
      return;
    }

    setPhase('loading');
    setError(null);

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      imageUrl: previewUrl || undefined
    };

    const currentHistory = [...history];

    try {
      const response = await processChartRequest(
        currentHistory,
        userMessage.text,
        userMessage.imageUrl || null,
        file?.type || null,
        currentCode
      );

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: response.reasoning
      };

      setHistory([...currentHistory, userMessage, assistantMessage]);
      setReasoning(response.reasoning);
      
      if (response.chartCode) {
        onUpdateChart(response.chartCode);
      }

      setPhase('review');
      setInput('');
      setFile(null);
      setPreviewUrl(null);
    } catch (err: any) {
      setError(err.message || '生成失败，请重试');
      setPhase('input');
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-xl border border-white/40 shadow-xl rounded-3xl p-6 mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          <h3 className="text-lg font-bold text-slate-800">AI 图表助手</h3>
        </div>
        {phase === 'input' && (
          <button onClick={onComplete} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {phase === 'input' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            {/* Image Upload Area */}
            <div className="w-full sm:w-32 shrink-0">
              {!previewUrl ? (
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-32 sm:h-24 rounded-xl border-2 border-dashed border-slate-300 hover:border-indigo-400 hover:bg-indigo-50 flex flex-col items-center justify-center text-slate-500 transition-colors"
                >
                  <ImageIcon className="w-6 h-6 mb-2 sm:mb-1" />
                  <span className="text-sm sm:text-xs font-medium">上传图片</span>
                </button>
              ) : (
                <div className="relative w-full h-32 sm:w-32 sm:h-24 rounded-xl border border-slate-200 overflow-hidden group">
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    onClick={() => { setFile(null); setPreviewUrl(null); }}
                    className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])} 
              />
            </div>

            {/* Text Input */}
            <div className="flex-grow w-full">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={history.length === 0 ? "描述你的需求，例如：提取图片中的数据做成折线图，或者修改当前图表的标题..." : "追加你的修改需求，例如：把柱状图改成折线图，或者把第一项数据改成 5000..."}
                className="w-full h-32 sm:h-24 p-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none resize-none text-sm transition-all bg-white/50"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
              {error}
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button 
              onClick={handleGenerate}
              disabled={!input.trim() && !file}
              className="px-8 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-bold rounded-xl shadow-md shadow-indigo-200 transition-transform active:scale-95 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
            >
              <Sparkles className="w-4 h-4" />
              {history.length === 0 ? '开始生成' : '提交修改'}
            </button>
          </div>
        </div>
      )}

      {phase === 'loading' && (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
          <p className="text-slate-600 font-medium text-lg">AI 正在思考并制作图表大纲...</p>
          <p className="text-slate-400 text-sm">这可能需要几秒钟时间</p>
        </div>
      )}

      {phase === 'review' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
            <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              AI 思考结果与作图大纲
            </h4>
            <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
              {reasoning}
            </div>
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <button 
              onClick={() => setPhase('input')}
              className="px-8 py-3 bg-white border-2 border-indigo-100 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 text-sm font-bold rounded-xl transition-all flex items-center gap-2 shadow-sm"
            >
              <Edit3 className="w-4 h-4" />
              修改图表
            </button>
            <button 
              onClick={onComplete}
              className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-emerald-200 transition-transform active:scale-95 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              保留图表
            </button>
          </div>
        </div>
      )}
    </div>
  );
};;
