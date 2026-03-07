"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ProjectStatus } from "@prisma/client";

const STATUS_OPTIONS: { value: ProjectStatus; label: string }[] = [
  { value: "draft", label: "Draft" },
  { value: "in_progress", label: "In Progress" },
  { value: "review", label: "Review" },
  { value: "complete", label: "Complete" },
];

type ProjectFormProps = {
  action: "create";
  projectId?: never;
  defaultName?: string;
  defaultDescription?: string;
  defaultStatus?: ProjectStatus;
};

type ProjectFormEditProps = {
  action: "edit";
  projectId: string;
  defaultName: string;
  defaultDescription: string | null;
  defaultStatus: ProjectStatus;
};

export function ProjectForm(
  props: ProjectFormProps | ProjectFormEditProps
) {
  const isEdit = props.action === "edit";
  const action = isEdit
    ? async (formData: FormData) => {
        const { updateProject } = await import("@/lib/project-actions");
        await updateProject(props.projectId, formData);
      }
    : async (formData: FormData) => {
        const { createProject } = await import("@/lib/project-actions");
        await createProject(formData);
      };

  return (
    <form action={action} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="name"
          className="text-sm font-semibold text-slate-900 dark:text-white"
        >
          Name
        </label>
        <Input
          id="name"
          name="name"
          placeholder="e.g. Consumer Tech Due Diligence"
          defaultValue={props.defaultName}
          required
          className="h-11"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="description"
          className="text-sm font-semibold text-slate-900 dark:text-white"
        >
          Description (optional)
        </label>
        <textarea
          id="description"
          name="description"
          placeholder="Brief description of the project"
          defaultValue={props.defaultDescription ?? ""}
          rows={3}
          className="flex w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary dark:bg-slate-800"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="status"
          className="text-sm font-semibold text-slate-900 dark:text-white"
        >
          Status
        </label>
        <select
          id="status"
          name="status"
          defaultValue={props.defaultStatus ?? "draft"}
          className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <SubmitButton isEdit={isEdit} />
    </form>
  );
}

function SubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (isEdit ? "Saving…" : "Creating…") : isEdit ? "Save" : "Create project"}
    </Button>
  );
}
