"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ObjectiveFormProps = {
  projectId: string;
  objectiveId?: string;
  defaultTitle?: string;
  defaultDescription?: string | null;
};

function SubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="sm" disabled={pending}>
      {pending ? "…" : isEdit ? "Update" : "Add objective"}
    </Button>
  );
}

export function ObjectiveForm({
  projectId,
  objectiveId,
  defaultTitle = "",
  defaultDescription = "",
}: ObjectiveFormProps) {
  const isEdit = !!objectiveId;
  const action = async (formData: FormData) => {
    if (isEdit) {
      const { updateObjective } = await import("@/lib/project-actions");
      await updateObjective(projectId, objectiveId!, formData);
    } else {
      const { createObjective } = await import("@/lib/project-actions");
      await createObjective(projectId, formData);
    }
  };

  return (
    <form action={action} className="flex flex-col gap-3">
      <Input
        name="title"
        placeholder="Objective title"
        defaultValue={defaultTitle}
        required
        className="h-10"
      />
      <textarea
        name="description"
        placeholder="Description (optional)"
        defaultValue={defaultDescription ?? ""}
        rows={2}
        className="flex w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary"
      />
      <SubmitButton isEdit={isEdit} />
    </form>
  );
}
