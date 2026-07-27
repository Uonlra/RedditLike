import { useMemo } from "react";
import type { AppEChartsOption } from "../../lib/echarts";
import { chartSeriesColors } from "../../lib/echarts-theme";
import Chart from "./Chart";

type VoteCounts = {
  total: number;
  upvotes: number;
  downvotes: number;
};

interface VoteMiniChartProps {
  voteCounts?: VoteCounts;
  className?: string;
}

/**
 *  无票 / 加载中不渲染，避免 Feed 里挂一堆空实例。
 */
const VoteMiniChart = ({ voteCounts, className }: VoteMiniChartProps) => {
  const upvotes = voteCounts?.upvotes ?? 0;
  const downvotes = voteCounts?.downvotes ?? 0;
  const sum = upvotes + downvotes;

  const option = useMemo<AppEChartsOption>(() => {
    return {
      animation: false,
      grid: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        containLabel: false,
      },
      xAxis: {
        type: "value",
        show: false,
        min: 0,
        max: Math.max(sum, 1),
      },
      yAxis: {
        type: "category",
        show: false,
        data: ["votes"],
      },
      tooltip: { show: false },
      series: [
        {
          name: "赞同",
          type: "bar",
          stack: "total",
          data: [upvotes],
          barWidth: 6,
          silent: true,
          itemStyle: {
            color: chartSeriesColors.upvote,
            borderRadius: upvotes > 0 && downvotes === 0 ? [3, 3, 3, 3] : [3, 0, 0, 3],
          },
        },
        {
          name: "反对",
          type: "bar",
          stack: "total",
          data: [downvotes],
          barWidth: 6,
          silent: true,
          itemStyle: {
            color: chartSeriesColors.downvote,
            borderRadius: downvotes > 0 && upvotes === 0 ? [3, 3, 3, 3] : [0, 3, 3, 0],
          },
        },
      ],
    };
  }, [upvotes, downvotes, sum]);

  // 加载中或零票：不挂图
  if (voteCounts === undefined || sum === 0) {
    return null;
  }

  return (
    <div
      className={className}
      title={`赞同 ${upvotes} · 反对 ${downvotes}`}
      aria-hidden="true"
    >
      <Chart
        option={option}
        height={8}
        className="pointer-events-none w-full min-w-[40px]"
        notMerge
      />
    </div>
  );
};

export default VoteMiniChart;