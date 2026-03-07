"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { uploadTranscript } from "@/lib/interview-actions";

type Props = { interviewId: string };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="sm" disabled={pending}>
      {pending ? "Uploading…" : "Save transcript"}
    </Button>
  );
}

export function TranscriptUpload({ interviewId }: Props) {
  const [activeTab, setActiveTab] = useState<"paste" | "file">("paste");

  async function handleSubmit(formData: FormData) {
    await uploadTranscript(interviewId, formData);
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setActiveTab("paste")}
          className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "paste"
              ? "border-primary text-primary"
              : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          Paste text
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("file")}
          className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === "file"
              ? "border-primary text-primary"
              : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          Upload file
        </button>
      </div>
      <form action={handleSubmit} className="flex flex-col gap-3">
        {activeTab === "paste" ? (
          <textarea
            name="content"
            rows={8}
            placeholder="Paste transcript content here…"
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary"
          />
        ) : (
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Choose a .txt or .md file
            </label>
            <input
              type="file"
              name="file"
              accept=".txt,.md,text/plain,text/markdown"
              className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-primary/10 file:px-4 file:py-2 file:text-sm file:font-medium file:text-primary"
            />
          </div>
        )}
        <SubmitButton />
      </form>
    </div>
  );
}
