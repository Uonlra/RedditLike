import { useQuery } from "convex/react";
import { useMemo } from "react";
import { api } from "../../../convex/_generated/api";
import type { Id } from "../../../convex/_generated/dataModel";
import type { AppEChartsOption } from "../../lib/echarts";
import {
  chartSeriesColors,
  lightChartTheme,
} from "../../lib/echarts-theme";
import { Skeleton } from "../ui/skeleton";
import Chart from "./Chart";

interface SubredditActivityChartProps {
  subredditId: Id<"subreddits">;
}

const SubredditActivityChart = ({
  subredditId,
}: SubredditActivityChartProps) => {
  const timeline = useQuery(api.subreddit.getActivityTimeline, {
    subredditId,
    days: 30,
  });

  const option = useMemo<AppEChartsOption | null>(() => {
    if (!timeline || timeline.length === 0) return null;

    const dates = timeline.map((d) => d.date);
    const counts = timeline.map((d) => d.postCount);

    return {
      color: [chartSeriesColors.accent],
      backgroundColor: "transparent",
      animation: false,
      grid: {
        left: 8,
        right: 8,
        top: 12,
        bottom: 4,
        containLabel: true,
      },
      tooltip: {
        trigger: "axis",
        backgroundColor: lightChartTheme.tooltip.backgroundColor,
        borderColor: lightChartTheme.tooltip.borderColor,
        borderWidth: lightChartTheme.tooltip.borderWidth,
        textStyle: { ...lightChartTheme.tooltip.textStyle, fontSize: 12 },
        valueFormatter: (value) => `${value ?? 0} 篇`,
      },
      xAxis: {
        type: "category",
        data: dates,
        boundaryGap: false,
        axisLine: { lineStyle: { color: "#e5e7eb" } },
        axisTick: { show: false },
        axisLabel: {
          color: "#6b7280",
          fontSize: 10,
          hideOverlap: true,
          formatter: (value: string) => {
            // yyyy-mm-dd → mm-dd
            const parts = value.split("-");
            return parts.length === 3 ? `${parts[1]}-${parts[2]}` : value;
          },
        },
      },
      yAxis: {
        type: "value",
        minInterval: 1,
        axisLine: { show: false },
        axisLabel: { color: "#6b7280", fontSize: 10 },
        splitLine: {
          lineStyle: { color: "#f3f4f6", type: "dashed" },
        },
      },
      series: [
        {
          name: "发帖数",
          type: "line",
          data: counts,
          smooth: true,
          showSymbol: false,
          lineStyle: {
            color: chartSeriesColors.accent,
            width: 2,
          },
          itemStyle: { color: chartSeriesColors.accent },
          areaStyle: {
            color: "rgba(94, 106, 210, 0.15)",
          },
        },
      ],
    };
  }, [timeline]);

  if (timeline === undefined) {
    return (
      <div className="px-4 pb-4">
        <div className="mb-2 text-[13px] font-semibold text-gray-900">
          近 30 天发帖
        </div>
        <Skeleton className="h-[120px] w-full rounded-xs bg-gray-100" />
      </div>
    );
  }

  const totalInRange = timeline.reduce((sum, d) => sum + d.postCount, 0);

  if (totalInRange === 0 || !option) {
    return (
      <div className="border-t border-gray-200 px-4 py-3">
        <div className="mb-2 text-[13px] font-semibold text-gray-900">
          近 30 天发帖
        </div>
        <p className="m-0 py-6 text-center text-xs text-gray-500">
          近 30 天暂无发帖
        </p>
      </div>
    );
  }

  return (
    <div className="border-t border-gray-200 px-4 py-3">
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <h3 className="m-0 text-[13px] font-semibold text-gray-900">
          近 30 天发帖
        </h3>
        <span className="text-[11px] text-gray-500">{totalInRange} 篇</span>
      </div>
      <Chart option={option} height={120} className="w-full" />
    </div>
  );
};

export default SubredditActivityChart;
