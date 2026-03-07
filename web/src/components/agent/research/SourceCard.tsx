"use client";

import type { Source } from "@/types/agent";
import { ArrowSquareOut } from "@phosphor-icons/react";

export function SourceCard({ source }: { source: Source }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl border border-agent-border bg-agent-surface p-3 hover:bg-white/5 hover:border-slate-500/50 transition-all group"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-slate-200 font-medium text-sm truncate group-hover:text-primary transition-colors">
            {source.title}
          </p>
          {source.domain && (
            <p className="text-slate-500 text-xs mt-0.5">{source.domain}</p>
          )}
          <p className="text-slate-400 text-xs mt-2 line-clamp-2">{source.snippet}</p>
        </div>
        <ArrowSquareOut className="shrink-0 text-slate-500 group-hover:text-primary transition-colors" size={18} />
      </div>
    </a>
  );
}
