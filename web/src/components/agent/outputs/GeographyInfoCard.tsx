"use client";

import type { GeographyData } from "@/types/agent";
import { MapPin } from "@phosphor-icons/react";

export function GeographyInfoCard({ data }: { data: GeographyData }) {
  return (
    <div className="rounded-xl border border-agent-border bg-agent-surface p-4">
      <div className="flex items-center gap-2 text-slate-200 font-medium">
        <MapPin className="text-primary shrink-0" size={18} weight="fill" />
        <span>{data.place}</span>
      </div>
      {(data.country || data.region) && (
        <p className="text-slate-500 text-xs mt-1">
          {[data.region, data.country].filter(Boolean).join(" · ")}
        </p>
      )}
      <ul className="mt-3 space-y-1.5">
        {data.facts.map((fact, i) => (
          <li key={i} className="text-slate-400 text-sm flex items-start gap-2">
            <span className="text-emerald-500/80 mt-0.5">•</span>
            <span>{fact}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
