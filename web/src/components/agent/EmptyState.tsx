"use client";

import { memo } from "react";

/** Aura flagship: welcome header + subtle glow + command bar style */
function EmptyStateComponent() {
  return (
    <div className="max-w-3xl mx-auto space-y-12 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="space-y-2 relative">
        <h2 className="text-4xl font-extrabold tracking-tight text-white">
          Good morning, Aura.
        </h2>
        <p className="text-slate-400 text-lg">
          Start a new research task or choose a suggestion below.
        </p>
      </div>
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-blue-500/30 rounded-2xl blur opacity-25 group-focus-within:opacity-100 transition-opacity" />
        <div className="relative aura-glass rounded-2xl h-16 flex items-center px-6 gap-4 border-white/10">
          <span className="text-primary text-2xl">⌘</span>
          <span className="flex-1 text-lg placeholder:text-slate-500 text-white/80">
            Command your agents... (⌘ + K)
          </span>
          <div className="flex gap-1">
            <kbd className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] text-slate-400">
              CMD
            </kbd>
            <kbd className="px-2 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] text-slate-400">
              K
            </kbd>
          </div>
        </div>
      </div>
    </div>
  );
}

export const EmptyState = memo(EmptyStateComponent);
