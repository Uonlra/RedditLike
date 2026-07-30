import PopularCommunities from "../components/PopularCommunities";
import { Feed } from "../components/Feed";

/**
 * 主页：左侧热门社区 + 中间热门帖子 Feed。
 * Feed 内部 UI 保持不变；仅外层扩展为双栏。
 */
const HomePage = () => {
  return (
    <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-start gap-4 p-2.5 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="order-first hidden lg:block">
        <div className="sticky top-[69px]">
          <PopularCommunities />
        </div>
      </aside>
      <div className="min-w-0">
        <Feed />
      </div>
    </div>
  );
};

export default HomePage;
