"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type {
  ResearchSession,
  ChatMessage,
  ResearchStep,
  Source,
  ChartData,
  MapData,
  GeographyData,
  GeneratedImage,
} from "@/types/agent";
import {
  createSteps,
  mockSources,
  mockCharts,
  mockMaps,
  mockGeography,
  mockImages,
} from "@/lib/agent-mock";

/** Generate a short assistant reply for a user prompt (placeholder until API). */
function generatePlaceholderReply(userPrompt: string): ChatMessage {
  const id = `msg-${Date.now()}`;
  const now = new Date().toISOString();
  return {
    id,
    role: "assistant",
    content: `I've completed research on your request: "${userPrompt.slice(0, 50)}${userPrompt.length > 50 ? "…" : ""}"\n\n**Summary**\nFindings are based on current market data and the sources listed below. You can explore the Sources, Visuals, and Data tabs for more detail.\n\nIf you'd like to go deeper on a specific angle, just ask.`,
    createdAt: now,
    parts: [
      {
        type: "text",
        text: `I've completed research on your request. Findings are based on current market data and the sources listed below. You can explore the Sources, Visuals, and Data tabs for more detail. If you'd like to go deeper on a specific angle, just ask.`,
      },
      { type: "sources", sourceIds: mockSources.map((s) => s.id) },
    ],
  };
}

/** Create an empty session with a given title. */
function createEmptySession(title: string, id: string): ResearchSession {
  const now = new Date().toISOString();
  return {
    id,
    title,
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

/** Duration in ms to show each step as active before advancing (simulated research). */
const STEP_DURATION_MS = 1400;
const TOTAL_STEPS = 8;

export interface PulseFeedItem {
  id: string;
  text: string;
  time: string;
  primary: boolean;
}

export function useAgentSession(initialSession?: ResearchSession | null) {
  const [session, setSession] = useState<ResearchSession>(() => {
    if (initialSession) return initialSession;
    return createEmptySession("New research", `session-${Date.now()}`);
  });
  const [pulseFeed, setPulseFeed] = useState<PulseFeedItem[]>(() => [
    { id: "p1", text: "Synthetix generated a report.", time: "12m ago", primary: true },
    { id: "p2", text: "Auto-Triage successfully moved 14 leads.", time: "45m ago", primary: false },
  ]);
  const simulationRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isSendingRef = useRef(false);

  const advanceStepsAndReply = useCallback((userPrompt: string) => {
    let doneCount = 0;
    const runNext = () => {
      if (doneCount >= TOTAL_STEPS) {
        const assistantMsg = generatePlaceholderReply(userPrompt);
        setSession((prev) => ({
          ...prev,
          messages: [...prev.messages, assistantMsg],
          steps: createSteps(0, 8),
          isActive: false,
          updatedAt: new Date().toISOString(),
          sources: mockSources,
          images: mockImages,
          charts: mockCharts,
          maps: mockMaps,
          geography: mockGeography,
        }));
        setPulseFeed((prev) => [
          {
            id: `p-${Date.now()}`,
            text: `Research completed for: "${userPrompt.slice(0, 40)}…"`,
            time: "Just now",
            primary: true,
          },
          ...prev.slice(0, 9),
        ]);
        isSendingRef.current = false;
        return;
      }
      setSession((prev) => ({
        ...prev,
        steps: createSteps(doneCount, doneCount),
        updatedAt: new Date().toISOString(),
      }));
      doneCount += 1;
      simulationRef.current = setTimeout(runNext, STEP_DURATION_MS);
    };
    runNext();
  }, []);

  const sendMessage = useCallback(
    (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isSendingRef.current) return;

      isSendingRef.current = true;
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmed,
        createdAt: new Date().toISOString(),
      };

      setSession((prev) => {
        const title =
          prev.messages.length === 0
            ? trimmed.slice(0, 50) + (trimmed.length > 50 ? "…" : "")
            : prev.title;
        return {
          ...prev,
          title,
          messages: [...prev.messages, userMsg],
          steps: createSteps(0, 0),
          isActive: true,
          updatedAt: new Date().toISOString(),
        };
      });

      simulationRef.current = setTimeout(() => {
        advanceStepsAndReply(trimmed);
      }, 100);
    },
    [advanceStepsAndReply]
  );

  const startNewSession = useCallback(() => {
    if (simulationRef.current) {
      clearTimeout(simulationRef.current);
      simulationRef.current = null;
    }
    isSendingRef.current = false;
    setSession(createEmptySession("New research", `session-${Date.now()}`));
  }, []);

  const isSending = session.isActive;

  useEffect(() => {
    return () => {
      if (simulationRef.current) clearTimeout(simulationRef.current);
    };
  }, []);

  return {
    session,
    pulseFeed,
    sendMessage,
    startNewSession,
    isSending,
  };
}
