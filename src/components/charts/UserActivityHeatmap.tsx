import { useQuery } from "convex/react";
import { useMemo } from "react";
import { api } from "../../../convex/_generated/api";
import type { AppEChartsOption } from "../../lib/echarts";
import { chartSeriesColors } from "../../lib/echarts-theme";
import { Skeleton } from "../ui/skeleton";
import Chart from "./Chart";

interface UserActivityHeatmapProps {
  username: string;
}

function formatUtcDate(timestamp: number) {
  return new Date(timestamp).toISOString().slice(0, 10);
}

/**
 * 用户近 365 天发帖+评论日历热力图。
 */
const UserActivityHeatmap = ({ username }: UserActivityHeatmapProps) => {
  const activity = useQuery(api.users.getActivityHeatmap, { username });

  const rangeEnd = formatUtcDate(Date.now());
  const rangeStart = formatUtcDate(Date.now() - 365 * 24 * 60 * 60 * 1000);

  const option = useMemo<AppEChartsOption | null>(() => {
    if (!activity || activity.length === 0) return null;

    const maxCount = Math.max(1, ...activity.map(([, count]) => count));

    return {
      animation: false,
      backgroundColor: "transparent",
      tooltip: {
        formatter: (params: unknown) => {
          const p = params as {
            value?: [string, number] | string | number;
          };
          const value = p?.value;
          if (!Array.isArray(value) || value.length < 2) return "";
          const [date, count] = value;
          return `${date}<br/>${count} 次活跃（发帖+评论）`;
        },
      },
      visualMap: {
        min: 0,
        max: maxCount,
        orient: "horizontal",
        left: "center",
        top: 0,
        itemWidth: 12,
        itemHeight: 10,
        textStyle: { color: "#6b7280", fontSize: 11 },
        inRange: {
          color: ["#ebedf0", "#c6d4f5", chartSeriesColors.accent, "#3f4bb8"],
        },
      },
      calendar: {
        top: 48,
        left: 28,
        right: 16,
        bottom: 8,
        cellSize: ["auto", 13] as (number | "auto")[],
        range: [rangeStart, rangeEnd],
        itemStyle: {
          borderWidth: 2,
          borderColor: "#ffffff",
        },
        yearLabel: { show: false },
        dayLabel: {
          color: "#6b7280",
          fontSize: 10,
          nameMap: "ZH",
        },
        monthLabel: {
          color: "#6b7280",
          fontSize: 11,
          nameMap: "ZH",
        },
        splitLine: { show: false },
      },
      series: [
        {
          type: "heatmap",
          coordinateSystem: "calendar",
          data: activity,
        },
      ],
    };
  }, [activity, rangeEnd, rangeStart]);

  if (activity === undefined) {
    return (
      <section className="mb-6 rounded-md border border-gray-300 bg-white p-6 shadow-sm">
        <h2 className="m-0 mb-3 text-sm font-semibold text-gray-900">
          近一年活跃度
        </h2>
        <Skeleton className="h-[180px] w-full rounded-xs bg-gray-100" />
      </section>
    );
  }

  if (activity === null) {
    return null;
  }

  if (activity.length === 0 || !option) {
    return (
      <section className="mb-6 rounded-md border border-gray-300 bg-white p-6 shadow-sm">
        <h2 className="m-0 mb-2 text-sm font-semibold text-gray-900">
          近一年活跃度
        </h2>
        <p className="m-0 py-8 text-center text-sm text-gray-500">
          近一年暂无发帖或评论
        </p>
      </section>
    );
  }

  const total = activity.reduce((sum, [, count]) => sum + count, 0);

  return (
    <section className="mb-6 rounded-md border border-gray-300 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <h2 className="m-0 text-sm font-semibold text-gray-900">近一年活跃度</h2>
        <span className="text-[11px] text-gray-500">
          {total} 次 · 发帖+评论
        </span>
      </div>
      <Chart option={option} height={180} className="w-full" />
    </section>
  );
};

export default UserActivityHeatmap;
