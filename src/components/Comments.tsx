import { Link } from "react-router-dom";
import type { Id } from "../../convex/_generated/dataModel";
import UserAvatar from "./UserAvatar";

interface CommentProps {
  comment: {
    _id: Id<"comments">;
    body: string;
    author: { username: string } | null;
    _creationTime: number;
  };
}

const Comment = ({ comment }: CommentProps) => {
  return (
    <div className="rounded-sm border border-border bg-surface-1 px-3 py-2.5">
      <div className="mb-1.5 flex flex-wrap items-center gap-1.5 text-xs text-text-faint">
        <UserAvatar username={comment.author?.username} size="sm" />
        {comment.author ? (
          <Link
            to={`/u/${comment.author.username}`}
            className="font-medium text-text-muted no-underline hover:text-primary hover:underline"
          >
            u/{comment.author.username}
          </Link>
        ) : (
          <span className="font-medium text-text-muted">u/已删除</span>
        )}
        <span className="text-border-strong">·</span>
        <span>{new Date(comment._creationTime).toLocaleString("zh-CN")}</span>
      </div>
      <div className="m-0 whitespace-pre-wrap wrap-anywhere text-sm leading-relaxed text-text-muted">
        {comment.body}
      </div>
    </div>
  );
};

export default Comment;
