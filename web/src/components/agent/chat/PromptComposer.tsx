"use client";

import { useState, useRef, useEffect } from "react";
import { PaperPlaneTilt, Paperclip, Microphone } from "@phosphor-icons/react";

interface PromptComposerProps {
  onSubmit: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

/** Aura active research flow: rounded-2xl border, attach + mic + send, hint "Use / to trigger commands" */
export function PromptComposer({
  onSubmit,
  disabled = false,
  placeholder = "Ask Aura to refine research or start a new task...",
}: PromptComposerProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSubmit(trimmed);
    setValue("");
  };

  return (
    <div className="space-y-3">
      <form
        onSubmit={handleSubmit}
        className="relative group bg-surface-dark border border-border-dark rounded-2xl focus-within:ring-2 focus-within:ring-primary/40 focus-within:border-primary transition-all shadow-sm"
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          placeholder={placeholder}
          rows={1}
          disabled={disabled}
          className="w-full bg-transparent border-none rounded-2xl py-4 pl-4 pr-32 text-slate-100 placeholder-slate-500 focus:ring-0 resize-none custom-scrollbar text-sm"
        />
        <div className="absolute right-3 bottom-3 flex items-center gap-2">
          <button
            type="button"
            className="p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-lg"
            aria-label="Attach file"
          >
            <Paperclip className="text-lg" />
          </button>
          <button
            type="button"
            className="p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-lg"
            aria-label="Voice input"
          >
            <Microphone className="text-lg" />
          </button>
          <button
            type="submit"
            disabled={!value.trim() || disabled}
            className="size-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/25 hover:scale-105 transition-transform active:scale-95 disabled:opacity-40 disabled:pointer-events-none disabled:hover:scale-100"
            aria-label="Send"
          >
            <PaperPlaneTilt className="text-lg" weight="fill" />
          </button>
        </div>
      </form>
      <div className="flex items-center justify-center gap-6">
        <span className="flex items-center gap-1.5 text-[11px] text-slate-400">
          <span className="text-xs">💡</span>
          Use / to trigger commands
        </span>
      </div>
    </div>
  );
}
