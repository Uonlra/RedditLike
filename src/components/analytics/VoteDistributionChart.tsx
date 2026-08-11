import { useQuery } from "convex/react";
import { useMemo } from "react";
import { api } from "../../../convex/_generated/api";
import type { AppEChartsOption } from "../../lib/echarts";
import { chartSeriesColors, lightChartTheme } from "../../lib/echarts-theme";
import AnalyticsState from "./AnalyticsState";
import Chart from "../charts/Chart";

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
    return <AnalyticsState kind="loading" />;
  }

  if (!option) {
    return (
      <AnalyticsState kind="empty" message="暂无投票数据" />
    );
  }

  return <Chart option={option} height={260} />;
};

export default VoteDistributionChart;
