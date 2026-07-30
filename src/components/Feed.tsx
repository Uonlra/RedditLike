import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import PostCard from "./PostCard";
import PostCardSkeleton from "./PostCardSkeleton";

export function Feed() {
  const topPosts = useQuery(api.leaderboard.getTopPosts, { limit: 10 });

  // 外层 padding / 最大宽度由 HomePage 网格负责，避免双栏时双重边距
  if (topPosts === undefined) {
    return (
      <section className="flex w-full flex-col gap-2.5 rounded-xs border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-1 text-lg font-medium text-gray-900">热门帖子</div>
        {Array.from({ length: 10 }).map((_, index) => (
          <PostCardSkeleton key={index} />
        ))}
      </section>
    );
  }

  return (
    <section className="flex w-full flex-col gap-3 rounded-xs border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-medium text-gray-900">热门帖子</h2>
      {topPosts.length === 0 ? (
        <div className="py-6 text-center text-sm text-gray-500">
          暂无热门帖子，发布第一篇帖子吧。
        </div>
      ) : (
        <div className="flex w-full flex-col gap-2.5">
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
