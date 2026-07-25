import { usePaginatedQuery, useQuery } from "convex/react";
import { useParams } from "react-router-dom";
import { api } from "../../convex/_generated/api";
import PostCard from "../components/PostCard";

const ProfilePage = () => {
  const { username } = useParams<{ username: string }>();
  const publicUser = useQuery(
    api.users.getPublicUser,
    username ? { username } : "skip",
  );
  const {
    results: posts,
    loadMore,
    status,
  } = usePaginatedQuery(
    api.posts.userPosts,
    username ? { authorUsername: username } : "skip",
    { initialNumItems: 20 },
  );

  if (!username) {
    return (
      <div className="page-shell">
        <div className="surface px-6 py-12 text-center">
          <h1 className="m-0 text-xl font-semibold text-text">未找到用户</h1>
        </div>
      </div>
    );
  }

  const postCount = publicUser?.posts ?? posts.length;

  return (
    <div className="page-shell">
      <div className="mb-4 surface p-5">
        <h1 className="m-0 text-xl font-semibold text-text">
          u/{publicUser?.username ?? username}
        </h1>
        <div className="mt-1.5 text-xs font-medium text-text-faint">
          <span>{postCount} 篇帖子</span>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {posts.length === 0 ? (
          <div className="surface p-6 text-center text-sm text-text-subtle">
            <p className="m-0">还没有帖子</p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard key={post._id} post={post} showSubreddit />
          ))
        )}
        {status === "CanLoadMore" && (
          <button
            type="button"
            className="self-center cursor-pointer rounded-sm border border-border bg-surface-1 px-4 py-2 text-sm font-semibold text-text hover:border-border-strong hover:bg-surface-2"
            onClick={() => loadMore(20)}
          >
            加载更多
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
