import { ConvexError, v } from "convex/values";
import { query } from "./_generated/server";

export const getOverview = query({
  args: {},
  returns: v.object({
    posts: v.number(),
    users: v.number(),
    communities: v.number(),
    comments: v.number(),
    votes: v.number(),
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
    };
  },
});