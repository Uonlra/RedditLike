import { ConvexError, v } from "convex/values";
import { query } from "./_generated/server";

const MAX_TIMELINE_DAYS = 90;
const MAX_COMMUNITIES = 10;

export const getOverview = query({
  args: {},
  returns: v.object({
    posts: v.number(),
    users: v.number(),
    communities: v.number(),
    comments: v.number(),
    votes: v.number(),
    upvotes: v.number(),
    downvotes: v.number(),
  }),
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError({ message: "请先登录。" });

    const [posts, users, communities, comments, upvotes, downvotes] =
      await Promise.all([
        ctx.db.query("posts").collect(),
        ctx.db.query("users").collect(),
        ctx.db.query("subreddits").collect(),
        ctx.db.query("comments").collect(),
        ctx.db.query("upvote").collect(),
        ctx.db.query("downvote").collect(),
      ]);

    return {
      posts: posts.length,
      users: users.length,
      communities: communities.length,
      comments: comments.length,
      votes: upvotes.length + downvotes.length,
      upvotes: upvotes.length,
      downvotes: downvotes.length,
    };
  },
});

export const getPostsTimeline = query({
  args: {
    days: v.optional(v.number()),
  },
  returns: v.array(
    v.object({
      date: v.string(),
      postCount: v.number(),
    }),
  ),
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError({ message: "请先登录。" });

    const dayCount = Math.min(
      Math.max(Math.floor(args.days ?? 30), 7),
      MAX_TIMELINE_DAYS,
    );
    const now = Date.now();
    const rangeStart = now - dayCount * 24 * 60 * 60 * 1000;

    const posts = await ctx.db
      .query("posts")
      .filter((q) => q.gte(q.field("_creationTime"), rangeStart))
      .collect();

    const byDay = new Map<string, number>();
    for (const post of posts) {
      const date = new Date(post._creationTime).toISOString().slice(0, 10);
      byDay.set(date, (byDay.get(date) ?? 0) + 1);
    }

    const timeline: Array<{ date: string; postCount: number }> = [];
    for (let index = dayCount - 1; index >= 0; index -= 1) {
      const date = new Date(now - index * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10);
      timeline.push({ date, postCount: byDay.get(date) ?? 0 });
    }

    return timeline;
  },
});

export const getTopCommunities = query({
  args: {
    limit: v.optional(v.number()),
  },
  returns: v.array(
    v.object({
      _id: v.id("subreddits"),
      name: v.string(),
      postCount: v.number(),
    }),
  ),
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new ConvexError({ message: "请先登录。" });

    const limit = Math.min(
      Math.max(Math.floor(args.limit ?? 8), 1),
      MAX_COMMUNITIES,
    );
    const communities = await ctx.db.query("subreddits").collect();

    const results = await Promise.all(
      communities.map(async (community) => {
        const posts = await ctx.db
          .query("posts")
          .withIndex("by_subredditId", (q) =>
            q.eq("subredditId", community._id),
          )
          .collect();

        return {
          _id: community._id,
          name: community.name,
          postCount: posts.length,
        };
      }),
    );

    return results
      .sort((a, b) => b.postCount - a.postCount)
      .slice(0, limit);
  },
});
