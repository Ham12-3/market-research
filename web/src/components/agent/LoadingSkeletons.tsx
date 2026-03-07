"use client";

export function MessageSkeleton() {
  return (
    <div className="flex justify-start">
      <div className="max-w-[85%] rounded-2xl border border-agent-border bg-agent-surface p-4 space-y-2">
        <div className="h-3 w-full rounded bg-slate-700/50 animate-pulse" />
        <div className="h-3 w-4/5 rounded bg-slate-700/50 animate-pulse" />
        <div className="h-3 w-3/5 rounded bg-slate-700/50 animate-pulse" />
      </div>
    </div>
  );
}

export function StepSkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-agent-border px-3 py-2.5">
      <div className="h-5 w-5 rounded-full bg-slate-700/50 animate-pulse shrink-0" />
      <div className="flex-1 space-y-1">
        <div className="h-3 w-32 rounded bg-slate-700/50 animate-pulse" />
        <div className="h-2 w-24 rounded bg-slate-700/30 animate-pulse" />
      </div>
    </div>
  );
}
