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

const truncateTitle = (title: string, maxLength = 16) =>
  title.length > maxLength ? `${title.slice(0, maxLength)}…` : title;

const RankedPostsChart = () => {
  const navigate = useNavigate();
  const ranked = useQuery(api.leaderboard.getTopPosts, { limit: 8 });

  const displayedPosts = useMemo(() => [...(ranked ?? [])].reverse(), [ranked]);

  const option = useMemo<AppEChartsOption>(
    () => ({
      animationDuration: 300,
      grid: {
        left: 4,
        right: 28,
        top: 4,
        bottom: 4,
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
        triggerEvent: true,
        data: displayedPosts.map((post) => truncateTitle(post.title)),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          width: 136,
          overflow: "truncate",
          fontSize: 10,
          color: "#4b5563",
          margin: 7,
          formatter: (value: string, index: number) =>
            `{rank|#${displayedPosts.length - index}}{title|${value}}`,
          rich: {
            rank: {
              width: 24,
              align: "left",
              color: "#9ca3af",
              fontSize: 10,
              fontWeight: 600,
            },
            title: {
              width: 108,
              align: "left",
              color: "#374151",
              fontSize: 11,
              fontWeight: 500,
            },
          },
        },
      },
      series: [
        {
          name: "赞同",
          type: "bar",
          data: displayedPosts.map((post) => post.upvotes),
          barWidth: 8,
          itemStyle: {
            color: chartSeriesColors.upvote,
            borderRadius: [0, 4, 4, 0],
          },
          emphasis: {
            itemStyle: { color: "#ff4500" },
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
    [displayedPosts],
  );

  if (ranked === undefined) {
    return (
      <section className="rounded-xs border border-gray-200 bg-white shadow-sm">
        <div className="flex min-h-10 items-center justify-between gap-2 border-b border-gray-200 px-3 py-2">
          <Skeleton className="h-3.5 w-24 bg-gray-100" />
          <Skeleton className="h-3 w-16 bg-gray-100" />
        </div>
        <div className="p-3">
          <Skeleton className="h-[220px] w-full rounded-xs bg-gray-100" />
        </div>
      </section>
    );
  }

  if (ranked.length === 0) {
    return (
      <section className="rounded-xs border border-gray-200 bg-white shadow-sm">
        <div className="flex min-h-10 items-center justify-between gap-2 border-b border-gray-200 px-3 py-2">
          <h2 className="m-0 text-[13px] leading-4 font-semibold text-gray-900">
            热门帖子排行
          </h2>
          <span className="text-[10px] leading-4 text-gray-500">
            Top 8 · 赞同
          </span>
        </div>
        <p className="m-0 p-6 text-center text-xs text-gray-500">
          暂无热门帖子
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-xs border border-gray-200 bg-white shadow-sm">
      <div className="flex min-h-10 items-center justify-between gap-2 border-b border-gray-200 px-3 py-2">
        <h2 className="m-0 text-[13px] leading-4 font-semibold text-gray-900">
          热门帖子排行
        </h2>
        <span className="text-[10px] leading-4 text-gray-500">
          Top 8 · 赞同
        </span>
      </div>
      <div className="p-3">
        <Chart
          option={option}
          height={220}
          className="cursor-pointer"
          onEvents={{
            click: (params) => {
              const { componentType, dataIndex, value } = params as {
                componentType?: string;
                dataIndex?: number;
                value?: string;
              };
              const post =
                dataIndex != null
                  ? displayedPosts[dataIndex]
                  : componentType === "yAxis" && value
                    ? displayedPosts.find(
                        (item) => truncateTitle(item.title) === value,
                      )
                    : undefined;
              if (post) navigate(`/post/${post._id}`);
            },
          }}
        />
      </div>
    </section>
  );
};

export default RankedPostsChart;
