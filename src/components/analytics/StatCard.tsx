import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "../ui/card";

interface StatCardProps {
  label: string;
  value?: number;
  icon: LucideIcon;
}

const StatCard = ({ label, value, icon: Icon }: StatCardProps) => (
  <Card className="rounded-xs border-gray-200 bg-white text-gray-900 shadow-sm">
    <CardContent className="flex items-center gap-3 p-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-gray-100 text-[#5e6ad2]">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <div className="mt-0.5 text-xl font-semibold tabular-nums">
          {value === undefined ? "—" : value.toLocaleString("zh-CN")}
        </div>
      </div>
    </CardContent>
  </Card>
);

export default StatCard;
