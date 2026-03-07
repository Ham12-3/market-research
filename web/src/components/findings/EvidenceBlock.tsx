"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { deleteEvidence } from "@/lib/finding-actions";
import { useTransition } from "react";
import { Trash } from "@phosphor-icons/react";

type EvidenceItem = {
  id: string;
  quote: string;
  location: string | null;
  transcript?: { id: string; interview?: { id: string; title: string } | null } | null;
  source?: { id: string; title: string } | null;
};

export function EvidenceBlock({
  findingId,
  evidence,
}: {
  findingId: string;
  evidence: EvidenceItem[];
}) {
  if (evidence.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        No evidence yet. Add quotes and link to transcripts or sources below.
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {evidence.map((e) => (
        <li key={e.id} className="relative pl-4 border-l-2 border-primary/30">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <p className="text-slate-700 dark:text-slate-300 text-sm italic">
                &ldquo;{e.quote}&rdquo;
              </p>
              {(e.location || e.transcript || e.source) && (
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  {e.location && <span>{e.location}</span>}
                  {e.transcript?.interview && (
                    <Link
                      href={`/app/interviews/${e.transcript.interview.id}`}
                      className="text-primary hover:underline"
                    >
                      {e.transcript.interview.title}
                    </Link>
                  )}
                  {e.source && <span>Source: {e.source.title}</span>}
                </div>
              )}
            </div>
            <DeleteEvidenceButton findingId={findingId} evidenceId={e.id} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function DeleteEvidenceButton({
  findingId,
  evidenceId,
}: {
  findingId: string;
  evidenceId: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm("Remove this evidence?")) return;
    startTransition(() => {
      deleteEvidence(findingId, evidenceId);
    });
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      className="shrink-0 text-slate-400 hover:text-red-600"
      onClick={handleClick}
      disabled={isPending}
    >
      <Trash className="text-lg" />
    </Button>
  );
}
