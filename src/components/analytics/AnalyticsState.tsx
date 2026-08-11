import { Skeleton } from "../ui/skeleton";

interface AnalyticsStateProps {
  kind: "loading" | "empty" | "error";
  message?: string;
  height?: number;
}

/** Analytics 图表统一的加载、空数据和错误状态。 */
const AnalyticsState = ({
  kind,
  message,
  height = 260,
}: AnalyticsStateProps) => {
  if (kind === "loading") {
    return (
      <Skeleton
        className="w-full rounded-xs bg-gray-100"
        style={{ height }}
      />
    );
  }

  return (
    <div
      className={`grid w-full place-items-center rounded-xs px-4 text-sm ${
        kind === "error"
          ? "border border-red-200 bg-red-50 text-red-700"
          : "border border-dashed border-gray-200 bg-gray-50 text-gray-500"
      }`}
      style={{ height }}
      role={kind === "error" ? "alert" : undefined}
    >
      {message ?? (kind === "error" ? "数据加载失败" : "暂无数据")}
    </div>
  );
};

export default AnalyticsState;
