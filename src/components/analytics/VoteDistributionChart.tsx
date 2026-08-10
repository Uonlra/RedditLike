import { useQuery } from "convex/react";
import { useMemo } from "react";
import { api } from "../../../convex/_generated/api";
import type { AppEChartsOption } from "../../lib/echarts";
import { chartSeriesColors, lightChartTheme } from "../../lib/echarts-theme";
import Chart from "../charts/Chart";
import { Skeleton } from "../ui/skeleton";

const VoteDistributionChart = () => {
  const overview = useQuery(api.analytics.getOverview, {});

  const option = useMemo<AppEChartsOption | null>(() => {
    if (!overview || overview.votes === 0) return null;

    return {
      animation: false,
      tooltip: {
        trigger: "item",
        formatter: "{b}: {c} ({d}%)",
        backgroundColor: lightChartTheme.tooltip.backgroundColor,
        borderColor: lightChartTheme.tooltip.borderColor,
        textStyle: { color: "#111827", fontSize: 12 },
      },
      legend: {
        bottom: 0,
        textStyle: { color: "#6b7280", fontSize: 11 },
      },
      series: [
        {
          name: "投票分布",
          type: "pie",
          radius: ["45%", "72%"],
          center: ["50%", "44%"],
          avoidLabelOverlap: true,
          itemStyle: { borderColor: "#ffffff", borderWidth: 2 },
          label: { show: false },
          data: [
            {
              name: "赞同",
              value: overview.upvotes,
              itemStyle: { color: chartSeriesColors.upvote },
            },
            {
              name: "反对",
              value: overview.downvotes,
              itemStyle: { color: chartSeriesColors.downvote },
            },
          ],
        },
      ],
    };
  }, [overview]);

  if (overview === undefined) {
    return <Skeleton className="h-[260px] w-full rounded-xs bg-gray-100" />;
  }

  if (!option) {
    return (
      <div className="grid h-[260px] place-items-center text-sm text-gray-500">
        暂无投票数据
      </div>
    );
  }

  return <Chart option={option} height={260} />;
};

export default VoteDistributionChart;
