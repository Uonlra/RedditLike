import { useQuery } from "convex/react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../../convex/_generated/api";
import type { AppEChartsOption } from "../../lib/echarts";
import {
  chartSeriesColors,
  lightChartTheme,
} from "../../lib/echarts-theme";
import Chart from "./Chart";
import { Skeleton } from "../ui/skeleton";

const truncateTitle = (title: string, maxLength = 24) =>
  title.length > maxLength ? `${title.slice(0, maxLength)}…` : title;

const RankedPostsChart = () => {
  const navigate = useNavigate();
  const ranked = useQuery(api.leaderboard.getTopPosts, { limit: 10 });

  const displayedPosts = useMemo(() => [...(ranked ?? [])].reverse(), [ranked]);

  const option = useMemo<AppEChartsOption>(
    () => ({
      animationDuration: 300,
      grid: {
        left: 12,
        right: 48,
        top: 8,
        bottom: 8,
        containLabel: true,
      },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: lightChartTheme.tooltip.backgroundColor,
        borderColor: lightChartTheme.tooltip.borderColor,
        borderWidth: 1,
        textStyle: { color: "#111827", fontSize: 12 },
      },
      xAxis: {
        type: "value",
        show: false,
        minInterval: 1,
      },
      yAxis: {
        type: "category",
        data: displayedPosts.map(
          (post, index) =>
            `#${displayedPosts.length - index}  ${truncateTitle(post.title)}`,
        ),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          width: 250,
          overflow: "truncate",
          fontSize: 11,
          color: "#4b5563",
          margin: 10,
        },
      },
      series: [
        {
          name: "热度分",
          type: "bar",
          data: displayedPosts.map((post) => Math.max(post.score, 0)),
          barWidth: 12,
          itemStyle: {
            color: chartSeriesColors.accent,
            borderRadius: [0, 4, 4, 0],
          },
          emphasis: {
            itemStyle: { color: chartSeriesColors.accentHover },
          },
          label: {
            show: true,
            position: "right",
            color: "#6b7280",
            fontSize: 11,
          },
        },
      ],
    }),
    [displayedPosts],
  );

  if (ranked === undefined) {
    return (
      <section className="rounded-xs border border-gray-200 bg-white p-4 shadow-sm">
        <Skeleton className="mb-2 h-4 w-28 bg-gray-100" />
        <Skeleton className="h-[260px] w-full rounded-xs bg-gray-100" />
      </section>
    );
  }

  if (ranked.length === 0) {
    return (
      <section className="rounded-xs border border-gray-200 bg-white p-4 text-center text-sm text-gray-500 shadow-sm">
        暂无热门帖子
      </section>
    );
  }

  return (
    <section className="rounded-xs border border-gray-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h2 className="m-0 text-sm font-semibold text-gray-900">热门帖子排行</h2>
        <span className="text-[11px] text-gray-500">按净赞同分</span>
      </div>
      <Chart
        option={option}
        height={260}
        className="cursor-pointer"
        onEvents={{
          click: (params) => {
            const { dataIndex } = params as { dataIndex?: number };
            if (dataIndex == null) return;
            const post = displayedPosts[dataIndex];
            if (post) navigate(`/post/${post._id}`);
          },
        }}
      />
    </section>
  );
};

export default RankedPostsChart;
