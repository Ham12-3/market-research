import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { ReportForm } from "@/components/reports/ReportForm";

export default async function EditReportPage({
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
    include: { project: { select: { id: true, name: true } } },
  });

  if (!report) notFound();

  const projects = await prisma.project.findMany({
    where: { workspaceId: { in: workspaceIds } },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href={`/app/reports/${report.id}`}>
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="text-lg" />
          Back to report
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Edit report
          </h1>
        </CardHeader>
        <CardContent>
          <ReportForm
            projects={projects}
            defaultProjectId={report.projectId}
            defaultTitle={report.title}
            defaultStatus={report.status}
            reportId={report.id}
          />
        </CardContent>
      </Card>
    </div>
  );
}
