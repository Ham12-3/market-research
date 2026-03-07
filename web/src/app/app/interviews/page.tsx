import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Plus, MicrophoneStage } from "@phosphor-icons/react/ssr";
import { InterviewStatusBadge } from "@/components/interviews/InterviewStatusBadge";

export default async function InterviewsListPage({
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

  const interviews = await prisma.interview.findMany({
    where: {
      project: { workspaceId: { in: workspaceIds } },
      ...(projectId ? { projectId } : {}),
    },
    include: {
      project: { select: { id: true, name: true } },
      _count: { select: { transcripts: true } },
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
          Interviews
        </h1>
        <Link href="/app/interviews/new">
          <Button className="gap-2">
            <Plus className="text-lg" />
            New interview
          </Button>
        </Link>
      </div>

      {projects.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Link
            href="/app/interviews"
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
              href={`/app/interviews?projectId=${p.id}`}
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
            All interviews
          </h2>
        </CardHeader>
        <CardContent className="p-0">
          {interviews.length === 0 ? (
            <div className="p-12 text-center">
              <MicrophoneStage className="mx-auto text-4xl text-slate-300 dark:text-slate-600 mb-4" />
              <p className="text-slate-500 dark:text-slate-400 mb-4">
                No interviews yet. Create one to get started.
              </p>
              <Link href="/app/interviews/new">
                <Button>New interview</Button>
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {interviews.map((interview) => (
                <li key={interview.id}>
                  <Link
                    href={`/app/interviews/${interview.id}`}
                    className="group flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <MicrophoneStage className="text-2xl" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors truncate">
                          {interview.title}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                          {interview.project.name}
                          {interview.interviewee
                            ? ` • ${interview.interviewee}`
                            : ""}
                          {interview._count.transcripts > 0 &&
                            ` • ${interview._count.transcripts} transcript${interview._count.transcripts !== 1 ? "s" : ""}`}
                        </p>
                      </div>
                    </div>
                    <InterviewStatusBadge status={interview.status} />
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
