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
    <div className="bcn-card p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-ink-faint">{label}</p>
        {Icon && (
          <div className="rounded-lg bg-[var(--color-surface2)] p-2">
            <Icon className="h-5 w-5 text-patina" />
          </div>
        )}
      </div>
      <p className="mt-3 text-3xl font-bold text-ink">{value}</p>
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
