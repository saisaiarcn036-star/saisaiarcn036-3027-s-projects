import { ChartTheme } from './types';

export const themes: ChartTheme[] = [
  {
    id: 'glass',
    name: '琉璃质感 (默认)',
    backgroundColor: 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 50%, #f3e8ff 100%)',
    panelBackground: 'rgba(255, 255, 255, 0.7)',
    panelBorder: 'border-white/40',
    panelShadow: 'shadow-[inset_0_2px_20px_rgba(255,255,255,0.3)]',
    textColor: '#475569',
    axisColor: '#cbd5e1',
    splitLineColor: '#e2e8f0',
    colors: [
      ['#0ea5e9', '#38bdf8'], // Blue
      ['#3b82f6', '#818cf8'], // Indigo
      ['#f59e0b', '#fcd34d'], // Amber
      ['#a855f7', '#c084fc'], // Purple
      ['#10b981', '#34d399'], // Emerald
    ]
  },
  {
    id: 'business-light',
    name: '商务纯净 (浅色)',
    backgroundColor: '#f8fafc',
    panelBackground: '#ffffff',
    panelBorder: 'border-slate-200',
    panelShadow: 'shadow-sm',
    textColor: '#334155',
    axisColor: '#cbd5e1',
    splitLineColor: '#f1f5f9',
    isSolid: true,
    colors: [
      ['#2563eb', '#2563eb'], // Solid Blue
      ['#0f172a', '#0f172a'], // Solid Slate
      ['#059669', '#059669'], // Solid Emerald
      ['#ea580c', '#ea580c'], // Solid Orange
      ['#7c3aed', '#7c3aed'], // Solid Violet
    ]
  },
  {
    id: 'business-dark',
    name: '商务沉稳 (深色)',
    backgroundColor: '#0f172a',
    panelBackground: '#1e293b',
    panelBorder: 'border-slate-700',
    panelShadow: 'shadow-lg',
    textColor: '#e2e8f0',
    axisColor: '#475569',
    splitLineColor: '#334155',
    isSolid: true,
    colors: [
      ['#3b82f6', '#3b82f6'],
      ['#94a3b8', '#94a3b8'],
      ['#10b981', '#10b981'],
      ['#f59e0b', '#f59e0b'],
      ['#8b5cf6', '#8b5cf6'],
    ]
  },
  {
    id: 'minimalist',
    name: '极简黑白',
    backgroundColor: '#ffffff',
    panelBackground: '#ffffff',
    panelBorder: 'border-neutral-200',
    panelShadow: 'shadow-none',
    textColor: '#171717',
    axisColor: '#d4d4d8',
    splitLineColor: '#e5e5e5',
    isSolid: true,
    colors: [
      ['#404040', '#404040'],
      ['#171717', '#171717'],
      ['#a3a3a3', '#a3a3a3'],
      ['#262626', '#262626'],
      ['#525252', '#525252'],
    ]
  }
];
