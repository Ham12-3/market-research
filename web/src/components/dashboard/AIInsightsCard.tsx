"use client";

import { Card, CardContent } from "@/components/ui/card";
import { MagicWand } from "@phosphor-icons/react";

type Insight = { projectName: string; summary: string };

export function AIInsightsCard({ insights }: { insights: Insight[] }) {
  const colors = [
    "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  ];

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-6">
          <MagicWand className="text-amber-500 text-xl" weight="fill" />
          AI Generated Insights
        </h3>
        {insights.length === 0 ? (
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            No insights yet. Run analysis on interviews to generate insights.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.slice(0, 4).map((insight, i) => (
              <div
                key={`${insight.projectName}-${i}`}
                className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
              >
                <span
                  className={`inline-block px-2 py-1 text-xs font-semibold rounded mb-2 ${
                    colors[i % colors.length]
                  }`}
                >
                  {insight.projectName}
                </span>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                  {insight.summary}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
