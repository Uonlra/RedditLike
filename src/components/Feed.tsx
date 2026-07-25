import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import PostCard from "./PostCard";
import PostCardSkeleton from "./PostCardSkeleton";

export function Feed() {
  const topPosts = useQuery(api.leaderboard.getTopPosts, { limit: 10 });

  if (topPosts === undefined) {
    return (
      <div className="page-shell">
        <section className="feed-column" aria-busy="true" aria-label="热门帖子">
          <h1 className="m-0 text-lg font-semibold text-text">热门</h1>
          {Array.from({ length: 8 }).map((_, index) => (
            <PostCardSkeleton key={index} />
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <section className="feed-column" aria-label="热门帖子">
        <div className="flex items-baseline justify-between gap-3">
          <h1 className="m-0 text-lg font-semibold text-text">热门</h1>
          <span className="text-xs text-text-faint">按讨论热度</span>
        </div>

        {topPosts.length === 0 ? (
          <div className="surface px-5 py-10 text-center text-sm text-text-subtle">
            暂无帖子。创建社区后发布第一篇。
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
    </div>
  );
}
