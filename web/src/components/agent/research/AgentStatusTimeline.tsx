"use client";

import type { ResearchStep } from "@/types/agent";
import { AgentStepCard } from "./AgentStepCard";

export function AgentStatusTimeline({ steps }: { steps: ResearchStep[] }) {
  return (
    <div className="space-y-2">
      {steps.map((step) => (
        <AgentStepCard key={step.id} step={step} />
      ))}
    </div>
  );
}
