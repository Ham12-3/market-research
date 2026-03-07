"use client";

import type { ChartData } from "@/types/agent";

export function ChartCard({ chart }: { chart: ChartData }) {
  const entries = Object.entries(chart.data);
  const max = Math.max(...entries.map(([, v]) => Number(v) || 0), 1);

  return (
    <div className="rounded-xl border border-agent-border bg-agent-surface p-4">
      <h4 className="text-sm font-semibold text-slate-200 mb-1">{chart.title}</h4>
      {chart.description && (
        <p className="text-xs text-slate-500 mb-3">{chart.description}</p>
      )}
      {chart.loading ? (
        <div className="h-32 rounded-lg bg-slate-800/50 animate-pulse flex items-end justify-around gap-2 p-2">
          {[40, 65, 45, 80].map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-slate-600 rounded-t"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      ) : chart.type === "bar" && entries.length > 0 ? (
        <div className="h-32 flex items-end justify-around gap-2">
          {entries.map(([label, value]) => (
            <div key={label} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full rounded-t bg-primary/60 min-h-[4px] transition-all"
                style={{ height: `${(Number(value) / max) * 100}%` }}
              />
              <span className="text-xs text-slate-500 truncate w-full text-center">{label}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="h-32 flex items-center justify-center text-slate-500 text-sm">
          Chart: {chart.type}
        </div>
      )}
    </div>
  );
}
