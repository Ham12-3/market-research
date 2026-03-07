import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@prisma/client";

const statusConfig: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  draft: {
    label: "Draft",
    className: "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300",
  },
  in_progress: {
    label: "In Progress",
    className: "bg-primary/10 text-primary",
  },
  review: {
    label: "Review",
    className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  },
  complete: {
    label: "Complete",
    className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  },
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const { label, className } = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium shrink-0",
        className
      )}
    >
      {label}
    </span>
  );
}
