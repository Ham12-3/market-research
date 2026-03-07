"use client";

import type { ChatMessage, Source } from "@/types/agent";
import { CitationList } from "../research/CitationList";
import { Sparkle } from "@phosphor-icons/react";

/** Aura active research flow: assistant with avatar, rounded-tl-none, optional workflow card */
export function AssistantMessage({
  message,
  sources,
}: {
  message: ChatMessage;
  sources?: Source[];
}) {
  const parts = message.parts ?? [{ type: "text" as const, text: message.content }];

  return (
    <div className="flex gap-4 max-w-4xl">
      <div className="size-10 rounded-full bg-primary flex items-center justify-center shrink-0">
        <Sparkle className="text-white" weight="fill" size={20} />
      </div>
      <div className="flex-1 space-y-6 min-w-0">
        <div className="bg-surface-dark px-6 py-4 rounded-2xl rounded-tl-none border border-border-dark shadow-sm">
          <div className="space-y-3">
            {parts.map((part, idx) => {
              if (part.type === "text") {
                return (
                  <div
                    key={idx}
                    className="text-slate-200 text-sm leading-relaxed prose prose-invert prose-sm max-w-none"
                  >
                    {part.text.split("\n").map((line, i) => (
                      <p key={i} className="mb-2 last:mb-0">
                        {line.split(/(\*\*[^*]+\*\*)/g).map((seg, j) =>
                          seg.startsWith("**") && seg.endsWith("**") ? (
                            <strong
                              key={j}
                              className="font-semibold text-slate-100"
                            >
                              {seg.slice(2, -2)}
                            </strong>
                          ) : (
                            seg
                          )
                        )}
                      </p>
                    ))}
                  </div>
                );
              }
              if (part.type === "sources") {
                return (
                  <CitationList key={idx} sourceIds={part.sourceIds} sources={sources} />
                );
              }
              return null;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
