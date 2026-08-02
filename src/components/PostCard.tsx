import { useMutation, useQuery } from "convex/react";
import { lazy, Suspense, useState } from "react";
import type { FormEvent } from "react";
import { FaRegCommentAlt, FaTrash } from "react-icons/fa";
import { TbArrowBigDown, TbArrowBigUp } from "react-icons/tb";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { api } from "../../convex/_generated/api";
import type { Doc, Id } from "../../convex/_generated/dataModel";
import { cn } from "../lib/utils";
import Comment from "./Comments";
import UserAvatar from "./UserAvatar";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";

/** 懒加载迷你图，避免 echarts 进入 Feed 首屏主包 */
const VoteMiniChart = lazy(() => import("./charts/VoteMiniChart"));


type EnrichedPost = Doc<"posts"> & {
  author: { username: string } | null;
  subreddit: { _id: Id<"subreddits">; name: string } | null;
  imageUrl: string | null;
  commentCount: number;
};

type EnrichedComment = Doc<"comments"> & {
  author: { username: string } | null;
};

type VoteCounts = {
  total: number;
  upvotes: number;
  downvotes: number;
};

interface PostCardProps {
  post: EnrichedPost;
  showSubreddit?: boolean;
  expandedView?: boolean;
  rank?: number;
}

interface PostHeaderProps {
  author: { username: string } | null;
  subreddit: { name: string } | null;
  showSubreddit: boolean;
  creationTime: number;
}

interface PostContentProps {
  postId: Id<"posts">;
  title: string;
  body?: string;
  imageUrl?: string | null;
  expandedView: boolean;
}

interface CommentSectionProps {
  comments: EnrichedComment[];
  onSubmit: (content: string) => void;
  signedIn: boolean;
  isSubmitting: boolean;
}

interface VoteButtonsProps {
  voteCounts: VoteCounts | undefined;
  rank?: number;
  hasUpvoted: boolean | undefined;
  hasDownvoted: boolean | undefined;
  isVoting: boolean;
  onUpvote: () => void;
  onDownvote: () => void;
}

const formatTimestamp = (creationTime: number) => {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(creationTime));
};

const voteButtonBase =
  "grid size-7 place-items-center rounded-sm border-0 bg-transparent p-0 text-gray-500 cursor-pointer hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-65 [&_svg]:size-6";

const VoteButtons = ({
  voteCounts,
  rank,
  hasUpvoted,
  hasDownvoted,
  isVoting,
  onUpvote,
  onDownvote,
}: VoteButtonsProps) => {
  const upvotes = voteCounts?.upvotes ?? 0;
  const downvotes = voteCounts?.downvotes ?? 0;
  const total = voteCounts?.total ?? 0;

    return (
    <div
      className="flex min-w-[52px] flex-col items-center gap-0.5 bg-[#f6f7f8] px-1.5 py-2.5"
      aria-label="帖子投票控件"
    >
      <span
        className={cn(
          "min-h-4 text-center text-xs font-bold leading-4",
          rank === undefined ? "text-[#ff4500]" : "text-[#828fff]",
        )}
        aria-label={rank === undefined ? "赞成数" : `热门第 ${rank} 名`}
      >
        {rank === undefined ? upvotes : `#${rank}`}
      </span>
      <button
        type="button"
        className={cn(
          voteButtonBase,
          hasUpvoted || false
            ? "bg-[#fff0ea] text-[#ff4500] hover:bg-[#ffe1d5]"
            : "hover:text-[#ff4500]",
        )}
        onClick={onUpvote}
        disabled={isVoting}
        aria-label={hasUpvoted ? "取消赞同" : "赞同帖子"}
      >
        <TbArrowBigUp aria-hidden="true" />
      </button>
      <span
        className={cn(
          "min-h-4 text-center text-[13px] font-bold leading-4",
          rank === undefined ? "text-gray-900" : "text-[#ff4500]",
        )}
      >
        {rank === undefined ? total : upvotes}
      </span>
      <span className="min-h-4 text-center text-xs font-bold leading-4 text-[#7193ff]">
        {downvotes}
      </span>
      <button
        type="button"
        className={cn(
          voteButtonBase,
          hasDownvoted || false
            ? "bg-[#eef2ff] text-[#7193ff] hover:bg-[#e0e7ff]"
            : "hover:text-[#7193ff]",
        )}
        onClick={onDownvote}
        disabled={isVoting}
        aria-label={hasDownvoted ? "取消反对" : "反对帖子"}
      >
        <TbArrowBigDown aria-hidden="true" />
      </button>

      {/* Day 18：迷你投票比例图（反对按钮下方；Suspense 配合 lazy） */}
      <Suspense fallback={null}>
        <VoteMiniChart
          voteCounts={voteCounts}
          className="mt-1 w-full max-w-[44px] px-0.5"
        />
      </Suspense>
    </div>
  );
};

const PostHeader = ({
  author,
  subreddit,
  showSubreddit,
  creationTime,
}: PostHeaderProps) => {
  return (
    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
      <UserAvatar username={author?.username} size="sm" />
      {author ? (
        <Link
          to={`/u/${author.username}`}
          className="text-gray-500 no-underline hover:underline"
        >
          u/{author.username}
        </Link>
      ) : (
        <span>u/已删除</span>
      )}

      {showSubreddit && subreddit && (
        <>
          <span>-</span>
          <Link
            to={`/r/${subreddit.name}`}
            className="font-medium text-blue-600 no-underline hover:underline"
          >
            r/{subreddit.name}
          </Link>
        </>
      )}
      <span>-</span>
      <span>{formatTimestamp(creationTime)}</span>
    </div>
  );
};

const PostContent = ({
  postId,
  title,
  body,
  imageUrl,
  expandedView,
}: PostContentProps) => {
  const TitleTag = expandedView ? "h1" : "h2";

  if (expandedView) {
    return (
      <>
        <TitleTag className="m-0 mb-4 wrap-anywhere text-[28px] font-medium text-gray-900">
          {title}
        </TitleTag>
        {imageUrl && (
          <div className="my-4 flex justify-center overflow-hidden rounded-xs">
            <img
              src={imageUrl}
              alt="帖子图片"
              className="max-h-[512px] max-w-full object-contain"
            />
          </div>
        )}
        {body && (
          <p className="m-0 whitespace-pre-wrap wrap-anywhere text-base leading-relaxed text-gray-900">
            {body}
          </p>
        )}
      </>
    );
  }

  return (
    <div className="grid min-h-24 grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:gap-6">
      <div className="min-w-0">
        <TitleTag className="m-0 mb-2.5 wrap-anywhere text-xl font-medium text-gray-900">
          <Link
            to={`/post/${postId}`}
            className="text-inherit no-underline hover:underline"
          >
            {title}
          </Link>
        </TitleTag>
        {body && (
          <p className="m-0 whitespace-pre-wrap wrap-anywhere text-sm leading-normal text-gray-900">
            {body}
          </p>
        )}
      </div>
      {imageUrl && (
        <div className="mt-0.5 aspect-video w-full max-w-[240px] overflow-hidden rounded-xs bg-gray-100 md:w-44 md:max-w-none">
          <img
            src={imageUrl}
            alt="帖子缩略图"
            className="block size-full object-cover"
          />
        </div>
      )}
    </div>
  );
};

const CommentSection = ({
  comments,
  onSubmit,
  signedIn,
  isSubmitting,
}: CommentSectionProps) => {
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = newComment.trim();
    if (!content) return;

    onSubmit(content);
    setNewComment("");
  };

  return (
    <div className="mt-3 border-t border-gray-200 pt-3">
      {signedIn ? (
        <form
          className="mb-3.5 flex flex-col items-stretch gap-2 sm:items-end"
          onSubmit={handleSubmit}
        >
          <textarea
            value={newComment}
            onChange={(event) => setNewComment(event.target.value)}
            placeholder="写下你的评论"
            className="min-h-[92px] w-full resize-y rounded-xs border border-gray-300 bg-white px-3 py-2.5 text-sm leading-snug text-gray-900 outline-none placeholder:text-gray-500 focus:border-blue-600 focus:shadow-[0_0_0_1px_#0079d3] disabled:cursor-not-allowed disabled:bg-gray-100"
            disabled={isSubmitting}
          />
          <Button
            type="submit"
            size="sm"
            className="w-full min-w-24 rounded-full bg-[#828fff]/80 text-[13px] font-bold text-white hover:bg-[#828fff] sm:w-auto"
            disabled={isSubmitting || !newComment.trim()}
          >
            {isSubmitting ? "评论发布中..." : "评论"}
          </Button>
        </form>
      ) : (
        <p className="mb-3 text-[13px] text-gray-500">登录后即可发表评论。</p>
      )}

      <div className="flex flex-col gap-2">
        {comments.map((comment) => (
          <Comment key={comment._id} comment={comment} />
        ))}
      </div>
    </div>
  );
};

const PostCard = ({
  post,
  showSubreddit = false,
  rank,
  expandedView = false,
}: PostCardProps) => {
  const navigate = useNavigate();
  const currentUser = useQuery(api.users.current);
  const deletePost = useMutation(api.posts.deletePost);
  const createComment = useMutation(api.comments.create);
  const toggleUpvote = useMutation(api.vote.toggleUpvote);
  const toggleDownvote = useMutation(api.vote.toggleDownvote);
  const comments = useQuery(api.comments.getPostComments, { postId: post._id });
  const voteCounts = useQuery(api.vote.getVoteCounts, { postId: post._id });
  const hasUpvoted = useQuery(api.vote.hasUpvoted, { postId: post._id });
  const hasDownvoted = useQuery(api.vote.hasDownvoted, { postId: post._id });
  const [isDeleting, setIsDeleting] = useState(false);
  const [showComments, setShowComments] = useState(expandedView);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [isVoting, setIsVoting] = useState(false);
  const ownedByCurrentUser = currentUser?._id === post.authorId;

  const handleOpenComments = () => {
    if (!expandedView) {
      navigate(`/post/${post._id}`);
      return;
    }

    setShowComments((isVisible) => !isVisible);
  };

  const handleCardClick = (event: React.MouseEvent<HTMLElement>) => {
    if (expandedView) return;

    const target = event.target as HTMLElement;
    if (target.closest("a, button, input, textarea, select, [role='button']")) {
      return;
    }

    navigate(`/post/${post._id}`);
  };

  const handleVote = async (voteType: "upvote" | "downvote") => {
    setIsVoting(true);

    try {
      if (voteType === "upvote") {
        await toggleUpvote({ postId: post._id });
      } else {
        await toggleDownvote({ postId: post._id });
      }
    } catch (err) {
      toast.error("投票失败", {
        description:
          err instanceof Error ? err.message : "请稍后重试。",
      });
    } finally {
      setIsVoting(false);
    }
  };

  const handleSubmitComment = async (content: string) => {
    setIsSubmittingComment(true);

    try {
      await createComment({ postId: post._id, body: content });
      toast.success("评论已发布");
    } catch (err) {
      toast.error("评论发布失败", {
        description:
          err instanceof Error ? err.message : "请稍后重试。",
      });
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deletePost({ id: post._id });
      toast.success("帖子已删除");
      if (expandedView) {
        navigate(post.subreddit ? `/r/${post.subreddit.name}` : "/");
      }
    } catch (err) {
      toast.error("删除帖子失败", {
        description:
          err instanceof Error ? err.message : "请稍后重试。",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <article
      className={cn(
        "flex w-full overflow-hidden rounded-xs border border-gray-300 bg-white",
        !expandedView && "cursor-pointer",
        expandedView && "rounded-none border-0 shadow-sm",
      )}
      onClick={handleCardClick}
    >
      <VoteButtons
        voteCounts={voteCounts}
        hasUpvoted={hasUpvoted}
        rank={rank}
        hasDownvoted={hasDownvoted}
        isVoting={isVoting}
        onUpvote={() => handleVote("upvote")}
        onDownvote={() => handleVote("downvote")}
      />
      <div className="min-w-0 flex-1 px-[18px] pt-3.5 pb-3 text-inherit no-underline">
        <PostHeader
          author={post.author}
          subreddit={post.subreddit}
          showSubreddit={showSubreddit}
          creationTime={post._creationTime}
        />
        <PostContent
          postId={post._id}
          title={post.title}
          body={post.body}
          imageUrl={post.imageUrl}
          expandedView={expandedView}
        />
        <div className="mt-4 flex items-center gap-2.5 md:mt-7">
          <Button
            type="button"
            size="sm"
            className="box-border inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-transparent bg-[#828fff]/80 px-3 text-xs leading-none font-bold text-white shadow-none hover:bg-[#828fff] active:translate-y-0"
            onClick={handleOpenComments}
          >
            <FaRegCommentAlt />
            <span>{post.commentCount} 条评论</span>
          </Button>
          {ownedByCurrentUser && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  type="button"
                  size="sm"
                  className="box-border inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-gray-200 bg-gray-100 px-3 text-xs leading-none font-bold text-red-600 shadow-none hover:bg-gray-200 hover:text-red-700 active:translate-y-0"
                  disabled={isDeleting}
                  aria-label="删除帖子"
                >
                  <FaTrash />
                  <span>{isDeleting ? "删除中..." : "删除"}</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="light-surface sm:max-w-md">
                <AlertDialogHeader className="sm:text-left">
                  <AlertDialogTitle className="text-gray-900">
                    确认删除这篇帖子？
                  </AlertDialogTitle>
                  <AlertDialogDescription className="light-surface-muted">
                    此操作无法撤销。帖子及其相关数据将被永久删除。
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="sm:justify-end">
                  <AlertDialogCancel
                    size="sm"
                    className="light-surface-btn-secondary"
                    disabled={isDeleting}
                  >
                    取消
                  </AlertDialogCancel>
                  <AlertDialogAction
                    size="sm"
                    variant="destructive"
                    className="light-surface-btn-danger"
                    onClick={handleDelete}
                    disabled={isDeleting}
                  >
                    {isDeleting ? "删除中..." : "确认删除"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>

        {(showComments || expandedView) && (
          <CommentSection
            comments={comments ?? []}
            onSubmit={handleSubmitComment}
            signedIn={currentUser !== null && currentUser !== undefined}
            isSubmitting={isSubmittingComment}
          />
        )}
      </div>
    </article>
  );
};

export default PostCard;
