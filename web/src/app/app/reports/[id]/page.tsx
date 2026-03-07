import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ArrowLeft,
  Pencil,
  FileText,
  ChartBar,
  Eye,
  Export,
} from "@phosphor-icons/react/ssr";
import { ReportStatusBadge } from "@/components/reports/ReportStatusBadge";
import { DeleteReportButton } from "@/components/reports/DeleteReportButton";
import { SectionCard } from "@/components/reports/SectionCard";
import { AddSectionForm } from "@/components/reports/AddSectionForm";
import { FindingsSidebar } from "@/components/reports/FindingsSidebar";

export default async function ReportBuilderPage({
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
      project: { select: { id: true, name: true } },
      sections: { orderBy: { sortOrder: "asc" } },
    },
  });

  if (!report) notFound();

  const findings = await prisma.finding.findMany({
    where: { projectId: report.projectId },
    select: {
      id: true,
      title: true,
      theme: true,
      _count: { select: { evidence: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/app/reports">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="text-lg" />
            Back to reports
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <Link href={`/app/reports/${report.id}/view`} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="gap-2">
              <Eye className="text-lg" />
              Preview
            </Button>
          </Link>
          <a
            href={`/app/reports/${report.id}/view`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
          >
            <Button size="sm" className="gap-2">
              <Export className="text-lg" />
              Export PDF
            </Button>
          </a>
          <Link href={`/app/reports/${report.id}/edit`}>
            <Button variant="outline" size="sm" className="gap-2">
              <Pencil className="text-lg" />
              Edit report
            </Button>
          </Link>
          <DeleteReportButton reportId={report.id} reportTitle={report.title} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="border-b border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                    {report.title}
                  </h1>
                  <Link
                    href={`/app/projects/${report.project.id}`}
                    className="mt-1 flex items-center gap-1 text-sm text-primary hover:underline"
                  >
                    <ChartBar className="text-base" />
                    {report.project.name}
                  </Link>
                </div>
                <ReportStatusBadge status={report.status} />
              </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div>
                <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-4">
                  Sections
                </h2>
                {report.sections.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                    No sections yet. Add one below to build your report.
                  </p>
                ) : (
                  <ul className="space-y-4">
                    {report.sections.map((sec) => (
                      <li key={sec.id}>
                        <SectionCard reportId={report.id} section={sec} />
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6">
                  <AddSectionForm reportId={report.id} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <FindingsSidebar projectId={report.projectId} findings={findings} />
          </div>
        </div>
      </div>
    </div>
  );
}
