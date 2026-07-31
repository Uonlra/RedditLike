/**
 * ECharts 按需导入入口
 * 业务侧：
 *   import { echarts, type AppEChartsOption } from "@/lib/echarts"
 * 禁止：
 *   import echarts from "echarts"  // 全量
 */
import * as echartsCore from "echarts/core";
import {
  BarChart,
  HeatmapChart,
  LineChart,
  PieChart,
} from "echarts/charts";
import {
  CalendarComponent,
  DataZoomComponent,
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
  VisualMapComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import type { ComposeOption } from "echarts/core";
import type {
  BarSeriesOption,
  HeatmapSeriesOption,
  LineSeriesOption,
  PieSeriesOption,
} from "echarts/charts";
import type {
  CalendarComponentOption,
  DataZoomComponentOption,
  GridComponentOption,
  LegendComponentOption,
  TitleComponentOption,
  TooltipComponentOption,
  VisualMapComponentOption,
} from "echarts/components";

echartsCore.use([
  BarChart,
  LineChart,
  PieChart,
  HeatmapChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  DataZoomComponent,
  VisualMapComponent,
  CalendarComponent,
  CanvasRenderer,
]);

/** 已注册能力对应的 option 类型 */
export type AppEChartsOption = ComposeOption<
  | BarSeriesOption
  | LineSeriesOption
  | PieSeriesOption
  | HeatmapSeriesOption
  | TitleComponentOption
  | TooltipComponentOption
  | GridComponentOption
  | LegendComponentOption
  | DataZoomComponentOption
  | VisualMapComponentOption
  | CalendarComponentOption
>;

/** 命名导出，避免 default + namespace 互操作导致 .init 丢失 */
export const echarts = echartsCore;

export type EChartsType = typeof echartsCore;
export type EChartsInstance = ReturnType<typeof echartsCore.init>;

export default echartsCore;
