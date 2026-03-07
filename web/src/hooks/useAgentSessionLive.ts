"use client";

import { useState, useCallback, useMemo } from "react";
import { useChat } from "@ai-sdk/react";
import type { ChatMessage as ApiChatMessage } from "@/app/api/chat/route";
import type {
  ResearchSession,
  ChatMessage as AgentChatMessage,
  ResearchStep,
  Source,
} from "@/types/agent";
import {
  mockCharts,
  mockMaps,
  mockGeography,
  mockImages,
} from "@/lib/agent-mock";

export interface PulseFeedItem {
  id: string;
  text: string;
  time: string;
  primary: boolean;
}

export interface AgentActivity {
  name: string;
  status: "Processing" | "Complete" | "Idle";
  pct: number;
  detail: string;
}

/** Parse search_web tool result string into Source[] (title, url, snippet). */
function parseSearchResultsToSources(
  resultsStr: string,
  prefix = "src"
): Source[] {
  const sources: Source[] = [];
  const blocks = resultsStr.split(/\n\n+/);
  let index = 0;
  for (const block of blocks) {
    const match = block.match(/^\[\d+\]\s*(.+?)\nURL:\s*(\S+)(?:\n(.*))?/s);
    if (match) {
      const [, title, url, rest] = match;
      const snippet = rest?.replace(/\n/g, " ").slice(0, 300) ?? "";
      let domain: string | undefined;
      try {
        domain = url ? new URL((url ?? "").trim()).hostname : undefined;
      } catch {
        domain = undefined;
      }
      sources.push({
        id: `${prefix}-${index + 1}`,
        title: (title ?? "").trim(),
        url: (url ?? "").trim(),
        snippet: snippet.trim(),
        domain,
      });
      index += 1;
    }
  }
  return sources;
}

/** Convert SDK message part to check for tool result. */
function getToolResult(
  part: { type: string; result?: unknown }
): { name: string; result?: unknown } | null {
  if (part.type === "tool-search_web" && "result" in part) {
    return { name: "search_web", result: part.result };
  }
  if (part.type === "tool-extract_url" && "result" in part) {
    return { name: "extract_url", result: part.result };
  }
  return null;
}

/** Build pulse feed from API messages (tool calls and completion). */
function buildPulseFeedFromMessages(messages: ApiChatMessage[]): PulseFeedItem[] {
  const items: PulseFeedItem[] = [];
  let idx = 0;
  for (const msg of messages) {
    if (msg.role !== "assistant") continue;
    const parts = msg.parts ?? [];
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i] as { type: string; result?: unknown; args?: unknown };
      if (part.type === "tool-search_web") {
        const args = part.args as { query?: string } | undefined;
        const query = args?.query ?? "web";
        const hasResult = part.result != null;
        items.push({
          id: `pulse-${msg.id}-${i}`,
          text: hasResult
            ? `Search completed for: "${String(query).slice(0, 40)}${String(query).length > 40 ? "…" : ""}"`
            : `Searching: ${String(query).slice(0, 50)}…`,
          time: "Just now",
          primary: true,
        });
        idx++;
      }
      if (part.type === "tool-extract_url") {
        const args = part.args as { url?: string } | undefined;
        const url = args?.url ?? "page";
        const hasResult = part.result != null;
        let host = "";
        try {
          host = new URL(url).hostname;
        } catch {
          host = String(url).slice(0, 30);
        }
        items.push({
          id: `pulse-${msg.id}-${i}`,
          text: hasResult
            ? `Extracted content from ${host || "page"}`
            : `Extracting: ${String(url).slice(0, 40)}…`,
          time: "Just now",
          primary: false,
        });
        idx++;
      }
    }
    const hasText = parts.some((p: { type: string }) => p.type === "text");
    if (hasText && parts.length > 0) {
      items.push({
        id: `pulse-${msg.id}-done`,
        text: "Response generated.",
        time: "Just now",
        primary: true,
      });
    }
  }
  return items.slice(-12).reverse();
}

/** Map API (useChat) messages to agent ChatMessage[] and derive sources + steps. */
function mapApiMessagesToAgent(
  messages: ApiChatMessage[]
): {
  messages: AgentChatMessage[];
  sources: Source[];
  steps: ResearchStep[];
} {
  const agentMessages: AgentChatMessage[] = [];
  let allSources: Source[] = [];
  const stepKinds: Array<"searching" | "extracting"> = [];
  const stepLabels: Record<string, string> = {
    searching: "Searching",
    extracting: "Extracting sources",
  };

  for (const msg of messages) {
    const parts = msg.parts ?? [];
    if (msg.role === "user") {
      const textPart = parts.find((p: { type: string; text?: string }) => p.type === "text");
      const content = (textPart && "text" in textPart ? textPart.text : "") ?? "";
      agentMessages.push({
        id: msg.id,
        role: "user",
        content,
        createdAt: msg.id ?? new Date().toISOString(),
      });
      continue;
    }

    if (msg.role === "assistant") {
      const textParts = parts.filter((p: { type: string }) => p.type === "text");
      const content = textParts
        .map((p: { text?: string }) => (p as { text?: string }).text ?? "")
        .join("\n\n")
        .trim();
      const sourceIds: string[] = [];
      let sourceOffset = allSources.length;

      for (const part of parts) {
        const tool = getToolResult(part as { type: string; result?: unknown });
        if (tool?.name === "search_web" && tool.result && typeof tool.result === "object") {
          const r = tool.result as { results?: string };
          if (typeof r.results === "string") {
            const parsed = parseSearchResultsToSources(r.results, `live-${sourceOffset}`);
            parsed.forEach((s) => {
              allSources.push(s);
              sourceIds.push(s.id);
              sourceOffset += 1;
            });
            stepKinds.push("searching");
          }
        }
        if (tool?.name === "extract_url") stepKinds.push("extracting");
      }

      const agentParts: AgentChatMessage["parts"] = [];
      if (content) {
        agentParts.push({ type: "text", text: content });
      }
      if (sourceIds.length > 0) {
        agentParts.push({ type: "sources", sourceIds });
      }

      agentMessages.push({
        id: msg.id,
        role: "assistant",
        content: content || "Processing…",
        createdAt: msg.id ?? new Date().toISOString(),
        parts: agentParts.length > 0 ? agentParts : undefined,
      });
    }
  }

  const steps: ResearchStep[] = stepKinds.map((kind, i) => ({
    id: `step-${i}`,
    kind,
    status: "done" as const,
    label: stepLabels[kind] ?? kind,
    startedAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
  }));

  return { messages: agentMessages, sources: allSources, steps };
}

/** Create empty session. */
function createEmptySession(id: string): ResearchSession {
  const now = new Date().toISOString();
  return {
    id,
    title: "New research",
    createdAt: now,
    updatedAt: now,
    messages: [],
    steps: [],
    sources: [],
    images: [],
    charts: [],
    maps: [],
    geography: [],
    isActive: false,
  };
}

/**
 * Agent session backed by the real /api/chat (OpenAI + Tavily).
 * Requires the user to be signed in (API returns 401 otherwise).
 */
export function useAgentSessionLive() {
  const [sessionId, setSessionId] = useState(() => `session-${Date.now()}`);
  const { messages: apiMessages, sendMessage: apiSendMessage, status } = useChat<ApiChatMessage>({
    api: "/api/chat",
    id: sessionId,
  });

  const { messages, sources, steps } = useMemo(
    () => mapApiMessagesToAgent(apiMessages),
    [apiMessages]
  );

  const isSending = status === "streaming" || status === "submitted";
  const agentActivity: AgentActivity = useMemo(() => {
    if (isSending) {
      return {
        name: "Synthetix",
        status: "Processing",
        pct: steps.length > 0 ? Math.min(25 + steps.length * 25, 90) : 25,
        detail: steps.length > 0
          ? `Completed ${steps.length} step(s). Gathering and analyzing…`
          : "Searching the web and gathering sources…",
      };
    }
    if (steps.length > 0) {
      return {
        name: steps[steps.length - 1]?.label ?? "Synthetix",
        status: "Complete",
        pct: 100,
        detail: "Research complete.",
      };
    }
    if (messages.length > 0) {
      const lastAssistant = [...messages].reverse().find((m) => m.role === "assistant");
      return {
        name: "Synthetix",
        status: lastAssistant ? "Complete" : "Idle",
        pct: lastAssistant ? 100 : 0,
        detail: lastAssistant ? "Research complete." : "Waiting for next prompt.",
      };
    }
    return {
      name: "Synthetix",
      status: "Idle",
      pct: 0,
      detail: "Waiting for next prompt.",
    };
  }, [isSending, steps, messages.length]);

  const title = useMemo(() => {
    const firstUser = apiMessages.find((m) => m.role === "user");
    if (!firstUser) return "New research";
    const textPart = (firstUser.parts ?? []).find((p: { type: string }) => p.type === "text");
    const text = textPart && "text" in textPart ? (textPart as { text: string }).text : "";
    return text.slice(0, 50) + (text.length > 50 ? "…" : "") || "New research";
  }, [apiMessages]);

  const session: ResearchSession = useMemo(
    () => ({
      id: sessionId,
      title,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages,
      steps,
      sources,
      images: mockImages,
      charts: mockCharts,
      maps: mockMaps,
      geography: mockGeography,
      isActive: isSending,
    }),
    [sessionId, title, messages, steps, sources, isSending]
  );

  const sendMessage = useCallback(
    (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isSending) return;
      apiSendMessage({ text: trimmed });
    },
    [apiSendMessage, isSending]
  );

  const startNewSession = useCallback(() => {
    setSessionId(`session-${Date.now()}`);
  }, []);

  const pulseFeed: PulseFeedItem[] = useMemo(
    () => buildPulseFeedFromMessages(apiMessages),
    [apiMessages]
  );

  return {
    session,
    pulseFeed,
    agentActivity,
    sendMessage,
    startNewSession,
    isSending,
  };
}
