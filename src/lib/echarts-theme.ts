/**
 * 图表浅色主题：与 Navbar / 卡片 / light-surface 一致。
 * 用法：echarts.init(el, undefined, ...) 后 chart.setOption，
 * 或在 option 中展开 ...lightChartTheme 的字段。
 */
export const lightChartTheme = {
  backgroundColor: "transparent",
  textStyle: {
    color: "#374151",
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
  },
  title: {
    textStyle: {
      color: "#111827",
      fontWeight: 600 as const,
    },
    subtextStyle: {
      color: "#6b7280",
    },
  },
  legend: {
    textStyle: {
      color: "#4b5563",
    },
  },
  tooltip: {
    backgroundColor: "#ffffff",
    borderColor: "#e5e7eb",
    borderWidth: 1,
    textStyle: {
      color: "#111827",
    },
  },
  categoryAxis: {
    axisLine: { lineStyle: { color: "#d1d5db" } },
    axisTick: { lineStyle: { color: "#d1d5db" } },
    axisLabel: { color: "#6b7280" },
    splitLine: { lineStyle: { color: "#e5e7eb" } },
  },
  valueAxis: {
    axisLine: { show: false },
    axisLabel: { color: "#6b7280" },
    splitLine: { lineStyle: { color: "#e5e7eb", type: "dashed" as const } },
  },
  color: ["#5e6ad2", "#d9825f", "#7895e8", "#34a853", "#8a8f98"],
} as const;

/** 业务图表常用系列色（对应产品 token） */
export const chartSeriesColors = {
  accent: "#5e6ad2",
  accentHover: "#828fff",
  upvote: "#d9825f",
  downvote: "#7895e8",
  success: "#34a853",
  muted: "#8a8f98",
} as const;
