"use client";

import type { ChatMessage } from "@/types/agent";

/** Aura active research flow: user bubble right-aligned, primary fill, rounded-tr-none */
export function UserMessage({ message }: { message: ChatMessage }) {
  return (
    <div className="flex justify-end gap-4 max-w-4xl ml-auto">
      <div className="bg-primary text-white px-5 py-3 rounded-2xl rounded-tr-none shadow-lg shadow-primary/20 max-w-[85%]">
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
      </div>
      <div className="size-10 rounded-full bg-slate-700 shrink-0 flex items-center justify-center text-slate-400 text-sm font-semibold">
        U
      </div>
    </div>
  );
}
