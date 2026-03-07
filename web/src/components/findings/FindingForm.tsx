"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CONFIDENCE_OPTIONS = [
  { value: "", label: "—" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const REVIEW_OPTIONS = [
  { value: "draft", label: "Draft" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

type Project = { id: string; name: string };
type Interview = { id: string; title: string; projectId: string };

type CreateProps = {
  action: "create";
  projects: Project[];
  interviews?: Interview[];
  defaultProjectId?: string;
  defaultInterviewId?: string;
  defaultTitle?: string;
  defaultSummary?: string;
  defaultTheme?: string;
  defaultConfidence?: string | null;
  defaultReviewState?: string | null;
};

type EditProps = {
  action: "edit";
  projects: Project[];
  interviews?: Interview[];
  findingId: string;
  defaultProjectId: string;
  defaultInterviewId?: string | null;
  defaultTitle: string;
  defaultSummary: string;
  defaultTheme?: string | null;
  defaultConfidence?: string | null;
  defaultReviewState?: string | null;
};

export function FindingForm(props: CreateProps | EditProps) {
  const isEdit = props.action === "edit";
  const action = isEdit
    ? async (formData: FormData) => {
        const { updateFinding } = await import("@/lib/finding-actions");
        await updateFinding((props as EditProps).findingId, formData);
      }
    : async (formData: FormData) => {
        const { createFinding } = await import("@/lib/finding-actions");
        await createFinding(formData);
      };

  const projectId = "defaultProjectId" in props ? props.defaultProjectId : "";
  const interviewId = "defaultInterviewId" in props ? (props as EditProps).defaultInterviewId ?? "" : "";
  const interviews = props.interviews ?? [];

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
      {interviews.length > 0 && (
        <div className="flex flex-col gap-2">
          <label htmlFor="interviewId" className="text-sm font-semibold text-slate-900 dark:text-white">
            Interview (optional)
          </label>
          <select
            id="interviewId"
            name="interviewId"
            defaultValue={interviewId}
            className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">—</option>
            {interviews.map((i) => (
              <option key={i.id} value={i.id}>
                {i.title}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-semibold text-slate-900 dark:text-white">
          Title
        </label>
        <Input
          id="title"
          name="title"
          placeholder="e.g. Customer preference for bundled pricing"
          defaultValue={"defaultTitle" in props ? props.defaultTitle : ""}
          required
          className="h-11"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="summary" className="text-sm font-semibold text-slate-900 dark:text-white">
          Summary
        </label>
        <textarea
          id="summary"
          name="summary"
          rows={4}
          required
          placeholder="Brief summary of the finding"
          defaultValue={"defaultSummary" in props ? props.defaultSummary : ""}
          className="flex w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="theme" className="text-sm font-semibold text-slate-900 dark:text-white">
          Theme (optional)
        </label>
        <Input
          id="theme"
          name="theme"
          placeholder="e.g. Pricing, Competition"
          defaultValue={"defaultTheme" in props ? props.defaultTheme ?? "" : ""}
          className="h-11"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="confidence" className="text-sm font-semibold text-slate-900 dark:text-white">
            Confidence
          </label>
          <select
            id="confidence"
            name="confidence"
            defaultValue={"defaultConfidence" in props ? (props.defaultConfidence ?? "") : ""}
            className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {CONFIDENCE_OPTIONS.map((opt) => (
              <option key={opt.value || "empty"} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="reviewState" className="text-sm font-semibold text-slate-900 dark:text-white">
            Review state
          </label>
          <select
            id="reviewState"
            name="reviewState"
            defaultValue={"defaultReviewState" in props ? (props.defaultReviewState ?? "draft") : "draft"}
            className="flex h-11 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {REVIEW_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <SubmitButton isEdit={isEdit} />
    </form>
  );
}

function SubmitButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (isEdit ? "Saving…" : "Creating…") : isEdit ? "Save" : "Create finding"}
    </Button>
  );
}
