"use client";

import { SourceCard } from "./SourceCard";
import { mockSources } from "@/lib/agent-mock";
import type { Source } from "@/types/agent";

interface CitationListProps {
  sourceIds: string[];
  sources?: Source[];
}

export function CitationList({ sourceIds, sources = mockSources }: CitationListProps) {
  const list = sourceIds
    .map((id) => sources.find((s) => s.id === id))
    .filter(Boolean) as Source[];

  if (list.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Sources</p>
      <div className="grid gap-2">
        {list.map((source) => (
          <SourceCard key={source.id} source={source} />
        ))}
      </div>
    </div>
  );
}
