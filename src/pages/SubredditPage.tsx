import { usePaginatedQuery, useQuery } from "convex/react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../convex/_generated/api";
import PostCard from "../components/PostCard";
import { Button } from "../components/ui/button";

const formatCreatedDate = (timestamp: number) => {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(timestamp));
};

const SubredditPage = () => {
  const { subredditName } = useParams<{ subredditName: string }>();
  const subreddit = useQuery(
    api.subreddit.get,
    subredditName ? { name: subredditName } : "skip",
  );
  const {
    results: posts,
    loadMore,
    status,
  } = usePaginatedQuery(
    api.posts.getSubredditPosts,
    subreddit ? { subredditName: subreddit.name } : "skip",
    { initialNumItems: 20 },
  );

  if (subreddit === undefined) {
    return (
      <div className="page-shell">
        <section className="surface mb-4 flex min-h-[100px] items-center gap-4 p-4 sm:p-5">
          <div className="size-11 shrink-0 rounded-sm bg-surface-3 sm:size-12" />
          <div className="grid w-full max-w-[320px] gap-2">
            <span className="block h-4 rounded-sm bg-surface-3" />
            <span className="block h-3 w-[70%] rounded-sm bg-surface-3" />
          </div>
        </section>
      </div>
    );
  }

  if (subreddit === null) {
    return (
      <div className="page-shell">
        <section className="surface px-6 py-12 text-center">
          <h1 className="m-0 mb-2 text-xl font-semibold text-text">
            未找到社区
          </h1>
          <p className="m-0 text-sm text-text-subtle">
            未找到社区 r/{subredditName}。
          </p>
        </section>
      </div>
    );
  }

  const description = subreddit.description?.trim() || "暂无描述。";
  const createdDate = formatCreatedDate(subreddit._creationTime);
  const postCountLabel = `${subreddit.postCount} 篇帖子`;

  return (
    <div className="page-shell">
      <section className="surface mb-4 flex min-h-[96px] items-start gap-3.5 p-4 sm:items-center sm:p-5">
        <div className="grid size-11 shrink-0 place-items-center rounded-sm border border-border bg-surface-2 text-xs font-semibold text-text-subtle sm:size-12">
          r/
        </div>
        <div className="min-w-0">
          <h1 className="m-0 mb-1 wrap-anywhere text-xl font-semibold leading-tight text-text sm:text-2xl">
            r/{subreddit.name}
          </h1>
          <div className="mb-1.5 text-xs font-medium text-text-faint">
            {postCountLabel}
          </div>
          <p className="m-0 max-w-[640px] wrap-anywhere text-sm leading-normal text-text-subtle">
            {description}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <main
          className="min-w-0"
          aria-label={`r/${subreddit.name} 中的帖子`}
        >
          {posts.length === 0 ? (
            <div className="surface grid min-h-[100px] place-items-center p-6 text-center">
              <p className="m-0 text-sm text-text-subtle">
                还没有帖子，来发布第一篇吧。
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} showSubreddit={false} />
              ))}
            </div>
          )}
          {status === "CanLoadMore" && (
            <button
              type="button"
              className="mx-auto my-4 block cursor-pointer rounded-sm border border-border bg-surface-1 px-4 py-2 text-sm font-semibold text-text hover:border-border-strong hover:bg-surface-2"
              onClick={() => loadMore(20)}
            >
              加载更多
            </button>
          )}
        </main>

        <aside
          className="surface order-first overflow-hidden lg:order-none"
          aria-label="社区信息"
        >
          <div className="border-b border-border px-4 py-2.5 text-[11px] font-semibold tracking-wide text-text-faint uppercase">
            关于
          </div>
          <p className="m-0 wrap-anywhere px-4 py-3 text-sm leading-normal text-text-muted">
            {description}
          </p>
          <dl className="m-0 grid gap-0 px-4 pb-2">
            <div className="flex justify-between gap-4 border-t border-border py-2.5">
              <dt className="m-0 text-xs text-text-faint">创建</dt>
              <dd className="m-0 text-right text-xs font-medium text-text">
                {createdDate}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-border py-2.5">
              <dt className="m-0 text-xs text-text-faint">帖子</dt>
              <dd className="m-0 text-right text-xs font-medium text-text">
                {postCountLabel}
              </dd>
            </div>
          </dl>
          <div className="px-4 pb-4">
            <Button
              asChild
              className="h-9 w-full rounded-sm bg-[#2a3f66] text-sm font-semibold text-[#fafaf8] shadow-none hover:bg-[#1f3050] hover:text-[#fafaf8]"
            >
              <Link to={`/r/${subreddit.name}/submit`}>发帖</Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default SubredditPage;
