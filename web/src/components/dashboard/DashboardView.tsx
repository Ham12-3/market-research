"use client";

import type { DashboardData } from "@/lib/dashboard-data";
import { DashboardStatsCards } from "./DashboardStatsCards";
import { RecentProjectsCard } from "./RecentProjectsCard";
import { ReportStatusCard } from "./ReportStatusCard";
import { RecentActivityCard } from "./RecentActivityCard";
import { AIInsightsCard } from "./AIInsightsCard";

export function DashboardView({ data }: { data: DashboardData }) {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <DashboardStatsCards counts={data.counts} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <RecentProjectsCard projects={data.recentProjects} />
          <AIInsightsCard insights={data.insights} />
        </div>
        <div className="space-y-8">
          <ReportStatusCard reportStatus={data.reportStatus} />
          <RecentActivityCard activity={data.activity} />
        </div>
      </div>
    </div>
  );
}
