"use client";

import type { ResearchStep } from "@/types/agent";
import { CheckCircle, Globe, ChartLine } from "@phosphor-icons/react";

/** Aura active research flow: workflow card with vertical timeline (check / primary pulse / pending) */
export function ResearchWorkflowCard({ steps }: { steps: ResearchStep[] }) {
  if (steps.length === 0) return null;

  return (
    <div className="flex gap-4 max-w-4xl">
      <div className="size-10 shrink-0" aria-hidden />
      <div className="flex-1 bg-surface-dark rounded-2xl border border-border-dark overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-border-dark flex items-center justify-between bg-white/5">
          <div className="flex items-center gap-2">
            <ChartLine className="text-primary text-xl" weight="duotone" />
            <h3 className="font-bold text-white text-sm">
              Research Workflow
            </h3>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
            In Progress
          </span>
        </div>
        <div className="p-6 relative">
          <div className="absolute left-[39px] top-10 bottom-10 w-0.5 bg-slate-100 dark:bg-border-dark" />
          <div className="space-y-8 relative">
            {steps.map((step, i) => {
              const isDone = step.status === "done";
              const isActive = step.status === "active";
              const isPending = step.status === "pending";
              return (
                <div
                  key={step.id}
                  className={`flex items-start gap-4 ${isPending ? "opacity-40" : ""}`}
                >
                  <div className="relative z-10 flex items-center justify-center size-8 rounded-full shrink-0">
                    {isDone ? (
                      <div className="size-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20">
                        <CheckCircle size={18} weight="fill" />
                      </div>
                    ) : isActive ? (
                      <div className="size-8 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20 animate-pulse">
                        <Globe size={18} weight="duotone" />
                      </div>
                    ) : (
                      <div className="size-8 rounded-full bg-border-dark text-slate-500 flex items-center justify-center">
                        <ChartLine size={18} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                        <h4
                        className={`text-sm font-semibold ${
                          isActive
                            ? "text-primary"
                            : "text-white"
                        }`}
                      >
                        {step.label}
                      </h4>
                      {isActive && (
                        <span className="flex gap-1">
                          <span className="w-1 h-1 bg-primary rounded-full animate-bounce" />
                          <span
                            className="w-1 h-1 bg-primary rounded-full animate-bounce"
                            style={{ animationDelay: "-0.15s" }}
                          />
                          <span
                            className="w-1 h-1 bg-primary rounded-full animate-bounce"
                            style={{ animationDelay: "-0.3s" }}
                          />
                        </span>
                      )}
                    </div>
                    {step.detail && (
                      <p className="text-xs text-slate-500 mt-1">{step.detail}</p>
                    )}
                    {isActive && step.toolCalls && step.toolCalls.length > 0 && (
                      <div className="mt-3 bg-border-dark/50 rounded-lg p-3 border border-border-dark">
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-2">
                          <Globe className="text-xs" />
                          {step.toolCalls.find((t) => t.status === "running")?.summary ??
                            "Running..."}
                        </div>
                        <div className="w-full bg-border-dark rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-primary h-full rounded-full transition-all"
                            style={{ width: "65%" }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
