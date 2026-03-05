export interface TunerState {
  visible: boolean;
  seriesIndex: number;
  dataIndex: number;
  seriesName: string;
  categoryName: string;
  x: number;
  y: number;
}

export interface ChartTheme {
  id: string;
  name: string;
  backgroundColor: string;
  panelBackground: string;
  panelBorder: string;
  panelShadow: string;
  textColor: string;
  axisColor: string;
  splitLineColor: string;
  colors: string[][]; // [start, end] for gradients
  isSolid?: boolean;
}

export interface SavedChart {
  id: string;
  name: string;
  timestamp: number;
  code: string;
  themeId: string;
  offsets: Record<string, [number, number]>;
}

export interface AIResponse {
  reasoning: string;
  chartCode: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  imageUrl?: string;
  isError?: boolean;
}
