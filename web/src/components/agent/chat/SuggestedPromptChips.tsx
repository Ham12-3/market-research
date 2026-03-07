"use client";

import { memo } from "react";

interface SuggestedPromptChipsProps {
  prompts: string[];
  onSelect: (prompt: string) => void;
}

function SuggestedPromptChipsComponent({ prompts, onSelect }: SuggestedPromptChipsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          type="button"
          onClick={() => onSelect(prompt)}
          className="px-4 py-2 rounded-xl border border-border-dark bg-surface-dark/50 text-slate-300 text-sm hover:bg-white/5 hover:border-primary/30 transition-all"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}

export const SuggestedPromptChips = memo(SuggestedPromptChipsComponent);
