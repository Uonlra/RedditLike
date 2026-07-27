import { useMemo } from "react";
import type { AppEChartsOption } from "../../lib/echarts";
import {
  chartSeriesColors,
  lightChartTheme,
} from "../../lib/echarts-theme";
import Chart from "./Chart";

/**
 * Day 17 — 柱状图 Demo：只构造 option，渲染交给通用 Chart。
 */
const DemoBarChart = () => {
  const option = useMemo<AppEChartsOption>(
    () => ({
      color: [...lightChartTheme.color],
      backgroundColor: lightChartTheme.backgroundColor,
      title: {
        text: "本周发帖量（演示数据）",
        left: "center",
        textStyle: {
          color: lightChartTheme.title.textStyle.color,
          fontWeight: lightChartTheme.title.textStyle.fontWeight,
          fontSize: 16,
        },
      },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: lightChartTheme.tooltip.backgroundColor,
        borderColor: lightChartTheme.tooltip.borderColor,
        borderWidth: lightChartTheme.tooltip.borderWidth,
        textStyle: { ...lightChartTheme.tooltip.textStyle },
      },
      grid: {
        left: 40,
        right: 24,
        top: 56,
        bottom: 32,
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
        axisLine: { ...lightChartTheme.categoryAxis.axisLine },
        axisLabel: { ...lightChartTheme.categoryAxis.axisLabel },
        axisTick: { alignWithLabel: true },
      },
      yAxis: {
        type: "value",
        minInterval: 1,
        axisLine: { ...lightChartTheme.valueAxis.axisLine },
        axisLabel: { ...lightChartTheme.valueAxis.axisLabel },
        splitLine: { ...lightChartTheme.valueAxis.splitLine },
      },
      series: [
        {
          name: "发帖数",
          type: "bar",
          data: [4, 7, 5, 9, 6, 12, 8],
          barMaxWidth: 36,
          itemStyle: {
            borderRadius: [4, 4, 0, 0],
            color: chartSeriesColors.accent,
          },
          emphasis: {
            itemStyle: { color: chartSeriesColors.accentHover },
          },
        },
      ],
    }),
    [],
  );

  return (
    <Chart
      option={option}
      height={320}
      onEvents={{
        click: (params) => {
          if (import.meta.env.DEV) {
            console.log("[DemoBarChart] click", params);
          }
        },
      }}
    />
  );
};

export default DemoBarChart;
