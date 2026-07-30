import DemoBarChart from "../components/charts/DemoBarChart";
import DemoLineChart from "../components/charts/DemoLineChart";

/**
 * Day 15–17 — ECharts 学习页。
 * 路由：/charts
 * Day 17：业务图只用 <Chart option={...} />，生命周期在 Chart 内。
 */
const ChartsDemoPage = () => {
  return (
    <div className="mx-auto max-w-[960px] px-2.5 pb-8">
      <section className="rounded-xs border border-gray-300 bg-white p-5 shadow-sm">
        <h1 className="m-0 mb-1 text-xl font-medium text-gray-900">
          ECharts 通用 Chart 组件
        </h1>
        <p className="m-0 mb-5 text-sm text-gray-500">
          按需实例来自{" "}
          <code className="rounded bg-gray-100 px-1">src/lib/echarts.ts</code>
          ；渲染与 resize/dispose 由{" "}
          <code className="rounded bg-gray-100 px-1">
            components/charts/Chart.tsx
          </code>{" "}
          统一处理。开发环境下点击柱状图可在控制台看到{" "}
          <code className="rounded bg-gray-100 px-1">onEvents.click</code>。
        </p>
        <DemoBarChart />
      </section>

      <section className="mt-4 rounded-xs border border-gray-300 bg-white p-5 shadow-sm">
        <h2 className="m-0 mb-4 text-base font-medium text-gray-900">
          折线图（LineChart）
        </h2>
        <DemoLineChart />
      </section>

    </div>
  );
};

export default ChartsDemoPage;
