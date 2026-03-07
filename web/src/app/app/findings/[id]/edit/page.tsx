import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { FindingForm } from "@/components/findings/FindingForm";

export default async function EditFindingPage({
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

  const finding = await prisma.finding.findFirst({
    where: {
      id,
      project: { workspaceId: { in: workspaceIds } },
    },
    include: {
      project: { select: { id: true, name: true } },
      interview: { select: { id: true, title: true } },
    },
  });

  if (!finding) notFound();

  const projects = await prisma.project.findMany({
    where: { workspaceId: { in: workspaceIds } },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  const projectInterviews = await prisma.interview.findMany({
    where: { projectId: finding.projectId },
    select: { id: true, title: true, projectId: true },
    orderBy: { title: "asc" },
  });

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href={`/app/findings/${finding.id}`}>
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="text-lg" />
          Back to finding
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Edit finding
          </h1>
        </CardHeader>
        <CardContent>
          <FindingForm
            action="edit"
            projects={projects}
            interviews={projectInterviews}
            findingId={finding.id}
            defaultProjectId={finding.projectId}
            defaultInterviewId={finding.interviewId}
            defaultTitle={finding.title}
            defaultSummary={finding.summary}
            defaultTheme={finding.theme}
            defaultConfidence={finding.confidence}
            defaultReviewState={finding.reviewState}
          />
        </CardContent>
      </Card>
    </div>
  );
}
