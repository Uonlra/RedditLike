import { useQuery } from "convex/react";
import { useMemo } from "react";
import { api } from "../../../convex/_generated/api";
import type { AppEChartsOption } from "../../lib/echarts";
import { chartSeriesColors, lightChartTheme } from "../../lib/echarts-theme";
import Chart from "../charts/Chart";
import { Skeleton } from "../ui/skeleton";

const PostsTimelineChart = () => {
  const timeline = useQuery(api.analytics.getPostsTimeline, { days: 30 });

  const option = useMemo<AppEChartsOption | null>(() => {
    if (!timeline) return null;

    return {
      animation: false,
      tooltip: {
        trigger: "axis",
        backgroundColor: lightChartTheme.tooltip.backgroundColor,
        borderColor: lightChartTheme.tooltip.borderColor,
        borderWidth: 1,
        textStyle: { color: "#111827", fontSize: 12 },
      },
      grid: { left: 36, right: 16, top: 16, bottom: 28, containLabel: true },
      xAxis: {
        type: "category",
        data: timeline.map((item) => item.date.slice(5)),
        boundaryGap: false,
        axisLine: { lineStyle: { color: "#d1d5db" } },
        axisLabel: { color: "#6b7280", fontSize: 10 },
      },
      yAxis: {
        type: "value",
        minInterval: 1,
        axisLine: { show: false },
        axisLabel: { color: "#6b7280", fontSize: 10 },
        splitLine: { lineStyle: { color: "#e5e7eb", type: "dashed" } },
      },
      series: [
        {
          name: "帖子数",
          type: "line",
          data: timeline.map((item) => item.postCount),
          smooth: true,
          showSymbol: false,
          lineStyle: { color: chartSeriesColors.accent, width: 2 },
          itemStyle: { color: chartSeriesColors.accent },
          areaStyle: { color: "rgba(94, 106, 210, 0.14)" },
        },
      ],
    };
  }, [timeline]);

  if (timeline === undefined) {
    return <Skeleton className="h-[260px] w-full rounded-xs bg-gray-100" />;
  }

  if (!option || timeline.every((item) => item.postCount === 0)) {
    return (
      <div className="grid h-[260px] place-items-center text-sm text-gray-500">
        最近 30 天暂无帖子
      </div>
    );
  }

  return <Chart option={option} height={260} />;
};

export default PostsTimelineChart;
