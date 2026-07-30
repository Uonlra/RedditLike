import { mutation, query } from "./_generated/server";
import { getOrCreateCurrentUser } from "./users";
import { ConvexError, v } from "convex/values";
import type { Doc, Id } from "./_generated/dataModel";
import type { QueryCtx } from "./_generated/server";

const POST_COUNT_LIMIT = 1000;

type EnrichedSubreddit = Doc<"subreddits"> & {
  postCount: number;
};

async function getPostCount(ctx: QueryCtx, subredditId: Id<"subreddits">) {
  const posts = await ctx.db
    .query("posts")
    .withIndex("by_subredditId", (q) => q.eq("subredditId", subredditId))
    .take(POST_COUNT_LIMIT);

  return posts.length;
}

export const create = mutation({
  args: {
    name: v.string(),
    description: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await getOrCreateCurrentUser(ctx);
    const normalizedName = args.name.toLowerCase();
    const subreddit = await ctx.db
      .query("subreddits")
      .withIndex("by_normalizedName", (q) =>
        q.eq("normalizedName", normalizedName),
      )
      .unique();

    if (subreddit) {
      throw new ConvexError({ message: "该社区已存在。" });
    }

    await ctx.db.insert("subreddits", {
      name: args.name,
      normalizedName,
      description: args.description,
      authorId: user._id,
    });
  },
});

export const get = query({
  args: { name: v.string() },
  handler: async (ctx, args): Promise<EnrichedSubreddit | null> => {
    const subreddit = await ctx.db
      .query("subreddits")
      .withIndex("by_normalizedName", (q) =>
        q.eq("normalizedName", args.name.toLowerCase()),
      )
      .unique();

    if (!subreddit) return null;

    return {
      ...subreddit,
      postCount: await getPostCount(ctx, subreddit._id),
    };
  },
});

export const search = query({
  args: { queryStr: v.string() },
  handler: async (ctx, args) => {
    const queryStr = args.queryStr.trim();
    if (!queryStr) return [];

    const subreddits = await ctx.db
      .query("subreddits")
      .withSearchIndex("search_name", (q) => q.search("name", queryStr))
      .take(10);

    return subreddits.map((sub) => ({
      ...sub,
      type: "community",
      title: sub.name,
    }));
  },
});

const DEFAULT_POPULAR_LIMIT = 10;
const MAX_POPULAR_LIMIT = 25;
const POPULAR_CANDIDATE_LIMIT = 100;

/** 主页左侧：按帖子数排序的热门社区 */
export const getPopular = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const limit = Math.min(
      Math.max(Math.floor(args.limit ?? DEFAULT_POPULAR_LIMIT), 1),
      MAX_POPULAR_LIMIT,
    );

    const subreddits = await ctx.db
      .query("subreddits")
      .order("desc")
      .take(POPULAR_CANDIDATE_LIMIT);

    const withCounts = await Promise.all(
      subreddits.map(async (sub) => ({
        _id: sub._id,
        name: sub.name,
        description: sub.description,
        postCount: await getPostCount(ctx, sub._id),
        _creationTime: sub._creationTime,
      })),
    );

    return withCounts
      .sort((a, b) => {
        if (b.postCount !== a.postCount) return b.postCount - a.postCount;
        return b._creationTime - a._creationTime;
      })
      .slice(0, limit)
      .map(({ _creationTime: _, ...rest }) => rest);
  },
});

/** 近 N 天（含今天）按 UTC 日期的发帖数，无帖日补 0，保证折线连续 */
export const getActivityTimeline = query({
  args: {
    subredditId: v.id("subreddits"),
    days: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const dayCount = Math.min(Math.max(args.days ?? 30, 1), 90);
    const now = Date.now();
    const rangeStart = now - dayCount * 24 * 60 * 60 * 1000;

    const posts = await ctx.db
      .query("posts")
      .withIndex("by_subredditId", (q) => q.eq("subredditId", args.subredditId))
      .filter((q) => q.gte(q.field("_creationTime"), rangeStart))
      .collect();

    const byDay = new Map<string, number>();
    for (const post of posts) {
      const day = new Date(post._creationTime).toISOString().slice(0, 10);
      byDay.set(day, (byDay.get(day) ?? 0) + 1);
    }

    const timeline: Array<{ date: string; postCount: number }> = [];
    for (let i = dayCount - 1; i >= 0; i--) {
      const d = new Date(now - i * 24 * 60 * 60 * 1000);
      const date = d.toISOString().slice(0, 10);
      timeline.push({ date, postCount: byDay.get(date) ?? 0 });
    }

    return timeline;
  },
});
