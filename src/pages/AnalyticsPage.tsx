import { useQuery } from "convex/react";
import { FileText, MessageSquare, ThumbsUp, Users } from "lucide-react";
import { api } from "../../convex/_generated/api";
import StatCard from "../components/analytics/StatCard";

const AnalyticsPage = () => {
  const overview = useQuery(api.analytics.getOverview, {});

  return (
    <div className="mx-auto w-full max-w-[1200px] py-4">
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
    </div>
  );
};

export default AnalyticsPage;
