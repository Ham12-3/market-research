"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { InterviewStatus } from "@prisma/client";

const STATUS_OPTIONS: { value: InterviewStatus; label: string }[] = [
  { value: "scheduled", label: "Scheduled" },
  { value: "completed", label: "Completed" },
  { value: "transcript_uploaded", label: "Transcript uploaded" },
  { value: "analysed", label: "Analysed" },
  { value: "cancelled", label: "Cancelled" },
];

type Project = { id: string; name: string };

type CreateProps = {
  action: "create";
  projects: Project[];
  interviewId?: never;
  defaultProjectId?: string;
  defaultTitle?: string;
  defaultInterviewee?: string;
  defaultDate?: string;
  defaultStatus?: InterviewStatus;
  defaultNotes?: string;
};

type EditProps = {
  action: "edit";
  projects: Project[];
  interviewId: string;
  defaultProjectId: string;
  defaultTitle: string;
  defaultInterviewee: string | null;
  defaultDate: string | null;
  defaultStatus: InterviewStatus;
  defaultNotes: string | null;
};

export function InterviewForm(
  props: CreateProps | EditProps
) {
  const isEdit = props.action === "edit";
  const action = isEdit
    ? async (formData: FormData) => {
        const { updateInterview } = await import("@/lib/interview-actions");
        await updateInterview(props.interviewId, formData);
      }
    : async (formData: FormData) => {
        const { createInterview } = await import("@/lib/interview-actions");
        await createInterview(formData);
      };

  const projectId = "defaultProjectId" in props ? props.defaultProjectId : undefined;
  const dateValue =
    "defaultDate" in props && props.defaultDate
      ? new Date(props.defaultDate).toISOString().slice(0, 16)
      : "";

  return (
    <form action={action} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label
          htmlFor="projectId"
          className="text-sm font-semibold text-slate-900 dark:text-white"
        >
          Project
        </label>
        <select
          id="projectId"
          name="projectId"
          required
          defaultValue={projectId}
          disabled={isEdit}
          className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="">Select project</option>
          {props.projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="title"
          className="text-sm font-semibold text-slate-900 dark:text-white"
        >
          Title
        </label>
        <Input
          id="title"
          name="title"
          placeholder="e.g. Expert call — Former CEO"
          defaultValue={"defaultTitle" in props ? props.defaultTitle : ""}
          required
          className="h-11"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="interviewee"
          className="text-sm font-semibold text-slate-900 dark:text-white"
        >
          Interviewee (optional)
        </label>
        <Input
          id="interviewee"
          name="interviewee"
          placeholder="e.g. Former VP, Target Co"
          defaultValue={"defaultInterviewee" in props ? props.defaultInterviewee ?? "" : ""}
          className="h-11"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="date"
          className="text-sm font-semibold text-slate-900 dark:text-white"
        >
          Date (optional)
        </label>
        <Input
          id="date"
          name="date"
          type="datetime-local"
          defaultValue={dateValue}
          className="h-11"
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
          defaultValue={"defaultStatus" in props ? props.defaultStatus : "scheduled"}
          className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="notes"
          className="text-sm font-semibold text-slate-900 dark:text-white"
        >
          Notes (optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Internal notes"
          defaultValue={"defaultNotes" in props ? props.defaultNotes ?? "" : ""}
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
      {pending ? (isEdit ? "Saving…" : "Creating…") : isEdit ? "Save" : "Create interview"}
    </Button>
  );
}
