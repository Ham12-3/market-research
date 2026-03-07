import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Plus, FileText } from "@phosphor-icons/react/ssr";
import { ReportStatusBadge } from "@/components/reports/ReportStatusBadge";

export default async function ReportsListPage({
  searchParams,
}: {
  searchParams: Promise<{ projectId?: string }>;
}) {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const { projectId } = await searchParams;
  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    select: { workspaceId: true },
  });
  const workspaceIds = memberships.map((m) => m.workspaceId);

  const reports = await prisma.report.findMany({
    where: {
      project: { workspaceId: { in: workspaceIds } },
      ...(projectId ? { projectId } : {}),
    },
    include: {
      project: { select: { id: true, name: true } },
      _count: { select: { sections: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  const projects = await prisma.project.findMany({
    where: { workspaceId: { in: workspaceIds } },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Reports
        </h1>
        <Link href="/app/reports/new">
          <Button className="gap-2">
            <Plus className="text-lg" />
            New report
          </Button>
        </Link>
      </div>

      {projects.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Link
            href="/app/reports"
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              !projectId
                ? "bg-primary text-white"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            All
          </Link>
          {projects.map((p) => (
            <Link
              key={p.id}
              href={`/app/reports?projectId=${p.id}`}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                projectId === p.id
                  ? "bg-primary text-white"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {p.name}
            </Link>
          ))}
        </div>
      )}

      <Card>
        <CardHeader className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            All reports
          </h2>
        </CardHeader>
        <CardContent className="p-0">
          {reports.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="mx-auto text-4xl text-slate-300 dark:text-slate-600 mb-4" />
              <p className="text-slate-500 dark:text-slate-400 mb-4">
                No reports yet. Create one to build sections and export.
              </p>
              <Link href="/app/reports/new">
                <Button>New report</Button>
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {reports.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/app/reports/${r.id}`}
                    className="group flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <FileText className="text-2xl" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors truncate">
                          {r.title}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                          {r.project.name}
                          {r._count.sections > 0 &&
                            ` • ${r._count.sections} section${r._count.sections !== 1 ? "s" : ""}`}
                        </p>
                      </div>
                    </div>
                    <ReportStatusBadge status={r.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
