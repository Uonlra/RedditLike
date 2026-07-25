import { Skeleton } from "./ui/skeleton";

const PostCardSkeleton = () => {
  return (
    <article className="flex w-full overflow-hidden rounded-sm border border-border bg-surface-1">
      <div className="flex w-10 shrink-0 flex-col items-center gap-0.5 border-r border-border py-2.5">
        <Skeleton className="h-4 w-5 rounded-none bg-surface-3" />
        <Skeleton className="size-5 rounded-none bg-surface-3" />
        <Skeleton className="h-4 w-5 rounded-none bg-surface-3" />
        <Skeleton className="h-4 w-4 rounded-none bg-surface-3" />
        <Skeleton className="size-5 rounded-none bg-surface-3" />
      </div>
      <div className="min-w-0 flex-1 px-3.5 pt-3 pb-2.5 sm:px-4">
        <div className="mb-2.5 flex items-center gap-2">
          <Skeleton className="h-3 w-4 rounded-none bg-surface-3" />
          <Skeleton className="h-3 w-24 rounded-none bg-surface-3" />
          <Skeleton className="h-3 w-16 rounded-none bg-surface-3" />
        </div>
        <Skeleton className="mb-2 h-5 w-3/4 rounded-none bg-surface-3" />
        <Skeleton className="mb-1.5 h-3.5 w-full rounded-none bg-surface-3" />
        <Skeleton className="h-3.5 w-2/3 rounded-none bg-surface-3" />
        <div className="mt-4 flex gap-2">
          <Skeleton className="h-7 w-20 rounded-none bg-surface-3" />
        </div>
      </div>
    </article>
  );
};

export default PostCardSkeleton;
