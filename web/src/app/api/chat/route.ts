import {
  convertToModelMessages,
  stepCountIs,
  streamText,
  type InferUITools,
  type ToolSet,
  type UIDataTypes,
  type UIMessage,
} from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { getSession } from "@/lib/auth";
import { researchTools } from "@/lib/agent-tools";

// Allow long-running research (streaming + tool calls can take 60s+)
export const maxDuration = 60;

const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });

/** Model: set CHAT_MODEL in .env (e.g. gpt-4o, gpt-4o-mini). */
const CHAT_MODEL = process.env.CHAT_MODEL || "gpt-4o";

const tools = researchTools satisfies ToolSet;

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

const SYSTEM_PROMPT = `You are a market research agent for Premium AI. Your job is to answer the user's questions about markets, companies, industries, and trends by using the web.

When the user asks for research:
1. Use search_web to find current information (articles, reports, data).
2. If you need to read a specific page in full, use extract_url with one of the URLs from search results.
3. Synthesize the information and cite sources (title and URL) in your answer.
4. Be concise but thorough; focus on what matters for business and investment decisions.

If OPENAI_API_KEY or TAVILY_API_KEY are missing, tools will fail—tell the user to configure them.
Do not make up URLs or search results; only use data returned by the tools.`;

export async function POST(req: Request) {
  const session = await getSession();
  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  let messages: ChatMessage[];
  try {
    const body = await req.json();
    messages = body.messages ?? [];
  } catch {
    return new Response("Bad request: expected JSON with messages", { status: 400 });
  }

  const modelMessages = await convertToModelMessages(messages);

  const result = streamText({
    model: openai(CHAT_MODEL),
    system: SYSTEM_PROMPT,
    messages: modelMessages,
    stopWhen: stepCountIs(5),
    tools,
  });

  return result.toUIMessageStreamResponse();
}
