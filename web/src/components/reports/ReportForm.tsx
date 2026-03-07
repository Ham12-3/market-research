"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Project = { id: string; name: string };

export function ReportForm({
  projects,
  defaultProjectId,
  defaultTitle,
  defaultStatus,
  reportId,
}: {
  projects: Project[];
  defaultProjectId?: string;
  defaultTitle?: string;
  defaultStatus?: string;
  reportId?: string;
}) {
  const isEdit = !!reportId;
  const action = isEdit
    ? async (formData: FormData) => {
        const { updateReport } = await import("@/lib/report-actions");
        await updateReport(reportId!, formData);
      }
    : async (formData: FormData) => {
        const { createReport } = await import("@/lib/report-actions");
        await createReport(formData);
      };

  return (
    <form action={action} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="projectId" className="text-sm font-semibold text-slate-900 dark:text-white">
          Project
        </label>
        <select
          id="projectId"
          name="projectId"
          required
          defaultValue={defaultProjectId ?? ""}
          disabled={isEdit}
          className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="">Select project</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-semibold text-slate-900 dark:text-white">
          Report title
        </label>
        <Input
          id="title"
          name="title"
          placeholder="e.g. Commercial Due Diligence — TechCo Inc."
          defaultValue={defaultTitle ?? ""}
          required
          className="h-11"
        />
      </div>
      {isEdit && (
        <div className="flex flex-col gap-2">
          <label htmlFor="status" className="text-sm font-semibold text-slate-900 dark:text-white">
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={defaultStatus ?? "draft"}
            className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="draft">Draft</option>
            <option value="final">Final</option>
          </select>
        </div>
      )}
      <SubmitButton isEdit={isEdit} />
    </form>
  );
}

function SubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (isEdit ? "Saving…" : "Creating…") : isEdit ? "Save" : "Create report"}
    </Button>
  );
}
