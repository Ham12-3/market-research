/**
 * Type definitions for the Agent Workspace: chat, research steps, sources, and rich outputs.
 */

export type MessageRole = "user" | "assistant" | "system";

export type ResearchStepKind =
  | "understanding"
  | "planning"
  | "searching"
  | "extracting"
  | "analysing"
  | "comparing"
  | "synthesising"
  | "producing";

export type ResearchStepStatus = "pending" | "active" | "done" | "error";

export interface ResearchStep {
  id: string;
  kind: ResearchStepKind;
  status: ResearchStepStatus;
  label: string;
  detail?: string;
  startedAt?: string;
  completedAt?: string;
  toolCalls?: ToolCallRef[];
}

export interface ToolCallRef {
  id: string;
  name: string;
  status: "running" | "done" | "error";
  summary?: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  parts?: MessagePart[];
}

export type MessagePart =
  | { type: "text"; text: string }
  | { type: "image"; url: string; alt?: string }
  | { type: "chart"; chart: ChartData }
  | { type: "map"; map: MapData }
  | { type: "geography"; data: GeographyData }
  | { type: "sources"; sourceIds: string[] };

export interface Source {
  id: string;
  title: string;
  url: string;
  snippet: string;
  domain?: string;
  favicon?: string;
  relevance?: number;
}

export interface ChartData {
  id: string;
  type: "bar" | "line" | "pie" | "area";
  title: string;
  description?: string;
  data: Record<string, unknown>;
  loading?: boolean;
}

export interface MapData {
  id: string;
  title: string;
  description?: string;
  region?: string;
  lat?: number;
  lng?: number;
  zoom?: number;
  loading?: boolean;
}

export interface GeographyData {
  id: string;
  place: string;
  country?: string;
  region?: string;
  facts: string[];
  coordinates?: { lat: number; lng: number };
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt?: string;
  alt?: string;
}

export type ResultTabId = "answer" | "sources" | "visuals" | "maps" | "data";

export interface ResearchSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
  steps: ResearchStep[];
  sources: Source[];
  images: GeneratedImage[];
  charts: ChartData[];
  maps: MapData[];
  geography: GeographyData[];
  isActive: boolean;
}

export interface ConversationFolder {
  id: string;
  name: string;
  sessionIds: string[];
}
