import { lazy, Suspense } from "react";
import PopularCommunities from "../components/PopularCommunities";
import PopularCommunitiesRail from "../components/PopularCommunitiesRail";
import { Feed } from "../components/Feed";

const RankedPostsChart = lazy(
  () => import("../components/charts/RankedPostsChart"),
);

/**
 * 主页：
 * - xl+：热门社区 / Feed / 热门排行三栏
 * - lg：热门社区 + Feed 两栏
 * - 移动端：顶部横向社区条 + Feed
 */
const HomePage = () => {
  return (
    <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-start gap-4 py-3 lg:grid-cols-[232px_minmax(0,1fr)] xl:grid-cols-[232px_minmax(0,1fr)_300px]">
      <aside className="hidden lg:block" aria-label="社区发现">
        <div className="sticky top-[69px]">
          <PopularCommunities />
        </div>
      </aside>

      <main className="flex min-w-0 flex-col gap-3" aria-label="首页动态">
        <div className="lg:hidden">
          <PopularCommunitiesRail />
        </div>
        <Feed />
      </main>

      <aside className="hidden xl:block" aria-label="热门帖子排行">
        <div className="sticky top-[69px]">
          <Suspense
            fallback={
              <div className="h-[270px] animate-pulse rounded-xs border border-gray-200 bg-white shadow-sm" />
            }
          >
            <RankedPostsChart />
          </Suspense>
        </div>
      </aside>
    </div>
  );
};

export default HomePage;
