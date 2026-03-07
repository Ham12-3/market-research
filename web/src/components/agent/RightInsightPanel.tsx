"use client";

import { useState } from "react";
import type { ResearchStep } from "@/types/agent";
import type { Source } from "@/types/agent";
import type { ChartData, MapData, GeographyData, GeneratedImage } from "@/types/agent";
import { AgentStatusTimeline } from "./research/AgentStatusTimeline";
import { ResultTabs } from "./outputs/ResultTabs";
import { DotsThree } from "@phosphor-icons/react";

export interface PulseFeedItem {
  id: string;
  text: string;
  time: string;
  primary: boolean;
}

export interface AgentActivity {
  name: string;
  status: "Processing" | "Complete" | "Idle";
  pct: number;
  detail: string;
}

interface RightInsightPanelProps {
  steps: ResearchStep[];
  sources: Source[];
  images: GeneratedImage[];
  charts: ChartData[];
  maps: MapData[];
  geography: GeographyData[];
  isActive: boolean;
  pulseFeed?: PulseFeedItem[];
  /** When provided (e.g. from useAgentSessionLive), overrides derived status for dynamic Agent Activity. */
  agentActivity?: AgentActivity;
}

// Derive status from steps when agentActivity is not provided (fallback)
function getAgentStatusFromSteps(steps: ResearchStep[]) {
  const active = steps.find((s) => s.status === "active");
  const doneCount = steps.filter((s) => s.status === "done").length;
  const total = steps.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;
  return {
    name: active?.label ?? (doneCount > 0 ? steps[doneCount - 1]?.label : "Synthetix"),
    status: (active ? "Processing" : doneCount >= total ? "Complete" : "Idle") as AgentActivity["status"],
    pct,
    detail: active?.detail ?? (doneCount >= total ? "Research complete." : "Waiting for next prompt."),
  };
}

const defaultPulseFeed: PulseFeedItem[] = [
  { id: "p1", text: "Synthetix generated a report.", time: "12m ago", primary: true },
  { id: "p2", text: "Auto-Triage successfully moved 14 leads.", time: "45m ago", primary: false },
];

export function RightInsightPanel({
  steps,
  sources,
  images,
  charts,
  maps,
  geography,
  isActive,
  pulseFeed = defaultPulseFeed,
  agentActivity,
}: RightInsightPanelProps) {
  const [showTimeline, setShowTimeline] = useState(true);
  const status = agentActivity ?? getAgentStatusFromSteps(steps);

  return (
    <aside className="w-80 border-l border-border-dark bg-surface-dark/30 flex flex-col shrink-0">
      <div className="p-6 border-b border-border-dark flex items-center justify-between">
        <h3 className="font-bold text-sm tracking-tight text-white">Agent Activity</h3>
        <button
          type="button"
          className="p-1 text-slate-500 hover:text-slate-300 rounded"
          aria-label="More"
        >
          <DotsThree className="text-lg" weight="bold" />
        </button>
      </div>
      <div className="flex-1 p-6 space-y-8 overflow-y-auto custom-scrollbar">
        {/* Agent status card (Aura flagship) */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/10 text-primary">
                <span className="text-lg font-bold">S</span>
              </div>
              <div
                className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-surface-dark ${
                  isActive ? "bg-emerald-500" : "bg-slate-600"
                }`}
              />
            </div>
            <div>
              <p className="text-sm font-bold text-white">{status.name}</p>
              <p
                className={`text-[10px] uppercase font-bold tracking-widest ${
                  isActive ? "text-emerald-500" : "text-slate-500"
                }`}
              >
                {status.status}
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-slate-500">
              <span>TASK COMPLETION</span>
              <span>{status.pct}%</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${status.pct}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed italic">
              &ldquo;{status.detail}&rdquo;
            </p>
          </div>
        </div>

        {/* Collapsible Research Workflow (existing timeline) */}
        {steps.length > 0 && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setShowTimeline(!showTimeline)}
              className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-slate-300"
            >
              {showTimeline ? "Hide" : "Show"} workflow
            </button>
            {showTimeline && (
              <div className="space-y-2">
                <AgentStatusTimeline steps={steps} />
              </div>
            )}
          </div>
        )}

        {/* Pulse Feed (Aura flagship) */}
        <div className="space-y-4 pt-4 border-t border-white/5">
          <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Pulse Feed
          </h4>
          <div className="space-y-4">
            {pulseFeed.length === 0 ? (
              <p className="text-[11px] text-slate-500 italic">Send a message to see activity.</p>
            ) : (
              pulseFeed.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div
                    className={`w-1 rounded-full shrink-0 ${
                      item.primary ? "bg-primary/30" : "bg-white/10"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-slate-300">{item.text}</p>
                    {item.time ? (
                      <p className="text-[10px] text-slate-600">{item.time}</p>
                    ) : null}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Result tabs (sources, visuals, etc.) */}
        <div className="pt-4 border-t border-white/5">
          <ResultTabs
            sources={sources}
            images={images}
            charts={charts}
            maps={maps}
            geography={geography}
          />
        </div>
      </div>
      <div className="p-6 bg-gradient-to-t from-surface-dark to-transparent shrink-0">
        <button
          type="button"
          className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/5 text-slate-300 rounded-xl text-xs font-bold transition-all"
        >
          Open Console
        </button>
      </div>
    </aside>
  );
}
