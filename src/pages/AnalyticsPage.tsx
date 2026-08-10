import { useQuery } from "convex/react";
import { FileText, MessageSquare, ThumbsUp, Users } from "lucide-react";
import { api } from "../../convex/_generated/api";
import StatCard from "../components/analytics/StatCard";
import PostsTimelineChart from "../components/analytics/PostsTimelineChart";
import TopCommunitiesChart from "../components/analytics/TopCommunitiesChart";
import VoteDistributionChart from "../components/analytics/VoteDistributionChart";

const AnalyticsPage = () => {
  const overview = useQuery(api.analytics.getOverview, {});

  return (
    <div className="mx-auto w-full max-w-[1200px] px-3 py-4 sm:px-5 sm:py-6">
      <header className="mb-5">
        <h1 className="m-0 text-2xl font-semibold text-gray-900">数据分析</h1>
        <p className="mt-1 text-sm text-gray-500">社区平台整体数据概览</p>
      </header>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="帖子" value={overview?.posts} icon={FileText} />
        <StatCard label="用户" value={overview?.users} icon={Users} />
        <StatCard label="评论" value={overview?.comments} icon={MessageSquare} />
        <StatCard label="投票" value={overview?.votes} icon={ThumbsUp} />
      </section>

      <section className="mt-4 rounded-xs border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="m-0 text-sm font-semibold text-gray-900">帖子趋势</h2>
          <span className="text-xs text-gray-500">最近 30 天</span>
        </div>
        <PostsTimelineChart />
      </section>

      <section className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xs border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <h2 className="m-0 mb-3 text-sm font-semibold text-gray-900">
            投票分布
          </h2>
          <VoteDistributionChart />
        </div>
        <div className="rounded-xs border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <h2 className="m-0 mb-3 text-sm font-semibold text-gray-900">
            热门社区
          </h2>
          <TopCommunitiesChart />
        </div>
      </section>
    </div>
  );
};

export default AnalyticsPage;
