"use client";

import { useState } from "react";
import type { ResultTabId } from "@/types/agent";
import type { Source } from "@/types/agent";
import type { ChartData, MapData, GeographyData, GeneratedImage } from "@/types/agent";
import { SourceCard } from "../research/SourceCard";
import { GeneratedImageCard } from "./GeneratedImageCard";
import { ChartCard } from "./ChartCard";
import { MapCard } from "./MapCard";
import { GeographyInfoCard } from "./GeographyInfoCard";
import { FileText, ListBullets, Image, MapTrifold, Database } from "@phosphor-icons/react";

const tabs: { id: ResultTabId; label: string; icon: React.ReactNode }[] = [
  { id: "answer", label: "Answer", icon: <FileText size={18} /> },
  { id: "sources", label: "Sources", icon: <ListBullets size={18} /> },
  { id: "visuals", label: "Visuals", icon: <Image size={18} /> },
  { id: "maps", label: "Maps", icon: <MapTrifold size={18} /> },
  { id: "data", label: "Data", icon: <Database size={18} /> },
];

interface ResultTabsProps {
  sources: Source[];
  images: GeneratedImage[];
  charts: ChartData[];
  maps: MapData[];
  geography: GeographyData[];
}

export function ResultTabs({
  sources,
  images,
  charts,
  maps,
  geography,
}: ResultTabsProps) {
  const [active, setActive] = useState<ResultTabId>("answer");

  return (
    <div className="flex flex-col h-full">
      <div className="flex border-b border-agent-border shrink-0 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActive(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              active === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        {active === "sources" && (
          <div className="space-y-3">
            {sources.map((s) => (
              <SourceCard key={s.id} source={s} />
            ))}
          </div>
        )}
        {active === "visuals" && (
          <div className="space-y-4">
            {images.length > 0 && (
              <div>
                <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Images</h4>
                <div className="grid gap-3">
                  {images.map((img) => (
                    <GeneratedImageCard key={img.id} image={img} />
                  ))}
                </div>
              </div>
            )}
            {charts.length > 0 && (
              <div>
                <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Charts</h4>
                <div className="grid gap-3">
                  {charts.map((c) => (
                    <ChartCard key={c.id} chart={c} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        {active === "maps" && (
          <div className="space-y-3">
            {maps.map((m) => (
              <MapCard key={m.id} map={m} />
            ))}
          </div>
        )}
        {active === "data" && (
          <div className="space-y-3">
            {geography.map((g) => (
              <GeographyInfoCard key={g.id} data={g} />
            ))}
          </div>
        )}
        {active === "answer" && (
          <p className="text-slate-500 text-sm">Final answer is shown in the chat thread.</p>
        )}
      </div>
    </div>
  );
}
