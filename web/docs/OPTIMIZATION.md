# Application optimizations

Summary of optimizations applied and optional next steps.

## Applied

### Bundle & build
- **Next.js `optimizePackageImports`** for `@phosphor-icons/react` so only imported icons are bundled (smaller client JS).
- **`reactStrictMode: true`** for safer renders and future React optimizations.

### Agent route (`/agent`)
- **Dynamic import** of `RightInsightPanel` so the agent page loads faster; the right panel (ResultTabs, charts, sources) is loaded on demand with a loading placeholder.
- **`useCallback`** for `handleSend` so child components (e.g. `SuggestedPromptChips`, `PromptComposer`) don’t re-render unnecessarily when parent state updates (e.g. during streaming).
- **`React.memo`** on `ChatMessage`, `SuggestedPromptChips`, and `EmptyState` to avoid re-renders when props are unchanged (e.g. previous messages when only the latest message or right panel updates).

### API
- **`maxDuration = 60`** on `/api/chat` so long research runs (streaming + multiple tool calls) don’t time out early on serverless.

## Optional next steps

- **Bundle analysis**: Add `@next/bundle-analyzer`, enable in `next.config.ts` for a one-off `pnpm build`, and inspect large dependencies (e.g. `ai`, `recharts`, `framer-motion`). Lazy-load recharts only on pages that need charts.
- **Images**: Use Next.js `<Image>` and optimize any large assets; add `remotePatterns` if loading external images.
- **Database**: Add Prisma indexes for frequent filters (e.g. `userId`, `projectId`, `createdAt`); use `select` to limit fields when full models aren’t needed.
- **Caching**: For repeated research queries, consider short-lived cache (e.g. in-memory or Redis) keyed by hashed prompt + model; serve cached result when available.
- **Agent streaming**: If the UI feels janky during streaming, throttle or batch state updates (e.g. update derived state every N ms or when a full token/sentence is available) instead of on every chunk.
