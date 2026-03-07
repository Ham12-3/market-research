"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { updateSection } from "@/lib/report-actions";

export function SectionForm({
  reportId,
  sectionId,
  defaultTitle,
  defaultContent,
  onCancel,
}: {
  reportId: string;
  sectionId: string;
  defaultTitle: string;
  defaultContent: string;
  onCancel?: () => void;
}) {
  const action = async (formData: FormData) => {
    await updateSection(reportId, sectionId, formData);
  };

  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="section-title" className="text-sm font-semibold text-slate-900 dark:text-white">
          Section title
        </label>
        <Input
          id="section-title"
          name="title"
          defaultValue={defaultTitle}
          required
          className="h-11"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="section-content" className="text-sm font-semibold text-slate-900 dark:text-white">
          Content
        </label>
        <textarea
          id="section-content"
          name="content"
          rows={6}
          defaultValue={defaultContent}
          className="flex w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div className="flex gap-2">
        <SectionSubmitButton />
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

function SectionSubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="sm" disabled={pending}>
      {pending ? "Saving…" : "Save section"}
    </Button>
  );
}
