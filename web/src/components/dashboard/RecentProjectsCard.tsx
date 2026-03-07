"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChartBar, FirstAid } from "@phosphor-icons/react";
import type { RecentProject } from "@/lib/dashboard-data";

const statusTabs = [
  { id: "in_progress", label: "In Progress" },
  { id: "review", label: "Review" },
  { id: "complete", label: "Complete" },
];

const iconByIndex = [ChartBar, FirstAid];
const iconClassByIndex = [
  "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
  "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400",
];

export function RecentProjectsCard({
  projects,
}: {
  projects: RecentProject[];
}) {
  const [tab, setTab] = useState("in_progress");

  const filtered =
    tab === "in_progress"
      ? projects.filter((p) => p.status === "in_progress" || p.status === "draft")
      : tab === "review"
        ? projects.filter((p) => p.status === "review")
        : projects.filter((p) => p.status === "complete");

  return (
    <Card className="overflow-hidden">
      <CardHeader className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-row justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Recent Projects
        </h3>
        <Link
          href="/app/projects"
          className="text-primary hover:text-primary/80 text-sm font-medium"
        >
          View All
        </Link>
      </CardHeader>
      <div className="flex border-b border-slate-200 dark:border-slate-800 px-4">
        {statusTabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-4 py-3 border-b-2 text-sm font-medium transition-colors ${
              tab === id
                ? "border-primary text-primary"
                : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <CardContent className="p-6 space-y-4">
        {filtered.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400 text-sm py-4">
            No projects in this status.
          </p>
        ) : (
          filtered.slice(0, 5).map((p, i) => {
            const Icon = iconByIndex[i % iconByIndex.length];
            const iconClass = iconClassByIndex[i % iconClassByIndex.length];
            return (
              <Link
                key={p.id}
                href={`/app/projects/${p.id}`}
                className="group flex items-center justify-between p-4 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-primary/30 hover:shadow-md transition-all bg-white dark:bg-slate-900 cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className={`h-12 w-12 rounded-lg flex items-center justify-center shrink-0 ${iconClass}`}
                  >
                    <Icon className="text-2xl" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-slate-900 dark:text-white font-semibold text-base group-hover:text-primary transition-colors truncate">
                      {p.name}
                    </h4>
                    <p className="text-slate-500 dark:text-slate-400 text-sm truncate">
                      {p.description || "—"} • {p.pendingInterviews} interview
                      {p.pendingInterviews !== 1 ? "s" : ""} pending
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="flex -space-x-2">
                    {p.memberInitials.slice(0, 2).map((init, j) => (
                      <div
                        key={j}
                        className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-white dark:border-slate-900 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300"
                      >
                        {init}
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {p.progress}%
                    </span>
                    <div className="w-24 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-1 overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
