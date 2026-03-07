"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle,
  MicrophoneStage,
  UserPlus,
  FileText,
} from "@phosphor-icons/react";
import type { ActivityItem } from "@/lib/dashboard-data";

function formatTimeAgo(date: Date): string {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

function getActivityConfig(action: string): {
  Icon: typeof CheckCircle;
  bgClass: string;
  label: string;
} {
  if (action.includes("report")) {
    return {
      Icon: CheckCircle,
      bgClass: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
      label: "Report Generated",
    };
  }
  if (action.includes("interview")) {
    return {
      Icon: MicrophoneStage,
      bgClass: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
      label: "Interview Uploaded",
    };
  }
  if (action.includes("team")) {
    return {
      Icon: UserPlus,
      bgClass: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
      label: "Team Added",
    };
  }
  return {
    Icon: FileText,
    bgClass: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400",
    label: action.replace(/_/g, " "),
  };
}

export function RecentActivityCard({ activity }: { activity: ActivityItem[] }) {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
          Recent Activity
        </h3>
        <div className="space-y-6 relative">
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-slate-200 dark:via-slate-700 to-transparent" />
          {activity.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              No recent activity
            </p>
          ) : (
            activity.slice(0, 5).map((item) => {
              const { Icon, bgClass, label } = getActivityConfig(item.action);
              let detail = item.projectName || "";
              try {
                const meta = item.metadata ? JSON.parse(item.metadata) : {};
                if (meta.title) detail = meta.title;
                else if (meta.name) detail = `${meta.name} — ${detail}`;
              } catch {
                // ignore
              }
              return (
                <div
                  key={item.id}
                  className="relative flex items-start gap-4 pl-4"
                >
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 border-white dark:border-slate-900 shrink-0 z-10 ${bgClass}`}
                  >
                    <Icon className="text-lg" weight="bold" />
                  </div>
                  <div className="flex-1 min-w-0 p-4 rounded-lg border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">
                        {label}
                      </span>
                      <time className="text-xs font-medium text-primary shrink-0">
                        {formatTimeAgo(item.createdAt)}
                      </time>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-xs truncate">
                      {detail}
                      {item.projectName && ` • ${item.projectName}`}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}
