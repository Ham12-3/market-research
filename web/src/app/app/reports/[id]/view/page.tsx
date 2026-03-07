import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { PrintReportButton } from "@/components/reports/PrintReportButton";

/**
 * Export-ready / print-friendly view of the report.
 * Open in new tab and use browser Print → Save as PDF for export.
 */
export default async function ReportViewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const { id } = await params;
  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    select: { workspaceId: true },
  });
  const workspaceIds = memberships.map((m) => m.workspaceId);

  const report = await prisma.report.findFirst({
    where: {
      id,
      project: { workspaceId: { in: workspaceIds } },
    },
    include: {
      project: { select: { name: true } },
      sections: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!report) notFound();

  return (
    <div className="min-h-screen bg-white text-slate-900 print:bg-white print:text-black">
      {/* Toolbar: hidden when printing */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-3 bg-slate-50 border-b border-slate-200 print:hidden">
        <Link href={`/app/reports/${report.id}`}>
          <Button variant="ghost" size="sm" className="gap-2">
            ← Back to builder
          </Button>
        </Link>
        <PrintReportButton />
      </div>

      {/* Report content — export-ready layout */}
      <main className="max-w-3xl mx-auto px-6 py-10 print:py-0 print:max-w-none">
        <header className="mb-10 print:mb-8">
          <p className="text-sm text-slate-500 print:text-slate-600 uppercase tracking-wider font-medium">
            {report.project.name}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 print:text-black tracking-tight">
            {report.title}
          </h1>
          <p className="mt-2 text-sm text-slate-500 print:text-slate-600">
            {report.status === "final" ? "Final report" : "Draft"} • Last updated{" "}
            {new Date(report.updatedAt).toLocaleDateString(undefined, {
              dateStyle: "long",
            })}
          </p>
        </header>

        <div className="space-y-10 print:space-y-8">
          {report.sections.length === 0 ? (
            <p className="text-slate-500 italic">No sections in this report.</p>
          ) : (
            report.sections.map((section, index) => (
              <section key={section.id} className="break-inside-avoid">
                <h2 className="text-xl font-bold text-slate-900 print:text-black border-b border-slate-200 pb-2 mb-4">
                  {index + 1}. {section.title}
                </h2>
                {section.content ? (
                  <div className="text-slate-700 print:text-slate-800 leading-relaxed whitespace-pre-wrap">
                    {section.content}
                  </div>
                ) : (
                  <p className="text-slate-400 italic">No content.</p>
                )}
              </section>
            ))
          )}
        </div>

        <footer className="mt-16 pt-6 border-t border-slate-200 text-center text-sm text-slate-500 print:mt-12 print:text-slate-600">
          Premium AI Market Research — Confidential
        </footer>
      </main>
    </div>
  );
}
