import { cn } from "@/lib/utils";

const REVIEW_OPTIONS: Record<string, { label: string; className: string }> = {
  draft: {
    label: "Draft",
    className: "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
  },
  approved: {
    label: "Approved",
    className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  },
  rejected: {
    label: "Rejected",
    className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  },
};

export function FindingReviewBadge({ reviewState }: { reviewState: string | null }) {
  const key = reviewState || "draft";
  const config = REVIEW_OPTIONS[key] ?? REVIEW_OPTIONS.draft;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium shrink-0",
        config.className
      )}
    >
      {config.label}
    </span>
  );
}
