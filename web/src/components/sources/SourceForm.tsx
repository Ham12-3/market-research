"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TYPE_OPTIONS = [
  { value: "", label: "—" },
  { value: "interview", label: "Interview" },
  { value: "document", label: "Document" },
  { value: "survey", label: "Survey" },
  { value: "secondary", label: "Secondary research" },
  { value: "other", label: "Other" },
];

export function SourceForm({
  sourceId,
  defaultTitle,
  defaultType,
  defaultUrl,
  defaultMetadata,
}: {
  sourceId?: string;
  defaultTitle?: string;
  defaultType?: string | null;
  defaultUrl?: string | null;
  defaultMetadata?: string | null;
}) {
  const isEdit = !!sourceId;
  const action = isEdit
    ? async (formData: FormData) => {
        const { updateSource } = await import("@/lib/source-actions");
        await updateSource(sourceId!, formData);
      }
    : async (formData: FormData) => {
        const { createSource } = await import("@/lib/source-actions");
        await createSource(formData);
      };

  return (
    <form action={action} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-semibold text-slate-900 dark:text-white">
          Title
        </label>
        <Input
          id="title"
          name="title"
          placeholder="e.g. Gartner Enterprise IT Report 2024"
          defaultValue={defaultTitle ?? ""}
          required
          className="h-11"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="type" className="text-sm font-semibold text-slate-900 dark:text-white">
          Type
        </label>
        <select
          id="type"
          name="type"
          defaultValue={defaultType ?? ""}
          className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        >
          {TYPE_OPTIONS.map((opt) => (
            <option key={opt.value || "empty"} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="url" className="text-sm font-semibold text-slate-900 dark:text-white">
          URL (optional)
        </label>
        <Input
          id="url"
          name="url"
          type="url"
          placeholder="https://..."
          defaultValue={defaultUrl ?? ""}
          className="h-11"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="metadata" className="text-sm font-semibold text-slate-900 dark:text-white">
          Metadata / notes (optional)
        </label>
        <textarea
          id="metadata"
          name="metadata"
          rows={3}
          placeholder="JSON or free-form notes"
          defaultValue={defaultMetadata ?? ""}
          className="flex w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <SubmitButton isEdit={isEdit} />
    </form>
  );
}

function SubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (isEdit ? "Saving…" : "Creating…") : isEdit ? "Save" : "Create source"}
    </Button>
  );
}
