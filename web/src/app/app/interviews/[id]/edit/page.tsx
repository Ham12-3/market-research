import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { InterviewForm } from "@/components/interviews/InterviewForm";

export default async function EditInterviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session?.user?.id) notFound();

  const { id } = await params;
  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    select: { workspaceId: true },
  });
  const workspaceIds = memberships.map((m) => m.workspaceId);

  const interview = await prisma.interview.findFirst({
    where: { id, project: { workspaceId: { in: workspaceIds } } },
  });

  if (!interview) notFound();

  const projects = await prisma.project.findMany({
    where: { workspaceId: { in: workspaceIds } },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href={`/app/interviews/${interview.id}`}>
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="text-lg" />
          Back to interview
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Edit interview
          </h1>
        </CardHeader>
        <CardContent>
          <InterviewForm
            action="edit"
            projects={projects}
            interviewId={interview.id}
            defaultProjectId={interview.projectId}
            defaultTitle={interview.title}
            defaultInterviewee={interview.interviewee}
            defaultDate={interview.date?.toISOString() ?? null}
            defaultStatus={interview.status}
            defaultNotes={interview.notes}
          />
        </CardContent>
      </Card>
    </div>
  );
}
