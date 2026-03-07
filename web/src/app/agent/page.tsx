"use client";

import { Fragment, useCallback } from "react";
import dynamic from "next/dynamic";
import { WorkspaceSidebar } from "@/components/agent/WorkspaceSidebar";
import { ChatMessage } from "@/components/agent/chat/ChatMessage";
import { PromptComposer } from "@/components/agent/chat/PromptComposer";
import { ResearchWorkflowCard } from "@/components/agent/research/ResearchWorkflowCard";
import { SuggestedPromptChips } from "@/components/agent/chat/SuggestedPromptChips";
import { EmptyState } from "@/components/agent/EmptyState";
import { useAgentSessionLive } from "@/hooks/useAgentSessionLive";
import { suggestedPrompts } from "@/lib/agent-mock";
import { CaretRight, Plus } from "@phosphor-icons/react";

// Lazy-load heavy right panel (charts, tabs, sources) so agent route loads faster
const RightInsightPanel = dynamic(
  () => import("@/components/agent/RightInsightPanel").then((m) => ({ default: m.RightInsightPanel })),
  { ssr: false, loading: () => <div className="w-80 border-l border-border-dark bg-surface-dark/30 animate-pulse" /> }
);

export default function AgentWorkspacePage() {
  const { session, pulseFeed, agentActivity, sendMessage, startNewSession, isSending } = useAgentSessionLive();
  const displayMessages = session.messages;

  const handleSend = useCallback(
    (value: string) => {
      sendMessage(value);
    },
    [sendMessage]
  );

  return (
    <div className="flex h-full w-full bg-background-dark text-slate-100 overflow-hidden">
      <WorkspaceSidebar />
      <main className="flex-1 flex flex-col relative overflow-hidden min-w-0">
        <header className="h-16 border-b border-border-dark flex items-center justify-between px-8 bg-background-dark/80 backdrop-blur-md z-10 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-sm">Workspaces</span>
            <CaretRight className="text-slate-600 text-sm" size={14} weight="bold" />
            <span className="text-slate-100 text-sm font-medium truncate max-w-[240px]">
              {session.title || "New research"}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={startNewSession}
              className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-semibold transition-all shadow-lg shadow-primary/20"
            >
              <Plus className="text-sm" weight="bold" />
              New Agent
            </button>
          </div>
        </header>
        <div className="flex flex-1 overflow-hidden">
          <section className="flex-1 flex flex-col overflow-hidden border-r border-border-dark">
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-8 custom-scrollbar">
              {displayMessages.length === 0 ? (
                <EmptyState />
              ) : (
                <div className="max-w-4xl mx-auto space-y-8">
                  {displayMessages.map((msg, idx) => {
                    const isFirstAssistant =
                      msg.role === "assistant" &&
                      !displayMessages.slice(0, idx).some((m) => m.role === "assistant");
                    return (
                      <Fragment key={msg.id}>
                        <ChatMessage message={msg} sources={session.sources} />
                        {isFirstAssistant && session.steps.length > 0 && (
                          <ResearchWorkflowCard steps={session.steps} />
                        )}
                      </Fragment>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="shrink-0 p-6 border-t border-border-dark bg-background-dark">
              <div className="max-w-4xl mx-auto">
                {displayMessages.length === 0 && (
                  <div className="mb-4">
                    <SuggestedPromptChips
                      prompts={suggestedPrompts}
                      onSelect={handleSend}
                    />
                  </div>
                )}
                <PromptComposer
                  onSubmit={handleSend}
                  disabled={isSending}
                  placeholder={isSending ? "Research in progress…" : "Ask Aura to refine research or start a new task..."}
                />
              </div>
            </div>
          </section>
          <RightInsightPanel
            steps={session.steps}
            sources={session.sources}
            images={session.images}
            charts={session.charts}
            maps={session.maps}
            geography={session.geography}
            isActive={session.isActive}
            pulseFeed={pulseFeed}
            agentActivity={agentActivity}
          />
        </div>
      </main>
    </div>
  );
}
