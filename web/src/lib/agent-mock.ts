/**
 * Mock data for the Agent Workspace: research steps, messages, sources, and rich outputs.
 * Replace with real API/streaming when backend is ready.
 */

import type {
  ChatMessage,
  ResearchStep,
  ResearchStepKind,
  Source,
  ChartData,
  MapData,
  GeographyData,
  GeneratedImage,
} from "@/types/agent";

const stepLabels: Record<ResearchStepKind, string> = {
  understanding: "Understanding query",
  planning: "Planning approach",
  searching: "Searching",
  extracting: "Extracting sources",
  analysing: "Analysing",
  comparing: "Comparing",
  synthesising: "Synthesising",
  producing: "Producing answer",
};

/** Create steps with `doneCount` steps done and the next one active (or all done if doneCount >= 8). */
export function createSteps(activeIndex: number, doneCount: number): ResearchStep[] {
  const kinds: ResearchStepKind[] = [
    "understanding",
    "planning",
    "searching",
    "extracting",
    "analysing",
    "comparing",
    "synthesising",
    "producing",
  ];
  return kinds.map((kind, i) => ({
    id: `step-${i}`,
    kind,
    status: i < doneCount ? "done" : i === doneCount ? "active" : "pending",
    label: stepLabels[kind],
    detail:
      i === doneCount && kind === "searching"
        ? "3 queries · 12 results"
        : i === doneCount && kind === "extracting"
          ? "4 pages extracted"
          : undefined,
    startedAt: i <= doneCount ? new Date(Date.now() - (doneCount - i) * 4000).toISOString() : undefined,
    completedAt: i < doneCount ? new Date(Date.now() - (doneCount - 1 - i) * 4000).toISOString() : undefined,
    toolCalls:
      kind === "searching" && i <= doneCount
        ? [
            { id: "t1", name: "search_web", status: "done" as const, summary: "EV market Europe" },
            { id: "t2", name: "search_web", status: i === doneCount ? ("running" as const) : "done", summary: "Charging infrastructure" },
          ]
        : undefined,
  }));
}

export const mockSources: Source[] = [
  {
    id: "src-1",
    title: "European EV Market Report 2025",
    url: "https://example.com/ev-report-2025",
    snippet: "The European electric vehicle market is projected to reach €120B by 2028, with charging infrastructure growing 40% YoY.",
    domain: "example.com",
    relevance: 0.95,
  },
  {
    id: "src-2",
    title: "Charging Infrastructure Investment",
    url: "https://example.com/charging-investment",
    snippet: "Major OEMs and energy companies are investing in fast-charging networks across the EU.",
    domain: "example.com",
    relevance: 0.88,
  },
  {
    id: "src-3",
    title: "Policy and Subsidies Overview",
    url: "https://example.com/ev-policy",
    snippet: "National incentives and EU regulations are accelerating EV adoption.",
    domain: "example.com",
    relevance: 0.82,
  },
];

export const mockCharts: ChartData[] = [
  {
    id: "chart-1",
    type: "bar",
    title: "EV market size by region (€B)",
    description: "Europe leads in growth rate.",
    data: { EU: 45, US: 38, China: 82 },
  },
  {
    id: "chart-2",
    type: "line",
    title: "Charging points growth",
    description: "2022–2028 projection.",
    data: { "2022": 320, "2024": 520, "2026": 880, "2028": 1400 },
  },
];

export const mockMaps: MapData[] = [
  {
    id: "map-1",
    title: "Charging coverage in Europe",
    description: "Density of public charging points.",
    region: "Europe",
    lat: 50.5,
    lng: 10.0,
    zoom: 4,
  },
];

export const mockGeography: GeographyData[] = [
  {
    id: "geo-1",
    place: "European Union",
    country: "EU",
    region: "Western Europe",
    facts: ["Largest EV incentive programs", "~2.5M public charging points by 2030", "Fit for 55 targets"],
    coordinates: { lat: 50.5, lng: 10.0 },
  },
];

export const mockImages: GeneratedImage[] = [
  {
    id: "img-1",
    url: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800",
    prompt: "Electric vehicle charging station at night",
    alt: "EV charging station",
  },
];

export const mockMessages: ChatMessage[] = [
  {
    id: "msg-1",
    role: "user",
    content: "What's the current state of the EV charging market in Europe? Include key numbers and a map if useful.",
    createdAt: new Date(Date.now() - 120000).toISOString(),
  },
  {
    id: "msg-2",
    role: "assistant",
    content: "Here’s a concise overview of the EV charging market in Europe.\n\n**Market size**\nThe European EV market is projected to reach roughly €120B by 2028, with charging infrastructure growing at around 40% YoY in key markets.\n\n**Infrastructure**\nMajor OEMs and energy companies are investing heavily in fast-charging networks. Public charging points are expected to reach approximately 2.5M by 2030 under current plans.\n\n**Policy**\nNational incentives and EU regulations (including Fit for 55) are accelerating adoption. I’ve attached a regional breakdown chart, a map of charging coverage, and source links below.",
    createdAt: new Date(Date.now() - 30000).toISOString(),
    parts: [
      { type: "text", text: "Here's a concise overview of the EV charging market in Europe.\n\n**Market size**\nThe European EV market is projected to reach roughly €120B by 2028, with charging infrastructure growing at around 40% YoY in key markets.\n\n**Infrastructure**\nMajor OEMs and energy companies are investing heavily in fast-charging networks. Public charging points are expected to reach approximately 2.5M by 2030 under current plans.\n\n**Policy**\nNational incentives and EU regulations (including Fit for 55) are accelerating adoption. I've attached a regional breakdown chart, a map of charging coverage, and source links below." },
      { type: "sources", sourceIds: ["src-1", "src-2", "src-3"] },
    ],
  },
];

export function getMockResearchSteps(phase: "searching" | "analysing" | "done"): ResearchStep[] {
  const done =
    phase === "done" ? 8 : phase === "analysing" ? 5 : 3;
  return createSteps(phase === "done" ? 7 : done, done);
}

export function getMockSession(phase: "searching" | "analysing" | "done" = "done") {
  return {
    id: "session-1",
    title: "EV charging market in Europe",
    createdAt: new Date(Date.now() - 120000).toISOString(),
    updatedAt: new Date().toISOString(),
    messages: mockMessages,
    steps: getMockResearchSteps(phase),
    sources: mockSources,
    images: mockImages,
    charts: mockCharts,
    maps: mockMaps,
    geography: mockGeography,
    isActive: phase !== "done",
  };
}

export const suggestedPrompts = [
  "Compare EV adoption in Germany vs France",
  "Summarise recent AI regulation in the EU",
  "Market size for heat pumps in Europe 2025–2030",
  "Key risks in the semiconductor supply chain",
];
