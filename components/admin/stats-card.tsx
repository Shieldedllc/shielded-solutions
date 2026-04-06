import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type StatsCardProps = {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  trend?: { value: string; positive: boolean };
};

export function StatsCard({ label, value, icon: Icon, trend }: StatsCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        {Icon && (
          <div className="rounded-lg bg-brand-50 p-2">
            <Icon className="h-5 w-5 text-brand-500" />
          </div>
        )}
      </div>
      <p className="mt-3 text-3xl font-bold text-charcoal">{value}</p>
      {trend && (
        <p
          className={cn(
            "mt-2 text-sm font-medium",
            trend.positive ? "text-green-600" : "text-red-600"
          )}
        >
          {trend.value}
        </p>
      )}
    </div>
  );
}
