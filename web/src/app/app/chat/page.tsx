"use client";

import { useChat } from "@ai-sdk/react";
import type { ChatMessage } from "@/app/api/chat/route";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MagicWand } from "@phosphor-icons/react";

export default function ResearchChatPage() {
  const { messages, sendMessage, status } = useChat<ChatMessage>();

  const isLoading = status === "streaming" || status === "submitted";

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-[calc(100vh-8rem)]">
      <Card className="flex-1 flex flex-col min-h-0">
        <CardHeader className="flex-shrink-0 px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <MagicWand className="text-primary text-xl" weight="fill" />
            Research Agent
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Ask about markets, companies, or trends. I’ll search the web and summarize with sources.
          </p>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col min-h-0 p-0">
          {/* Message list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.length === 0 && (
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Example: “What’s the current size of the EV charging market in Europe?” or “Summarize recent news about Tesla.”
              </p>
            )}
            {messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.role === "user"
                    ? "flex justify-end"
                    : "flex justify-start"
                }
              >
                <div
                  className={
                    message.role === "user"
                      ? "max-w-[85%] rounded-xl bg-primary/10 text-slate-900 dark:text-slate-100 px-4 py-3"
                      : "max-w-[85%] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-4 py-3"
                  }
                >
                  <div className="flex flex-col gap-2">
                    {message.parts?.map((part: { type: string; text?: string }, idx: number) => {
                      if (part.type === "text") {
                        return (
                          <div
                            key={`${message.id}-${idx}`}
                            className="whitespace-pre-wrap text-sm leading-relaxed"
                          >
                            {part.text}
                          </div>
                        );
                      }
                      if (
                        part.type === "tool-search_web" ||
                        part.type === "tool-extract_url"
                      ) {
                        return (
                          <div
                            key={`${message.id}-${idx}`}
                            className="text-xs text-slate-500 dark:text-slate-400 mt-1"
                          >
                            Used {part.type.replace("tool-", "")} → result
                            included in context
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form
            className="flex-shrink-0 p-4 border-t border-slate-200 dark:border-slate-800"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const input = form.querySelector("input[name='message']") as HTMLInputElement;
              const text = input?.value?.trim();
              if (!text || isLoading) return;
              sendMessage({ text });
              input.value = "";
            }}
          >
            <div className="flex gap-2">
              <input
                name="message"
                type="text"
                placeholder="Ask for market research..."
                className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                disabled={isLoading}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Researching…" : "Send"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
