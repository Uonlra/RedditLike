import { useQuery } from "convex/react";
import { Link } from "react-router-dom";
import { api } from "../../convex/_generated/api";
import { Skeleton } from "./ui/skeleton";

/**
 * 主页左侧「热门社区」侧栏。
 * 数据：api.subreddit.getPopular（按帖子数排序）。
 */
const PopularCommunities = () => {
  const communities = useQuery(api.subreddit.getPopular, { limit: 10 });

  return (
    <section
      className="rounded-xs border border-gray-200 bg-white shadow-sm"
      aria-label="热门社区"
    >
      <div className="border-b border-gray-200 px-4 py-3">
        <h2 className="m-0 text-sm font-semibold text-gray-900">热门社区</h2>
        <p className="m-0 mt-0.5 text-xs text-gray-500">按帖子数排序</p>
      </div>

      {communities === undefined ? (
        <ul className="m-0 list-none space-y-3 p-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <li key={index} className="flex items-center gap-2.5">
              <Skeleton className="size-8 shrink-0 rounded-full bg-gray-100" />
              <div className="min-w-0 flex-1 space-y-1.5">
                <Skeleton className="h-3 w-24 bg-gray-100" />
                <Skeleton className="h-2.5 w-16 bg-gray-100" />
              </div>
            </li>
          ))}
        </ul>
      ) : communities.length === 0 ? (
        <p className="m-0 px-4 py-6 text-center text-xs text-gray-500">
          暂无社区，去创建一个吧。
        </p>
      ) : (
        <ul className="m-0 list-none divide-y divide-gray-100 p-0">
          {communities.map((community, index) => {
            const initial = community.name.trim().charAt(0).toUpperCase() || "R";
            return (
              <li key={community._id}>
                <Link
                  to={`/r/${encodeURIComponent(community.name)}`}
                  className="flex items-center gap-2.5 px-3 py-2.5 text-inherit no-underline transition-colors hover:bg-gray-50"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                    {initial}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5">
                      <span className="text-[11px] font-medium text-gray-400">
                        #{index + 1}
                      </span>
                      <span className="truncate text-sm font-semibold text-gray-900">
                        r/{community.name}
                      </span>
                    </span>
                    {community.description?.trim() ? (
                      <span className="mt-0.5 block truncate text-xs text-gray-500">
                        {community.description.trim()}
                      </span>
                    ) : null}
                  </span>
                  <span className="shrink-0 text-[11px] font-medium text-gray-500">
                    {community.postCount} 帖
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
