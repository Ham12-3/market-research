/**
 * Tavily API client for the research agent.
 * Used by search_web and extract_url tools.
 * See https://docs.tavily.com/
 */

const TAVILY_BASE = "https://api.tavily.com";

function getApiKey(): string {
  const key = process.env.TAVILY_API_KEY;
  if (!key?.trim()) {
    throw new Error("TAVILY_API_KEY is not set. Add it to .env to use search and extract tools.");
  }
  return key.trim();
}

export type TavilySearchResult = {
  title: string;
  url: string;
  content: string;
  score?: number;
};

export type TavilySearchResponse = {
  results: TavilySearchResult[];
  query: string;
  response_time?: number;
  answer?: string;
};

/**
 * Web search via Tavily. Returns titles, URLs, and snippets for the LLM.
 */
export async function tavilySearch(
  query: string,
  options: { max_results?: number; search_depth?: "basic" | "advanced" } = {}
): Promise<TavilySearchResponse> {
  const { max_results = 8, search_depth = "basic" } = options;
  const res = await fetch(`${TAVILY_BASE}/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getApiKey()}`,
    },
    body: JSON.stringify({
      query,
      max_results: Math.min(20, Math.max(1, max_results)),
      search_depth,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Tavily search failed (${res.status}): ${err}`);
  }

  return res.json() as Promise<TavilySearchResponse>;
}

export type TavilyExtractResult = {
  url: string;
  raw_content: string;
};

export type TavilyExtractResponse = {
  results: TavilyExtractResult[];
  failed_results?: { url: string; error: string }[];
  response_time?: number;
};

/**
 * Extract main content from one or more URLs. Returns markdown/text for the LLM.
 */
export async function tavilyExtract(
  urls: string | string[],
  options: { format?: "markdown" | "text" } = {}
): Promise<TavilyExtractResponse> {
  const urlList = Array.isArray(urls) ? urls : [urls];
  if (urlList.length === 0) throw new Error("At least one URL is required.");

  const res = await fetch(`${TAVILY_BASE}/extract`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getApiKey()}`,
    },
    body: JSON.stringify({
      urls: urlList,
      format: options.format ?? "markdown",
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Tavily extract failed (${res.status}): ${err}`);
  }

  return res.json() as Promise<TavilyExtractResponse>;
}
