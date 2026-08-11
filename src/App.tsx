import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ChartErrorBoundary from "./components/charts/ChartErrorBoundary";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import SubmitPage from "./pages/SubmitPage";
import SubredditPage from "./pages/SubredditPage";
import PostPage from "./pages/PostPage";
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";

const ChartsDemoPage = lazy(() => import("./pages/ChartsDemoPage"));
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));

function App() {
  return (
    <main>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="u/:username" element={<ProfilePage />} />
            <Route path="r/:subredditName" element={<SubredditPage />} />
            <Route path="r/:subredditName/submit" element={<SubmitPage />} />
            <Route path="post/:postId" element={<PostPage />} />
            <Route
              path="charts"
              element={
                <ChartErrorBoundary>
                  <Suspense
                    fallback={
                      <div className="mx-auto max-w-[960px] p-5 text-sm text-gray-600">
                        正在加载图表模块…
                      </div>
                    }
                  >
                    <ChartsDemoPage />
                  </Suspense>
                </ChartErrorBoundary>
              }
            />
            <Route
              path="analytics"
              element={
                <>
                  <AuthLoading><div className="p-6 text-gray-500">加载中...</div></AuthLoading>
                  <Authenticated>
                    <Suspense fallback={<div className="p-6 text-gray-500">加载中...</div>}>
                      <AnalyticsPage />
                    </Suspense>
                  </Authenticated>
                  <Unauthenticated><Navigate to="/" replace /></Unauthenticated>
                </>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </main>
  );
}

export default App;
