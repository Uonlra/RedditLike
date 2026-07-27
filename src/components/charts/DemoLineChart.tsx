import { useMemo } from "react";
import type { AppEChartsOption } from "../../lib/echarts";
import {
  chartSeriesColors,
  lightChartTheme,
} from "../../lib/echarts-theme";
import Chart from "./Chart";

/**
 * Day 17 — 折线图 Demo：只构造 option，渲染交给通用 Chart。
 */
const DemoLineChart = () => {
  const option = useMemo<AppEChartsOption>(
    () => ({
      color: [chartSeriesColors.upvote, chartSeriesColors.downvote],
      backgroundColor: lightChartTheme.backgroundColor,
      title: {
        text: "投票趋势（演示数据）",
        left: "center",
        textStyle: {
          color: lightChartTheme.title.textStyle.color,
          fontWeight: lightChartTheme.title.textStyle.fontWeight,
          fontSize: 16,
        },
      },
      tooltip: {
        trigger: "axis",
        backgroundColor: lightChartTheme.tooltip.backgroundColor,
        borderColor: lightChartTheme.tooltip.borderColor,
        borderWidth: lightChartTheme.tooltip.borderWidth,
        textStyle: { ...lightChartTheme.tooltip.textStyle },
      },
      legend: {
        top: 36,
        data: ["赞同", "反对"],
        textStyle: { ...lightChartTheme.legend.textStyle },
      },
      grid: {
        left: 40,
        right: 24,
        top: 72,
        bottom: 32,
        containLabel: true,
      },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
        axisLine: { ...lightChartTheme.categoryAxis.axisLine },
        axisLabel: { ...lightChartTheme.categoryAxis.axisLabel },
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
          name: "赞同",
          type: "line",
          smooth: true,
          data: [12, 18, 15, 22, 19, 28, 24],
          itemStyle: { color: chartSeriesColors.upvote },
          areaStyle: { color: "rgba(217, 130, 95, 0.12)" },
        },
        {
          name: "反对",
          type: "line",
          smooth: true,
          data: [4, 6, 5, 8, 7, 9, 6],
          itemStyle: { color: chartSeriesColors.downvote },
          areaStyle: { color: "rgba(120, 149, 232, 0.12)" },
        },
      ],
    }),
    [],
  );

  return <Chart option={option} height={320} />;
};

export default DemoLineChart;
