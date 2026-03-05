export const defaultChartCode = `{
  backgroundColor: 'transparent',
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' }
  },
  legend: {
    data: ['点击量', '加购人数', 'ROI', 'CVR(%)', 'CTR(%)'],
    top: '2%',
    itemGap: 30,
    textStyle: { fontSize: 13, fontWeight: 'bold' }
  },
  grid: {
    left: '4%', right: '15%', top: '15%', bottom: '8%', containLabel: true
  },
  xAxis: {
    type: 'category', 
    data: ['品牌采购资源包\\n(天猫+京东)', '关键词搜索&卡位\\n(合计)', '兴趣人群推送\\n(合计)'],
    axisTick: { show: false },
    axisLabel: { fontSize: 13, fontWeight: 'bold', lineHeight: 20 }
  },
  yAxis: [
    { 
      type: 'value', name: '流量与加购 (人/次)', 
      splitLine: { lineStyle: { type: 'dashed' } },
      nameTextStyle: { padding: [0, 30, 0, 0] }
    },
    { 
      type: 'value', name: 'ROI', position: 'right',
      splitLine: { show: false },
      axisLabel: { fontWeight: 'bold' }
    },
    { 
      type: 'value', name: '转化比率 (%)', position: 'right', offset: 80,
      splitLine: { show: false },
      nameTextStyle: { padding: [0, 0, 0, 20] },
      axisLabel: { formatter: '{value}%', fontWeight: 'bold' } 
    }
  ],
  series: [
    {
      name: '点击量', type: 'bar', yAxisIndex: 0, barMaxWidth: 45,
      itemStyle: { borderRadius: [6,6,0,0] },
      label: { show: true, position: 'top', fontWeight: 'bold', formatter: (p) => p.value >= 10000 ? (p.value / 10000).toFixed(1) + '万' : p.value },
      data: [96530, 78680, 75324]
    },
    {
      name: '加购人数', type: 'bar', yAxisIndex: 0, barMaxWidth: 45,
      itemStyle: { borderRadius: [6,6,0,0] },
      label: { show: true, position: 'top', fontWeight: 'bold', formatter: (p) => p.value >= 10000 ? (p.value / 10000).toFixed(1) + '万' : p.value },
      data: [103400, 32075, 43627]
    },
    {
      name: 'ROI', type: 'bar', yAxisIndex: 1, barMaxWidth: 45,
      itemStyle: { borderRadius: [6,6,0,0] },
      label: { show: true, position: 'top', fontWeight: 'bold' },
      data: [9.39, 8.33, 10.20]
    },
    {
      name: 'CVR(%)', type: 'line', yAxisIndex: 2, smooth: true, symbolSize: 12,
      lineStyle: { width: 4 },
      label: { show: true, position: 'top', fontWeight: 'bold', formatter: '{c}' },
      data: [22.81, 8.27, 7.87]
    },
    {
      name: 'CTR(%)', type: 'line', yAxisIndex: 2, smooth: true, symbolSize: 12,
      lineStyle: { width: 4, type: 'dashed' },
      label: { show: true, position: 'bottom', fontWeight: 'bold', formatter: '{c}' },
      data: [18.03, 4.67, 1.42]
    }
  ]
}`;
