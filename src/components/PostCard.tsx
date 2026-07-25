import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import type { FormEvent } from "react";
import { FaRegCommentAlt, FaTrash } from "react-icons/fa";
import { TbArrowBigDown, TbArrowBigUp } from "react-icons/tb";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../convex/_generated/api";
import type { Doc, Id } from "../../convex/_generated/dataModel";
import { cn } from "../lib/utils";
import Comment from "./Comments";
import UserAvatar from "./UserAvatar";
import { Button } from "./ui/button";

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
  "!m-0 !flex !size-6 !min-h-0 !items-center !justify-center !rounded-none !border-0 !bg-transparent !p-0 text-text-faint cursor-pointer leading-none hover:!bg-transparent hover:text-text disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:!size-5 [&_svg]:shrink-0";

const voteStatBase =
  "flex h-4 w-full items-center justify-center text-center tabular-nums leading-none";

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
      className="flex w-10 shrink-0 flex-col items-center gap-0.5 border-r border-border py-2.5"
      aria-label="帖子投票控件"
    >
      <span
        className={cn(
          voteStatBase,
          "text-xs font-bold",
          rank === undefined ? "text-upvote" : "text-primary",
        )}
        aria-label={rank === undefined ? "赞成数" : `热门第 ${rank} 名`}
      >
        {rank === undefined ? upvotes : `#${rank}`}
      </span>
      <button
        type="button"
        className={cn(
          voteButtonBase,
          hasUpvoted ? "text-upvote hover:text-upvote" : "hover:text-upvote",
        )}
        onClick={onUpvote}
        disabled={isVoting}
        aria-label={hasUpvoted ? "取消赞同" : "赞同帖子"}
      >
        <TbArrowBigUp aria-hidden="true" />
      </button>
      <span
        className={cn(
          voteStatBase,
          "text-[13px] font-bold",
          rank === undefined ? "text-text" : "text-upvote",
        )}
      >
        {rank === undefined ? total : upvotes}
      </span>
      <span className={cn(voteStatBase, "text-xs font-bold text-downvote")}>
        {downvotes}
      </span>
      <button
        type="button"
        className={cn(
          voteButtonBase,
          hasDownvoted
            ? "text-downvote hover:text-downvote"
            : "hover:text-downvote",
        )}
        onClick={onDownvote}
        disabled={isVoting}
        aria-label={hasDownvoted ? "取消反对" : "反对帖子"}
      >
        <TbArrowBigDown aria-hidden="true" />
      </button>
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
    <div className="mb-2 flex flex-wrap items-center gap-1.5 text-xs text-text-faint">
      <UserAvatar username={author?.username} size="sm" />
      {author ? (
        <Link
          to={`/u/${author.username}`}
          className="text-text-subtle no-underline hover:text-text hover:underline"
        >
          u/{author.username}
        </Link>
      ) : (
        <span>u/已删除</span>
      )}

      {showSubreddit && subreddit && (
        <>
          <span className="text-border-strong">·</span>
          <Link
            to={`/r/${subreddit.name}`}
            className="font-medium text-text-muted no-underline hover:text-primary hover:underline"
          >
            r/{subreddit.name}
          </Link>
        </>
      )}
      <span className="text-border-strong">·</span>
      <span>{formatTimestamp(creationTime)}</span>
    </div>
  );
};

const PostContent = ({
  title,
  body,
  imageUrl,
  expandedView,
}: PostContentProps) => {
  const TitleTag = expandedView ? "h1" : "h2";

  if (expandedView) {
    return (
      <>
        <TitleTag className="m-0 mb-3 wrap-anywhere text-[22px] font-semibold leading-snug text-text sm:text-2xl">
          {title}
        </TitleTag>
        {imageUrl && (
          <div className="my-3 flex justify-center overflow-hidden rounded-sm border border-border">
            <img
              src={imageUrl}
              alt="帖子图片"
              className="max-h-[512px] max-w-full object-contain"
            />
          </div>
        )}
        {body && (
          <p className="m-0 whitespace-pre-wrap wrap-anywhere text-[15px] leading-relaxed text-text-muted">
            {body}
          </p>
        )}
      </>
    );
  }

  return (
    <div className="grid min-h-20 grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:gap-5">
      <div className="min-w-0">
        <TitleTag className="m-0 mb-1.5 wrap-anywhere text-base font-semibold leading-snug text-text sm:text-lg">
          {title}
        </TitleTag>
        {body && (
          <p className="m-0 line-clamp-3 whitespace-pre-wrap wrap-anywhere text-sm leading-normal text-text-subtle">
            {body}
          </p>
        )}
      </div>
      {imageUrl && (
        <div className="mt-0.5 aspect-video w-full max-w-[200px] overflow-hidden rounded-sm border border-border bg-surface-2 md:w-36 md:max-w-none">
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
    <div className="mt-3 border-t border-border pt-3">
      {signedIn ? (
        <form
          className="mb-3 flex flex-col items-stretch gap-2 sm:items-end"
          onSubmit={handleSubmit}
        >
          <textarea
            value={newComment}
            onChange={(event) => setNewComment(event.target.value)}
            placeholder="写下你的回复"
            className="min-h-[80px] w-full resize-y rounded-sm border border-border bg-surface-1 px-3 py-2 text-sm leading-snug text-text outline-none placeholder:text-text-faint focus:border-ring disabled:cursor-not-allowed disabled:bg-surface-2"
            disabled={isSubmitting}
          />
          <Button
            type="submit"
            size="sm"
            className="w-full min-w-20 rounded-sm bg-primary text-xs font-semibold text-primary-foreground hover:bg-accent-hover sm:w-auto"
            disabled={isSubmitting || !newComment.trim()}
          >
            {isSubmitting ? "发布中..." : "回复"}
          </Button>
        </form>
      ) : (
        <p className="mb-3 text-[13px] text-text-faint">登录后即可回复。</p>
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
  const [deleteError, setDeleteError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [showComments, setShowComments] = useState(expandedView);
  const [commentError, setCommentError] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [voteError, setVoteError] = useState("");
  const [isVoting, setIsVoting] = useState(false);
  const ownedByCurrentUser = currentUser?._id === post.authorId;

  const handleOpenComments = () => {
    if (!expandedView) {
      navigate(`/post/${post._id}`);
      return;
    }

    setShowComments((isVisible) => !isVisible);
  };

  const handleVote = async (voteType: "upvote" | "downvote") => {
    setVoteError("");
    setIsVoting(true);

    try {
      if (voteType === "upvote") {
        await toggleUpvote({ postId: post._id });
      } else {
        await toggleDownvote({ postId: post._id });
      }
    } catch (err) {
      setVoteError(
        err instanceof Error ? err.message : "投票失败，请稍后重试。",
      );
    } finally {
      setIsVoting(false);
    }
  };

  const handleSubmitComment = async (content: string) => {
    setCommentError("");
    setIsSubmittingComment(true);

    try {
      await createComment({ postId: post._id, body: content });
    } catch (err) {
      setCommentError(
        err instanceof Error ? err.message : "评论发布失败，请稍后重试。",
      );
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("确认要删除这篇帖子吗？")) return;

    setDeleteError("");
    setIsDeleting(true);
    try {
      await deletePost({ id: post._id });
      if (expandedView) {
        navigate(post.subreddit ? `/r/${post.subreddit.name}` : "/");
      }
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : "删除帖子失败，请稍后重试。",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <article
      className={cn(
        "flex w-full overflow-hidden rounded-sm border border-border bg-surface-1 transition-colors duration-160 hover:border-border-strong",
        expandedView && "border-border",
      )}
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
      <div className="min-w-0 flex-1 px-3.5 pt-3 pb-2.5 text-inherit no-underline sm:px-4">
        <PostHeader
          author={post.author}
          subreddit={post.subreddit}
          showSubreddit={showSubreddit}
          creationTime={post._creationTime}
        />
        <PostContent
          title={post.title}
          body={post.body}
          imageUrl={post.imageUrl}
          expandedView={expandedView}
        />
        {(deleteError || voteError) && (
          <div className="mt-2 text-[13px] leading-snug text-danger">
            {deleteError || voteError}
          </div>
        )}
        <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="h-8 rounded-sm px-2 text-xs font-medium text-text-subtle hover:bg-surface-3 hover:text-text"
            onClick={handleOpenComments}
          >
            <FaRegCommentAlt className="size-3.5" />
            <span>{post.commentCount} 条回复</span>
          </Button>
          {ownedByCurrentUser && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 rounded-sm px-2 text-xs text-danger hover:bg-danger/10 hover:text-danger"
              onClick={handleDelete}
              disabled={isDeleting}
              aria-label="删除帖子"
            >
              <FaTrash className="size-3" />
              <span>{isDeleting ? "删除中..." : "删除"}</span>
            </Button>
          )}
        </div>

        {commentError && (
          <div className="mt-2 text-[13px] leading-snug text-danger">
            {commentError}
          </div>
        )}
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
