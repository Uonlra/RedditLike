import { useQuery } from "convex/react";
import { Link } from "react-router-dom";
import { api } from "../../convex/_generated/api";
import { Skeleton } from "./ui/skeleton";

/**
 * 主页左侧「热门社区」侧栏。
 * 数据：api.subreddit.getPopular（按帖子数排序）。
 */
const PopularCommunities = () => {
  const communities = useQuery(api.subreddit.getPopular, { limit: 8 });

  return (
    <section
      className="rounded-xs border border-gray-200 bg-white shadow-sm"
      aria-label="热门社区"
    >
      <div className="flex min-h-10 items-center justify-between gap-2 border-b border-gray-200 px-3 py-2">
        <h2 className="m-0 text-[13px] leading-4 font-semibold text-gray-900">
          热门社区排行
        </h2>
        <span className="text-[10px] leading-4 text-gray-500">
          Top 8 · 帖子
        </span>
      </div>

      {communities === undefined ? (
        <ul className="m-0 list-none space-y-2 p-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <li key={index} className="flex h-8 items-center gap-2">
              <Skeleton className="h-3 w-5 shrink-0 bg-gray-100" />
              <Skeleton className="size-6 shrink-0 rounded-full bg-gray-100" />
              <Skeleton className="h-3 flex-1 bg-gray-100" />
              <Skeleton className="h-3 w-8 shrink-0 bg-gray-100" />
            </li>
          ))}
        </ul>
      ) : communities.length === 0 ? (
        <p className="m-0 px-4 py-6 text-center text-xs text-gray-500">
          暂无社区，去创建一个吧。
        </p>
      ) : (
        <ul className="m-0 list-none p-1.5">
          {communities.map((community, index) => {
            const initial = community.name.trim().charAt(0).toUpperCase() || "R";
            return (
              <li key={community._id}>
                <Link
                  to={`/r/${encodeURIComponent(community.name)}`}
                  title={community.description?.trim() || `r/${community.name}`}
                  className="flex h-9 items-center gap-2 rounded-sm px-1.5 text-inherit no-underline transition-colors hover:bg-gray-100"
                >
                  <span className="w-6 shrink-0 text-left text-[10px] leading-4 font-semibold text-gray-400">
                    #{index + 1}
                  </span>
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[10px] leading-none font-bold text-white">
                    {initial}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[11px] leading-4 font-medium text-gray-700">
                    r/{community.name}
                  </span>
                  <span className="shrink-0 text-[10px] leading-4 font-medium tabular-nums text-gray-500">
                    {community.postCount}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default PopularCommunities;
