import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import PostCard from "./PostCard";
import PostCardSkeleton from "./PostCardSkeleton";

export function Feed() {
  const topPosts = useQuery(api.leaderboard.getTopPosts, { limit: 10 });

  // 外层 padding / 最大宽度由 HomePage 网格负责，避免双栏时双重边距
  if (topPosts === undefined) {
    return (
      <section className="flex w-full flex-col gap-2.5">
        <div className="flex min-h-10 items-center justify-between border-b border-gray-300 px-1 pb-2">
          <div className="text-base font-semibold text-gray-900">热门帖子</div>
          <span className="text-xs text-gray-500">正在更新</span>
        </div>
        {Array.from({ length: 10 }).map((_, index) => (
          <PostCardSkeleton key={index} />
        ))}
      </section>
    );
  }

  return (
    <section className="flex w-full flex-col gap-2.5">
      <div className="flex min-h-10 items-center justify-between border-b border-gray-300 px-1 pb-2">
        <h1 className="m-0 text-base font-semibold text-gray-900">热门帖子</h1>
        <span className="text-xs text-gray-500">按赞同排序</span>
      </div>
      {topPosts.length === 0 ? (
        <div className="rounded-xs border border-gray-200 bg-white py-10 text-center text-sm text-gray-500 shadow-sm">
          暂无热门帖子，发布第一篇帖子吧。
        </div>
      ) : (
        <div className="flex w-full flex-col gap-2">
          {topPosts.map((post, index) => (
            <PostCard
              key={post._id}
              post={post}
              rank={index + 1}
              showSubreddit
            />
          ))}
        </div>
      )}
    </section>
  );
}
