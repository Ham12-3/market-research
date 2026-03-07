"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addEvidence } from "@/lib/finding-actions";

type Transcript = { id: string; interview?: { title: string } | null };
type Source = { id: string; title: string };

export function AddEvidenceForm({
  findingId,
  transcripts,
  sources,
  defaultTranscriptId,
}: {
  findingId: string;
  transcripts: Transcript[];
  sources: Source[];
  defaultTranscriptId?: string | null;
}) {
  const action = async (formData: FormData) => {
    await addEvidence(findingId, formData);
  };

  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="quote" className="text-sm font-semibold text-slate-900 dark:text-white">
          Quote
        </label>
        <textarea
          id="quote"
          name="quote"
          rows={3}
          required
          placeholder="Key quote or excerpt supporting this finding"
          className="flex w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="location" className="text-sm font-semibold text-slate-900 dark:text-white">
          Location (optional)
        </label>
        <Input
          id="location"
          name="location"
          placeholder="e.g. p. 3, 00:12:00"
          className="h-11"
        />
      </div>
      {(transcripts.length > 0 || sources.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {transcripts.length > 0 && (
            <div className="flex flex-col gap-2">
              <label htmlFor="transcriptId" className="text-sm font-semibold text-slate-900 dark:text-white">
                Transcript
              </label>
              <select
                id="transcriptId"
                name="transcriptId"
                defaultValue={defaultTranscriptId ?? ""}
                className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">—</option>
                {transcripts.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.interview?.title ?? "Transcript"}
                  </option>
                ))}
              </select>
            </div>
          )}
          {sources.length > 0 && (
            <div className="flex flex-col gap-2">
              <label htmlFor="sourceId" className="text-sm font-semibold text-slate-900 dark:text-white">
                Source
              </label>
              <select
                id="sourceId"
                name="sourceId"
                className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="">—</option>
                {sources.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      )}
      <EvidenceSubmitButton />
    </form>
  );
}

function EvidenceSubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="sm" disabled={pending}>
      {pending ? "Adding…" : "Add evidence"}
    </Button>
  );
}
