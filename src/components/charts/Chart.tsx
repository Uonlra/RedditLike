import { useEffect, useRef, useState } from "react";
import {
  echarts,
  type AppEChartsOption,
  type EChartsInstance,
} from "../../lib/echarts";
import { cn } from "../../lib/utils";

function debounce(callback: () => void, delay: number) {
  let timer: number | undefined;

  const debounced = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(callback, delay);
  };

  debounced.cancel = () => {
    window.clearTimeout(timer);
  };

  return debounced;
}

export interface ChartProps {
  option: AppEChartsOption;
  height?: number | string;
  className?: string;
  /** true：全量替换 option，避免旧 series 残留 */
  notMerge?: boolean;
  /** 显示 ECharts 内置 loading 遮罩 */
  loading?: boolean;
  /**
   * 图表事件，如 { click: (p) => ... }
   * 见 https://echarts.apache.org/zh/api.html#echartsInstance.on
   */
  onEvents?: Record<string, (params: unknown) => void>;
  /** 无有效 series 数据时的占位文案；不传则始终渲染画布 */
  emptyText?: string;
}

const hasSeriesData = (option: AppEChartsOption): boolean => {
  const series = option.series;
  if (series == null) return false;
  const list = Array.isArray(series) ? series : [series];
  if (list.length === 0) return false;
  return list.some((item) => {
    if (!item || typeof item !== "object") return false;
    const data = "data" in item ? item.data : undefined;
    return Array.isArray(data) ? data.length > 0 : data != null;
  });
};

/**
 * Day 17 — 通用 ECharts 容器。
 *
 * 生命周期：mount → init + setOption → resize 监听
 *           option/loading/onEvents 变化 → 更新
 *           unmount → off 事件 + dispose
 *
 * 业务只构造 option，不要在 Demo 里直接 echarts.init。
 */
const Chart = ({
  option,
  height = 320,
  className,
  notMerge = true,
  loading = false,
  onEvents,
  emptyText,
}: ChartProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<EChartsInstance | null>(null);
  const optionRef = useRef(option);
  const notMergeRef = useRef(notMerge);
  const visibleRef = useRef(true);
  const [initError, setInitError] = useState<string | null>(null);

  optionRef.current = option;
  notMergeRef.current = notMerge;

  const isEmpty = emptyText != null && !hasSeriesData(option);

  useEffect(() => {
    if (isEmpty) return;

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

    const resizeChart = debounce(() => {
      if (visibleRef.current) chart.resize();
    }, 160);
    window.addEventListener("resize", resizeChart);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        resizeChart();
      });
      observer.observe(el);
    }

    let visibilityObserver: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          visibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            chart.resize();
          }
        },
        { threshold: 0.1 },
      );
      visibilityObserver.observe(el);
    }

    const rafId = window.requestAnimationFrame(() => {
      resizeChart();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeChart.cancel();
      window.removeEventListener("resize", resizeChart);
      observer?.disconnect();
      visibilityObserver?.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, [isEmpty]);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || initError || isEmpty) return;
    chart.setOption(option, { notMerge });
    chart.resize();
  }, [option, notMerge, initError, isEmpty]);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || initError || isEmpty) return;
    if (loading) {
      chart.showLoading("default", {
        text: "加载中",
        color: "#5e6ad2",
        textColor: "#6b7280",
        maskColor: "rgba(255, 255, 255, 0.7)",
      });
    } else {
      chart.hideLoading();
    }
  }, [loading, initError, isEmpty]);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || initError || isEmpty) return;

    const bound: Array<[string, (params: unknown) => void]> = [];
    if (onEvents) {
      for (const [eventName, handler] of Object.entries(onEvents)) {
        chart.on(eventName, handler);
        bound.push([eventName, handler]);
      }
    }

    return () => {
      for (const [eventName, handler] of bound) {
        chart.off(eventName, handler);
      }
    };
  }, [onEvents, initError, isEmpty]);

  const boxStyle = {
    height,
    minHeight: typeof height === "number" ? height : undefined,
  } as const;

  if (isEmpty) {
    return (
      <div
        className={cn(
          "flex w-full items-center justify-center rounded border border-dashed border-gray-200 bg-gray-50 text-sm text-gray-500",
          className,
        )}
        style={boxStyle}
      >
        {emptyText}
      </div>
    );
  }

  if (initError) {
    return (
      <div
        className={cn(
          "flex w-full items-center justify-center rounded border border-red-200 bg-red-50 p-4 text-sm text-red-700",
          className,
        )}
        style={boxStyle}
      >
        {initError}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn("w-full", className)}
      style={boxStyle}
      role="img"
      aria-label="数据图表"
    />
  );
};

export default Chart;
