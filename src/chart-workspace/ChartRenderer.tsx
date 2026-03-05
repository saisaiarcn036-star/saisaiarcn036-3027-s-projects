import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { ChartTheme } from '../types';

interface ChartRendererProps {
  code: string;
  theme: ChartTheme;
  offsets: Record<string, [number, number]>;
  onPointClick: (seriesIndex: number, dataIndex: number, seriesName: string, categoryName: string, currentOffset: [number, number]) => void;
  chartRef: React.MutableRefObject<echarts.ECharts | null>;
}

export const ChartRenderer: React.FC<ChartRendererProps> = ({ code, theme, offsets, onPointClick, chartRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const offsetsRef = useRef(offsets);
  const onPointClickRef = useRef(onPointClick);

  useEffect(() => {
    offsetsRef.current = offsets;
    onPointClickRef.current = onPointClick;
  }, [offsets, onPointClick]);

  useEffect(() => {
    if (!containerRef.current) return;

    if (!chartRef.current) {
      chartRef.current = echarts.init(containerRef.current);
      
      chartRef.current.on('click', (params: any) => {
        if (params.componentType === 'series') {
          const seriesIndex = params.seriesIndex;
          const dataIndex = params.dataIndex;
          const seriesName = params.seriesName;
          const categoryName = params.name ? params.name.replace(/\n/g, ' ') : '';
          
          const key = `${seriesIndex}-${dataIndex}`;
          const currentOffset = offsetsRef.current[key] || [0, 0];
          
          onPointClickRef.current(seriesIndex, dataIndex, seriesName, categoryName, currentOffset);
        }
      });
    }

    const chart = chartRef.current;

    const getGradientVertical = (colorStart: string, colorEnd: string) => {
      return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: colorStart },
        { offset: 1, color: colorEnd }
      ]);
    };

    try {
      // Evaluate the code to get the option object
      // We provide 'echarts' and 'theme' as available variables in the scope if needed
      const getOption = new Function('echarts', 'theme', 'getGradientVertical', `return ${code}`);
      const baseOption = getOption(echarts, theme, getGradientVertical);

      // Apply theme colors and styles if the AI didn't specify them
      if (!baseOption.color && theme.colors) {
        baseOption.color = theme.colors.map(c => theme.isSolid ? c[0] : getGradientVertical(c[0], c[1]));
      }

      // Automatically apply theme text colors
      if (!baseOption.textStyle) baseOption.textStyle = {};
      baseOption.textStyle.color = theme.textColor;

      if (baseOption.legend && !baseOption.legend.textStyle) {
        baseOption.legend.textStyle = { color: theme.textColor };
      } else if (baseOption.legend && baseOption.legend.textStyle) {
        baseOption.legend.textStyle.color = theme.textColor;
      }

      if (baseOption.xAxis) {
        const xAxes = Array.isArray(baseOption.xAxis) ? baseOption.xAxis : [baseOption.xAxis];
        xAxes.forEach((x: any) => {
          if (!x.axisLine) x.axisLine = { lineStyle: {} };
          if (!x.axisLine.lineStyle) x.axisLine.lineStyle = {};
          x.axisLine.lineStyle.color = theme.axisColor;
          
          if (!x.axisLabel) x.axisLabel = {};
          x.axisLabel.color = theme.textColor;
        });
      }

      if (baseOption.yAxis) {
        const yAxes = Array.isArray(baseOption.yAxis) ? baseOption.yAxis : [baseOption.yAxis];
        yAxes.forEach((y: any, i: number) => {
          if (!y.nameTextStyle) y.nameTextStyle = {};
          y.nameTextStyle.color = theme.textColor;
          
          if (!y.axisLabel) y.axisLabel = {};
          y.axisLabel.color = theme.textColor;

          if (y.splitLine && y.splitLine.show !== false) {
            if (!y.splitLine.lineStyle) y.splitLine.lineStyle = {};
            y.splitLine.lineStyle.color = theme.splitLineColor;
          }
        });
      }

      // Apply offsets to the option
      if (baseOption.series) {
        baseOption.series.forEach((s: any, sIdx: number) => {
          // Apply theme colors to series if needed
          const colorPair = theme.colors[sIdx % theme.colors.length];
          
          if (!s.itemStyle) s.itemStyle = {};
          if (s.type === 'bar' && !s.itemStyle.color) {
             s.itemStyle.color = theme.isSolid ? colorPair[0] : getGradientVertical(colorPair[0], colorPair[1]);
          }
          if (s.type === 'line' && !s.itemStyle.color) {
             s.itemStyle.color = colorPair[0];
          }

          if (s.label && s.label.show) {
             if (!s.label.color) s.label.color = s.type === 'line' ? colorPair[0] : colorPair[1];
             if (s.type === 'line' && !s.label.backgroundColor) s.label.backgroundColor = theme.panelBackground;
             if (s.type === 'line' && !s.label.borderColor) s.label.borderColor = colorPair[0];
          }

          if (s.data) {
            s.data = s.data.map((val: any, dIdx: number) => {
              const key = `${sIdx}-${dIdx}`;
              const offset = offsetsRef.current[key];
              
              const isObj = typeof val === 'object' && val !== null && !Array.isArray(val);
              const actualVal = isObj ? val.value : val;
              
              if (offset) {
                return {
                  ...(isObj ? val : { value: actualVal }),
                  label: {
                    ...(isObj && val.label ? val.label : {}),
                    show: true,
                    offset: offset
                  }
                };
              }
              return val;
            });
          }
        });
      }

      chart.setOption(baseOption, true);
    } catch (err) {
      console.error("Failed to render chart from code:", err);
    }

    const handleResize = () => chart.resize();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [code, theme, offsets]);

  return <div ref={containerRef} className="w-full h-full min-h-[500px]" />;
};
