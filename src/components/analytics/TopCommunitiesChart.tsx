import { useQuery } from "convex/react";
import { useMemo } from "react";
import { api } from "../../../convex/_generated/api";
import type { AppEChartsOption } from "../../lib/echarts";
import { chartSeriesColors } from "../../lib/echarts-theme";
import Chart from "../charts/Chart";
import { Skeleton } from "../ui/skeleton";

const TopCommunitiesChart = () => {
  const communities = useQuery(api.analytics.getTopCommunities, { limit: 8 });
  const displayed = useMemo(
    () => [...(communities ?? [])].reverse(),
    [communities],
  );

  const option = useMemo<AppEChartsOption>(
    () => ({
      animation: false,
      grid: { left: 12, right: 30, top: 8, bottom: 8, containLabel: true },
      tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
      xAxis: { type: "value", show: false, minInterval: 1 },
      yAxis: {
        type: "category",
        data: displayed.map((community) => `r/${community.name}`),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: "#4b5563", fontSize: 11 },
      },
      series: [
        {
          name: "帖子数",
          type: "bar",
          data: displayed.map((community) => community.postCount),
          barWidth: 12,
          itemStyle: {
            color: chartSeriesColors.accent,
            borderRadius: [0, 4, 4, 0],
          },
          label: {
            show: true,
            position: "right",
            color: "#6b7280",
            fontSize: 10,
          },
        },
      ],
    }),
    [displayed],
  );

  if (communities === undefined) {
    return <Skeleton className="h-[260px] w-full rounded-xs bg-gray-100" />;
  }

  if (communities.length === 0) {
    return (
      <div className="grid h-[260px] place-items-center text-sm text-gray-500">
        暂无社区数据
      </div>
    );
  }

  return <Chart option={option} height={260} />;
};

export default TopCommunitiesChart;
