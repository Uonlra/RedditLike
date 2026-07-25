import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import PostCard from "./PostCard";
import PostCardSkeleton from "./PostCardSkeleton";

export function Feed() {
  const topPosts = useQuery(api.leaderboard.getTopPosts, { limit: 10 });

  if (topPosts === undefined) {
    return (
      <div className="grid w-full grid-cols-1 p-2.5">
        <section className="mx-auto flex w-full max-w-[960px] flex-col gap-2.5 rounded-xs bg-white p-5 shadow-sm">
          <div className="mb-1 text-lg font-medium text-gray-900">热门帖子</div>
          {Array.from({ length: 10 }).map((_, index) => (
            <PostCardSkeleton key={index} />
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="grid w-full grid-cols-1 p-2.5">
      <div className="mx-auto flex w-full max-w-[960px] flex-col gap-3 rounded-xs bg-white p-5 shadow-sm">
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
      </div>
    </div>
  );
}
