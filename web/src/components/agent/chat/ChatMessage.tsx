"use client";

import { memo } from "react";
import type { ChatMessage as ChatMessageType, Source } from "@/types/agent";
import { UserMessage } from "./UserMessage";
import { AssistantMessage } from "./AssistantMessage";

interface ChatMessageProps {
  message: ChatMessageType;
  sources?: Source[];
}

function ChatMessageComponent({ message, sources }: ChatMessageProps) {
  if (message.role === "user") return <UserMessage message={message} />;
  if (message.role === "assistant") return <AssistantMessage message={message} sources={sources} />;
  return null;
}

export const ChatMessage = memo(ChatMessageComponent);
