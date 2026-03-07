/**
 * Research agent tools for the AI SDK.
 * search_web: Tavily search. extract_url: Tavily extract from URL(s).
 */

import { tool } from "ai";
import { z } from "zod";
import { tavilySearch, tavilyExtract } from "./tavily";

/** Max characters of extracted content to return per URL (to avoid blowing context). */
const MAX_EXTRACT_CHARS = 12_000;

/** Tools the research agent can call. Pass to streamText/generateText. */
export const researchTools = {
  search_web: tool({
    description:
      "Search the web for current information about companies, markets, topics, or news. Use this to find recent articles, reports, and data before answering.",
    inputSchema: z.object({
      query: z.string().describe("Search query (e.g. 'electric vehicle market Europe 2024')"),
      max_results: z
        .number()
        .min(1)
        .max(20)
        .optional()
        .describe("Max number of results to return (default 8)"),
    }),
    execute: async ({ query, max_results }) => {
      const data = await tavilySearch(query, { max_results: max_results ?? 8 });
      const summary = data.results.map(
        (r, i) =>
          `[${i + 1}] ${r.title}\nURL: ${r.url}\n${r.content?.slice(0, 500) ?? ""}${(r.content?.length ?? 0) > 500 ? "..." : ""}`
      );
      return {
        query: data.query,
        total: data.results.length,
        results: summary.join("\n\n"),
        answer: data.answer ?? undefined,
      };
    },
  }),

  extract_url: tool({
    description:
      "Get the main text content from a specific URL. Use after search when you need to read the full page or when the user provides a link.",
    inputSchema: z.object({
      url: z.string().url().describe("The URL to extract content from (must be http or https)"),
    }),
    execute: async ({ url }) => {
      const parsed = new URL(url);
      if (!["http:", "https:"].includes(parsed.protocol)) {
        return { error: "Only http and https URLs are allowed." };
      }
      const data = await tavilyExtract(url);
      const result = data.results[0];
      if (!result) {
        const failed = data.failed_results?.[0];
        return {
          error: failed?.error ?? "No content could be extracted from this URL.",
          url,
        };
      }
      const content =
        result.raw_content.length > MAX_EXTRACT_CHARS
          ? result.raw_content.slice(0, MAX_EXTRACT_CHARS) + "\n\n[Content truncated.]"
          : result.raw_content;
      return { url: result.url, content };
    },
  }),
};
