import { useEffect, useRef, useState } from "react";
import {
  echarts,
  type AppEChartsOption,
  type EChartsInstance,
} from "../../lib/echarts";
import { cn } from "../../lib/utils";

interface ChartProps {
  option: AppEChartsOption;
  height?: number | string;
  className?: string;
  /** 为 true 时用 setOption 全量替换，避免系列残留 */
  notMerge?: boolean;
}

/**
 * 通用 ECharts 容器（直接 echarts.init，不依赖 echarts-for-react）。
 */
const Chart = ({
  option,
  height = 320,
  className,
  notMerge = true,
}: ChartProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<EChartsInstance | null>(null);
  const optionRef = useRef(option);
  const notMergeRef = useRef(notMerge);
  const [initError, setInitError] = useState<string | null>(null);

  optionRef.current = option;
  notMergeRef.current = notMerge;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof echarts?.init !== "function") {
      setInitError(
        "echarts.init 不可用：按需导入实例未正确导出。请检查 src/lib/echarts.ts。",
      );
      return;
    }

    let chart: EChartsInstance;
    try {
      chart = echarts.init(el, undefined, { renderer: "canvas" });
      chart.setOption(optionRef.current, { notMerge: notMergeRef.current });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "未知错误：图表初始化失败";
      console.error("[Chart] init failed", error);
      setInitError(message);
      return;
    }

    chartRef.current = chart;
    setInitError(null);

    const onResize = () => {
      chart.resize();
    };
    window.addEventListener("resize", onResize);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        chart.resize();
      });
      observer.observe(el);
    }

    const rafId = window.requestAnimationFrame(() => {
      chart.resize();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || initError) return;
    chart.setOption(option, { notMerge });
    chart.resize();
  }, [option, notMerge, initError]);

  if (initError) {
    return (
      <div
        className={cn(
          "flex w-full items-center justify-center rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700",
          className,
        )}
        style={{ height }}
      >
        {initError}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn("w-full", className)}
      style={{
        height,
        minHeight: typeof height === "number" ? height : undefined,
      }}
      role="img"
      aria-label="数据图表"
    />
  );
};

export default Chart;
