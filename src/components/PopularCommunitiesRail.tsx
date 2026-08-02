import { useQuery } from "convex/react";
import { Link } from "react-router-dom";
import { api } from "../../convex/_generated/api";
import { Skeleton } from "./ui/skeleton";

/**
 * 主页移动端顶部：热门社区横向滚动条。
 * 桌面端用 PopularCommunities 侧栏，本组件仅 lg 以下展示。
 */
const PopularCommunitiesRail = () => {
  const communities = useQuery(api.subreddit.getPopular, { limit: 10 });

  return (
    <section
      className="overflow-hidden rounded-xs border border-gray-200 bg-white shadow-sm"
      aria-label="热门社区"
    >
      <div className="flex items-baseline justify-between gap-2 border-b border-gray-200 px-3 py-2">
        <h2 className="m-0 text-sm font-semibold text-gray-900">热门社区</h2>
        <span className="text-[11px] text-gray-500">发现社区</span>
      </div>

      {communities === undefined ? (
        <div className="flex gap-2 overflow-x-auto px-3 py-2.5">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-8 w-24 shrink-0 rounded-full bg-gray-100"
            />
          ))}
        </div>
      ) : communities.length === 0 ? (
        <p className="m-0 px-3 py-4 text-center text-xs text-gray-500">
          暂无社区
        </p>
      ) : (
        <div className="-mx-px flex gap-2 overflow-x-auto px-3 py-2.5 [scrollbar-width:thin]">
          {communities.map((community, index) => {
            const initial =
              community.name.trim().charAt(0).toUpperCase() || "R";
            return (
              <Link
                key={community._id}
                to={`/r/${encodeURIComponent(community.name)}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-inherit no-underline transition-colors hover:border-gray-300 hover:bg-gray-100"
              >
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                  {initial}
                </span>
                <span className="max-w-[7.5rem] truncate text-xs font-semibold text-gray-900">
                  <span className="font-medium text-gray-400">#{index + 1}</span>{" "}
                  r/{community.name}
                </span>
                <span className="text-[10px] font-medium whitespace-nowrap text-gray-500">
                  {community.postCount}帖
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default PopularCommunitiesRail;
