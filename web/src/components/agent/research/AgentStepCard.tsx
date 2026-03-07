"use client";

import type { ResearchStep } from "@/types/agent";
import { CheckCircle, Circle, CircleNotch } from "@phosphor-icons/react";

export function AgentStepCard({ step }: { step: ResearchStep }) {
  const isDone = step.status === "done";
  const isActive = step.status === "active";

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 transition-all ${
        isActive
          ? "border-primary/40 bg-primary/10 animate-step-active"
          : isDone
            ? "border-emerald-500/20 bg-emerald-500/5"
            : "border-agent-border bg-agent-surface opacity-60"
      }`}
    >
      <div className="shrink-0 mt-0.5">
        {isDone ? (
          <CheckCircle className="text-emerald-400" size={20} weight="fill" />
        ) : isActive ? (
          <CircleNotch className="text-primary animate-spin" size={20} />
        ) : (
          <Circle className="text-slate-500" size={20} />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium ${
            isActive ? "text-primary" : isDone ? "text-slate-300" : "text-slate-500"
          }`}
        >
          {step.label}
        </p>
        {step.detail && (
          <p className="text-xs text-slate-500 mt-0.5">{step.detail}</p>
        )}
        {step.toolCalls && step.toolCalls.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {step.toolCalls.map((t) => (
              <span
                key={t.id}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs ${
                  t.status === "done"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : t.status === "running"
                      ? "bg-primary/20 text-primary"
                      : "bg-slate-500/20 text-slate-400"
                }`}
              >
                {t.name}
                {t.summary && <span className="opacity-80">· {t.summary}</span>}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
