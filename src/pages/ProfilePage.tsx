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
      <div className="mx-auto max-w-[1320px] px-5 pt-[69px] pb-5">
        <div className="rounded-md bg-white px-6 py-12 text-center shadow-sm">
          <h1 className="m-0 text-2xl text-gray-900">未找到用户</h1>
        </div>
      </div>
    );
  }

  const postCount = publicUser?.posts ?? posts.length;

  return (
    <div className="mx-auto max-w-[1320px] px-5 pt-[69px] pb-5">
      <div className="mb-6 rounded-md border border-gray-300 bg-white p-6 shadow-sm">
        <h1 className="m-0 text-2xl font-semibold text-gray-900">
          u/{publicUser?.username ?? username}
        </h1>
        <div className="mt-2 text-[13px] font-semibold text-gray-500">
          <span>{postCount} 篇帖子</span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {posts.length === 0 ? (
          <div className="rounded-md border border-gray-300 bg-white p-6 text-center text-gray-500">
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
            className="self-center cursor-pointer rounded-full border-0 bg-blue-600 px-4 py-2 font-bold text-white hover:bg-blue-700"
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
