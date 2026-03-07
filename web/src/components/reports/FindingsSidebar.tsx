import Link from "next/link";
import { Lightbulb } from "@phosphor-icons/react";

type Finding = {
  id: string;
  title: string;
  theme: string | null;
  _count: { evidence: number };
};

export function FindingsSidebar({
  projectId,
  findings,
}: {
  projectId: string;
  findings: Finding[];
}) {
  if (findings.length === 0) {
    return (
      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
        <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
          Project findings
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          No findings yet. Add findings from the Findings page to reference evidence in your report.
        </p>
        <Link
          href={`/app/findings?projectId=${projectId}`}
          className="mt-2 inline-block text-sm text-primary hover:underline font-medium"
        >
          Go to Findings →
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
      <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
        Project findings
      </h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
        Reference these in your sections; open to copy quotes or evidence.
      </p>
      <ul className="space-y-2">
        {findings.map((f) => (
          <li key={f.id}>
            <Link
              href={`/app/findings/${f.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm group"
            >
              <Lightbulb className="text-primary shrink-0 mt-0.5 text-lg" />
              <span className="group-hover:text-primary transition-colors line-clamp-2">
                {f.title}
              </span>
              {f._count.evidence > 0 && (
                <span className="shrink-0 text-xs text-slate-400">
                  {f._count.evidence} evidence
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={`/app/findings?projectId=${projectId}`}
        className="mt-3 inline-block text-xs text-primary hover:underline font-medium"
      >
        All findings →
      </Link>
    </div>
  );
}
