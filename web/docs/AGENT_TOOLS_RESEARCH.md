# AI Research Agent: LLM (OpenAI) + Vercel AI SDK + Tool Research

This document summarizes how to use **OpenAI** as the LLM and **Vercel AI SDK** for the agent, and what **tools** to implement for a market-research agent that uses the web and (optionally) social media.

---

## 1. Stack

| Layer        | Choice              | Notes |
|-------------|---------------------|--------|
| **LLM**     | **OpenAI API**      | Use `createOpenAI()` + `openai(modelId)` from `@ai-sdk/openai`; e.g. `gpt-5.4` (main), `gpt-5-mini` (cheaper). |
| **SDK**     | **Vercel AI SDK**   | `ai` + `@ai-sdk/openai` + `@ai-sdk/react` for streaming, tool calling, and React hooks (`useChat`). |
| **Tools**   | See Section 3 below | Web search, URL content extraction, optional social/news. |

### Packages to add

```bash
pnpm add ai @ai-sdk/openai @ai-sdk/react openai
```

- **`ai`** – Core: `streamText`, `tool()`, `stepCountIs()`, etc.
- **`@ai-sdk/openai`** – OpenAI provider for the SDK.
- **`@ai-sdk/react`** – `useChat` for the chat UI.
- **`openai`** – Optional; SDK can use it under the hood. Vercel AI SDK can create the model with `createOpenAI({ apiKey: process.env.OPENAI_API_KEY })`.

You already have **Zod** (`zod`); use it for tool `inputSchema` in the SDK.

---

## 2. Vercel AI SDK: Tool Calling (Summary)

- **Define tools** with the `tool()` helper: `description`, `inputSchema` (Zod), and `execute` (async function). The model sees the schema and chooses when to call each tool.
- **Multi-step agent loop**: Use `streamText` (or `generateText`) with `maxSteps` (e.g. `maxSteps: 5`) or `stopWhen: stepCountIs(5)` so the model can call tools, receive results, and then continue generating (or call more tools) until it has enough to answer.
- **Next.js**: Expose a **route handler** (e.g. `app/api/chat/route.ts`) that calls `streamText` with `model`, `messages`, and `tools`, then returns `result.toDataStreamResponse()` or `toUIMessageStreamResponse()`. The front end uses `useChat({ api: '/api/chat' })` so the chatbot can stream and show tool use.
- **OpenAI**: The SDK’s OpenAI provider supports tool calling; no extra config beyond passing the `tools` object.

So: **OpenAI for the model, Vercel AI SDK for orchestration and tools; tools are implemented as server-side `execute` functions with Zod schemas.**

---

## 3. Tools for the Market-Research Agent (Researched Options)

Below are **concrete tools** the agent should be able to use, with API options and implementation notes.

---

### 3.1 Web search (required)

**Purpose:** Find current pages, articles, and data about companies, markets, and topics.

| API       | Pros | Cons | Pricing (summary) |
|----------|------|------|-------------------|
| **Tavily** | Built for AI agents; returns clean snippets and optional “answer”; can include content extraction in one flow; relevance scoring. | Extra vendor. | Free tier ~1,000 credits/mo; then paid (e.g. $30/mo for 4k credits). Search = 1–2 credits/call. |
| **Serper** | Google search results; fast; structured JSON (organic, featured snippets, “People Also Ask”). | Returns titles/snippets only; you may need a second step to fetch page content. | 2,500 free one-time credits; then pay‑per‑credit (e.g. $50 for 50k). |
| **Bing Search API** | Official Microsoft API. | Less “agent‑friendly” out of the box. | Azure pricing. |

**Recommendation:** Start with **Tavily** (best for “search + use in LLM” in one call) or **Serper** (good free tier, simple). Implement **one** tool, e.g.:

- **`search_web`**  
  - **Input (Zod):** `query: string`, optional `max_results?: number`.  
  - **Execute:** Call Tavily Search or Serper; return a short, structured summary (e.g. title, URL, snippet per result) so the LLM can cite and reason.

---

### 3.2 URL content extraction (required)

**Purpose:** Turn a specific URL into clean text/markdown so the agent can read the page (e.g. after search or when the user pastes a link).

| API / approach | Pros | Cons | Pricing (summary) |
|---------------|------|------|-------------------|
| **Tavily Extract** | Same API as search; returns extracted content for given URLs. | Credit cost per URL batch. | ~1 credit per 5 URLs (basic). |
| **Firecrawl** | LLM-oriented; markdown output; handles JS-rendered pages; optional screenshots. | Separate service. | Free tier ~500 credits/mo. |
| **Apify** (e.g. Firecrawl Actor) | Search + scrape in one call; many pre-built scrapers. | More setup; pay per run. | Varies by Actor. |

**Recommendation:** Add **one** “fetch and clean” tool:

- **`extract_url`** (or `read_url`)  
  - **Input (Zod):** `url: string`, optional `include_markdown?: boolean`.  
  - **Execute:** Call Tavily Extract or Firecrawl Scrape; return truncated text/markdown (e.g. first 8–12k chars) so the model can summarize or quote.  
  - **Safety:** Validate URL (allow only `http`/`https`); optionally blocklist internal or sensitive hosts.

---

### 3.3 Deeper research (optional, higher cost)

**Purpose:** One-shot “research this topic” with multiple searches and synthesis.

| API / approach | Pros | Cons | Pricing (summary) |
|---------------|------|------|-------------------|
| **Tavily Research** | Multi-step search + analysis + synthesized report with sources; supports streaming. | Higher credit cost per request (e.g. 4–250 credits). | 4–250 credits per research call. |
| **Custom loop** | You control steps (search → extract → summarize with OpenAI). | More logic and token usage. | OpenAI tokens + your search/extract APIs. |

**Recommendation:** For v1, **skip** a dedicated “research” API; use the agent loop (multiple `search_web` + `extract_url` + LLM) with `maxSteps`. Add Tavily Research later if you want a single “deep research” button.

---

### 3.4 Social / news (optional)

**Purpose:** Sentiment, trends, and recent mentions from social or news (e.g. “what’s people saying about X on Twitter?”).

| API / approach | Pros | Cons | Pricing (summary) |
|---------------|------|------|-------------------|
| **Serper** | Has “news” search type. | Not true social scraping. | Same as Serper search. |
| **Apify** (Twitter/X, LinkedIn, etc.) | Pre-built actors for social scraping. | ToS and rate limits; often paid. | Per run. |
| **News APIs** (e.g. NewsAPI, GNews) | Headlines and articles. | Usually not full social “posts”. | Free tiers available. |

**Recommendation:** Start with **news search** only: e.g. **`search_news`** using Serper news or Tavily (if it supports news filter) with the same `search_web`-style interface. Add dedicated social scrapers (Apify, etc.) later and expose as **`search_social`** or **`get_social_posts`** with clear rate limits and ToS compliance.

---

### 3.5 Suggested tool list for v1

| Tool name       | Input (Zod) | Purpose | Suggested API      |
|----------------|-------------|---------|--------------------|
| **search_web** | `query: string`, `max_results?: number` | General web search for market/company/topic. | Tavily Search or Serper |
| **extract_url**| `url: string` | Get clean text/markdown from one URL. | Tavily Extract or Firecrawl |
| **search_news**| `query: string`, `max_results?: number` | Recent news on a topic (optional). | Serper (news) or Tavily |

Later:

- **search_social** or **get_social_posts** (e.g. Apify) for Twitter/LinkedIn/Reddit.
- **Tavily Research** (or your own multi-step loop) for “full research report” in one call.

---

## 4. Environment variables

Add to `.env.example` and `.env`:

```env
# OpenAI (required for LLM)
OPENAI_API_KEY=sk-...

# Web search (pick one for search_web)
TAVILY_API_KEY=tvly-...   # if using Tavily
# or
SERPER_API_KEY=...       # if using Serper

# URL extraction (pick one for extract_url)
# TAVILY_API_KEY=...     # same as above if using Tavily for extract
# or
FIRECRAWL_API_KEY=...    # if using Firecrawl
```

---

## 5. Summary

- **LLM:** OpenAI API (e.g. `gpt-5.4` default, `gpt-5-mini` for lower cost; set `CHAT_MODEL` in env).  
- **Orchestration & UI:** Vercel AI SDK (`ai`, `@ai-sdk/openai`, `@ai-sdk/react`) with `streamText` + tools + `useChat`.  
- **Tools for development:**  
  - **Required:** `search_web` (Tavily or Serper), `extract_url` (Tavily Extract or Firecrawl).  
  - **Optional v1:** `search_news`.  
  - **Later:** Social scraping (Apify), Tavily Research or custom multi-step research.

Implement tools as server-side functions with Zod `inputSchema` and pass them into `streamText` in your Next.js API route; the agent will use them when the user asks for market research, and you can keep the rest of the app (e.g. projects/interviews/findings) unchanged or phase it out as you move to the agent-only experience.
