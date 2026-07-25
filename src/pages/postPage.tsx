import { useQuery } from "convex/react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import PostCard from "../components/PostCard";

const PostPage = () => {
  const { postId } = useParams<{ postId: string }>();
  const navigate = useNavigate();
  const post = useQuery(
    api.posts.getPost,
    postId ? { id: postId as Id<"posts"> } : "skip",
  );

  if (post === undefined) {
    return (
      <div className="page-shell">
        <div className="feed-column py-8 text-sm text-text-subtle">加载中...</div>
      </div>
    );
  }

  if (post === null) {
    return (
      <div className="page-shell">
        <div className="feed-column surface px-5 py-10 text-center text-sm text-text-subtle">
          未找到帖子。
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="feed-column">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-1 !flex !h-auto !min-h-0 !w-fit !cursor-pointer !items-center !gap-1.5 !rounded-none !border-0 !bg-transparent !p-0 text-sm font-medium text-text-subtle hover:!bg-transparent hover:text-text"
        >
          <FaArrowLeft className="size-3 shrink-0" aria-hidden="true" />
          返回
        </button>
        <PostCard post={post} showSubreddit expandedView />
      </div>
    </div>
  );
};

export default PostPage;
