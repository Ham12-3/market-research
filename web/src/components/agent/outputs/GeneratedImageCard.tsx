"use client";

import type { GeneratedImage } from "@/types/agent";

export function GeneratedImageCard({ image }: { image: GeneratedImage }) {
  return (
    <div className="rounded-xl border border-agent-border overflow-hidden bg-agent-surface">
      <div className="aspect-video relative bg-slate-800/50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.url}
          alt={image.alt ?? image.prompt ?? "Generated image"}
          className="w-full h-full object-cover"
        />
      </div>
      {image.prompt && (
        <p className="p-2 text-xs text-slate-500 border-t border-agent-border truncate" title={image.prompt}>
          {image.prompt}
        </p>
      )}
    </div>
  );
}
