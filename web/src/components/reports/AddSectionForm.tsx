"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createSection } from "@/lib/report-actions";

export function AddSectionForm({ reportId }: { reportId: string }) {
  const action = async (formData: FormData) => {
    await createSection(reportId, formData);
  };

  return (
    <form action={action} className="flex flex-col gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
      <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
        Add section
      </h3>
      <div className="flex flex-col gap-2">
        <label htmlFor="new-section-title" className="text-sm font-semibold text-slate-900 dark:text-white">
          Title
        </label>
        <Input
          id="new-section-title"
          name="title"
          placeholder="e.g. Executive Summary, Market Overview"
          required
          className="h-11"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="new-section-content" className="text-sm font-semibold text-slate-900 dark:text-white">
          Content (optional)
        </label>
        <textarea
          id="new-section-content"
          name="content"
          rows={3}
          placeholder="Add content or leave blank to fill later."
          className="flex w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <AddSectionSubmitButton />
    </form>
  );
}

function AddSectionSubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="sm" disabled={pending}>
      {pending ? "Adding…" : "Add section"}
    </Button>
  );
}
