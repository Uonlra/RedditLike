import { Skeleton } from "./ui/skeleton";

const PostCardSkeleton = () => {
  return (
    <article className="flex w-full overflow-hidden rounded-xs border border-gray-300 bg-white">
      <div className="flex min-w-[44px] flex-col items-center gap-1 bg-[#f6f7f8] px-1.5 py-2.5">
        <Skeleton className="size-4 rounded-sm" />
        <Skeleton className="size-7 rounded-sm" />
        <Skeleton className="h-4 w-6 rounded-sm" />
        <Skeleton className="size-7 rounded-sm" />
      </div>
      <div className="min-w-0 flex-1 px-[18px] pt-3.5 pb-3">
        <div className="mb-3 flex items-center gap-2">
          <Skeleton className="size-6 rounded-full" />
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="mb-3 h-6 w-3/4" />
        <Skeleton className="mb-2 h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="mt-5 flex gap-3">
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-16 rounded-sm" />
        </div>
      </div>
    </article>
  );
};

export default PostCardSkeleton;
