import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/** 捕获图表页运行时错误，避免整页白屏 */
class ChartErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[Charts]", error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mx-auto max-w-[960px] rounded-xs border border-red-200 bg-white p-5 text-sm text-red-700 shadow-sm">
          <p className="m-0 mb-2 font-medium">图表页加载失败</p>
          <pre className="m-0 overflow-auto whitespace-pre-wrap rounded bg-red-50 p-3 text-xs text-red-800">
            {this.state.error.message}
          </pre>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ChartErrorBoundary;
