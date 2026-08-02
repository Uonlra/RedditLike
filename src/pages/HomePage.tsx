import { lazy, Suspense } from "react";
import PopularCommunities from "../components/PopularCommunities";
import PopularCommunitiesRail from "../components/PopularCommunitiesRail";
import { Feed } from "../components/Feed";

const RankedPostsChart = lazy(
  () => import("../components/charts/RankedPostsChart"),
);

/**
 * 主页：
 * - lg+：左侧热门社区侧栏 + Feed
 * - 移动端：顶部横向社区条 + Feed
 * Feed 内部帖子列表 UI 不变。
 */
const HomePage = () => {
  return (
    <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-4 p-2.5 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="order-first hidden lg:block">
        <div className="sticky top-[69px]">
          <PopularCommunities />
        </div>
      </aside>

      <div className="flex min-w-0 flex-col gap-3">
        <div className="lg:hidden">
          <PopularCommunitiesRail />
        </div>
        <div className="hidden lg:block">
          <Suspense
            fallback={
              <div className="h-[310px] animate-pulse rounded-xs border border-gray-200 bg-white shadow-sm" />
            }
          >
            <RankedPostsChart />
          </Suspense>
        </div>
        <Feed />
      </div>
    </div>
  );
};

export default HomePage;
