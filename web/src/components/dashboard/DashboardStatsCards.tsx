"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  FileText,
  Waveform,
  Lightbulb,
  TrendUp,
} from "@phosphor-icons/react";
import type { DashboardCounts } from "@/lib/dashboard-data";

const config = [
  {
    key: "activeProjects" as const,
    label: "Active Projects",
    icon: Briefcase,
    iconClass: "text-primary bg-primary/10",
    subPrefix: "+",
    subSuffix: " this week",
  },
  {
    key: "pendingReports" as const,
    label: "Pending Reports",
    icon: FileText,
    iconClass: "text-amber-500 bg-amber-50 dark:bg-amber-900/20",
    subPrefix: "",
    subSuffix: " in progress",
  },
  {
    key: "interviewsAnalysed" as const,
    label: "Interviews Analysed",
    icon: Waveform,
    iconClass: "text-purple-500 bg-purple-50 dark:bg-purple-900/20",
    subPrefix: "+",
    subSuffix: "% from last month",
    usePercent: true,
  },
  {
    key: "keyInsights" as const,
    label: "Key Insights",
    icon: Lightbulb,
    iconClass: "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20",
    subPrefix: "",
    subSuffix: " generated this quarter",
  },
];

export function DashboardStatsCards({ counts }: { counts: DashboardCounts }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {config.map(({ key, label, icon: Icon, iconClass, subPrefix, subSuffix, usePercent }) => {
        const value = counts[key];
        const hasTrend = key === "activeProjects" && value > 0;
        const subText = usePercent
          ? value > 0
            ? `${subPrefix}15${subSuffix}`
            : "No data yet"
          : value > 0
            ? `${subPrefix}${key === "activeProjects" ? "2" : value}${subSuffix}`
            : "No data yet";
        return (
          <Card key={key}>
            <CardContent className="p-5 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                  {label}
                </span>
                <span
                  className={`p-1.5 rounded-lg text-lg ${iconClass}`}
                  aria-hidden
                >
                  <Icon />
                </span>
              </div>
              <span className="text-3xl font-bold text-slate-900 dark:text-white">
                {value}
              </span>
              <div className="mt-2 text-sm flex items-center gap-1">
                {hasTrend && value > 0 && (
                  <TrendUp className="text-emerald-600 shrink-0" size={14} />
                )}
                <span
                  className={
                    hasTrend && value > 0
                      ? "text-emerald-600"
                      : "text-slate-500 dark:text-slate-400"
                  }
                >
                  {subText}
                </span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
