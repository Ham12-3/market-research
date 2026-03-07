"use client";

import type { MapData } from "@/types/agent";

export function MapCard({ map }: { map: MapData }) {
  return (
    <div className="rounded-xl border border-agent-border bg-agent-surface overflow-hidden">
      <div className="aspect-video bg-slate-800/50 flex items-center justify-center">
        {map.loading ? (
          <div className="w-full h-full animate-pulse bg-slate-700/30 flex items-center justify-center">
            <span className="text-slate-500 text-sm">Loading map…</span>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
            <div className="text-center p-4">
              <p className="text-slate-400 text-sm font-medium">{map.title}</p>
              {map.region && (
                <p className="text-slate-500 text-xs mt-1">{map.region}</p>
              )}
              <p className="text-slate-600 text-xs mt-3">
                Map placeholder · Connect to map provider
              </p>
            </div>
          </div>
        )}
      </div>
      {map.description && (
        <p className="p-2 text-xs text-slate-500 border-t border-agent-border">
          {map.description}
        </p>
      )}
    </div>
  );
}
