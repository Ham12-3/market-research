"use client";

import { Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import type { ReportStatus } from "@/lib/dashboard-data";

const COLORS = ["#10b981", "#1111d4", "#94a3b8"];
const LABELS = ["Done", "Active", "Queue"];

export function ReportStatusCard({ reportStatus }: { reportStatus: ReportStatus }) {
  const data = [
    { name: "Done", value: reportStatus.done, color: COLORS[0] },
    { name: "Active", value: reportStatus.active, color: COLORS[1] },
    { name: "Queue", value: reportStatus.queue, color: COLORS[2] },
  ].filter((d) => d.value > 0);

  if (reportStatus.total === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
            Report Status
          </h3>
          <div className="h-48 flex items-center justify-center text-slate-500 dark:text-slate-400 text-sm">
            No reports yet
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
          Report Status
        </h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={64}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => [value, ""]}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid var(--slate-200)",
                }}
              />
              <Legend
                formatter={(value, entry) => (
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {value} ({entry.payload?.value ?? 0})
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 mt-4 text-sm flex-wrap">
          <div className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[0] }}
            />
            <span className="text-slate-600 dark:text-slate-400">
              Done ({reportStatus.done})
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[1] }}
            />
            <span className="text-slate-600 dark:text-slate-400">
              Active ({reportStatus.active})
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[2] }}
            />
            <span className="text-slate-600 dark:text-slate-400">
              Queue ({reportStatus.queue})
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
