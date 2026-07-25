import DemoBarChart from "../components/charts/DemoBarChart";
import DemoLineChart from "../components/charts/DemoLineChart";

/**
 * Day 15–16 — ECharts 学习页。
 * 路由：/charts
 * Day 16：按需导入 + 浅色主题；Day 17 再封装通用 Chart 组件。
 */
const ChartsDemoPage = () => {
  return (
    <div className="mx-auto max-w-[960px] px-2.5 pb-8">
      <section className="rounded-xs border border-gray-300 bg-white p-5 shadow-sm">
        <h1 className="m-0 mb-1 text-xl font-medium text-gray-900">
          ECharts 按需导入演示
        </h1>
        <p className="m-0 mb-5 text-sm text-gray-500">
          统一从 <code className="rounded bg-gray-100 px-1">src/lib/echarts.ts</code>{" "}
          注册图表类型；业务用{" "}
          <code className="rounded bg-gray-100 px-1">echarts-for-react/lib/core</code>{" "}
          并传入该实例，避免全量打包。
        </p>
        <DemoBarChart />
      </section>

      <section className="mt-4 rounded-xs border border-gray-300 bg-white p-5 shadow-sm">
        <h2 className="m-0 mb-4 text-base font-medium text-gray-900">
          折线图（LineChart 已注册）
        </h2>
        <DemoLineChart />
      </section>

      <section className="mt-4 rounded-xs border border-gray-300 bg-white p-5 shadow-sm">
        <h2 className="m-0 mb-3 text-base font-medium text-gray-900">
          Day 16 要点
        </h2>
        <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-gray-700">
          <li>
            <code className="rounded bg-gray-100 px-1">echarts/core</code> +{" "}
            <code className="rounded bg-gray-100 px-1">echarts.use([...])</code>
          </li>
          <li>
            图表：Bar / Line / Pie / Heatmap；组件：Title / Tooltip / Grid /
            Legend / DataZoom / VisualMap
          </li>
          <li>
            渲染器：仅{" "}
            <code className="rounded bg-gray-100 px-1">CanvasRenderer</code>
          </li>
          <li>
            主题：{" "}
            <code className="rounded bg-gray-100 px-1">lightChartTheme</code>{" "}
            对齐浅色 UI
          </li>
        </ul>
      </section>
    </div>
  );
};

export default ChartsDemoPage;
