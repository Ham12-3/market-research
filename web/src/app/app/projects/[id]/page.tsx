import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ArrowLeft,
  Pencil,
  Trash,
  MicrophoneStage,
  FileText,
  Lightbulb,
  Users,
  ListChecks,
} from "@phosphor-icons/react/ssr";
import { ProjectStatusBadge } from "@/components/projects/ProjectStatusBadge";
import { ObjectiveList } from "@/components/projects/ObjectiveList";
import { DeleteProjectButton } from "@/components/projects/DeleteProjectButton";

export default async function ProjectDetailPage({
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

  const project = await prisma.project.findFirst({
    where: { id, workspaceId: { in: workspaceIds } },
    include: {
      researchObjectives: { orderBy: { sortOrder: "asc" } },
      _count: { select: { interviews: true, findings: true, reports: true } },
      workspace: {
        include: {
          members: { include: { user: { select: { name: true, email: true } } } },
        },
      },
    },
  });

  if (!project) notFound();

  const members = project.workspace.members.map((m) => ({
    name: m.user.name || m.user.email.split("@")[0],
    email: m.user.email,
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link href="/app/projects">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="text-lg" />
            Back to projects
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <Link href={`/app/projects/${project.id}/edit`}>
            <Button variant="outline" size="sm" className="gap-2">
              <Pencil className="text-lg" />
              Edit
            </Button>
          </Link>
          <DeleteProjectButton projectId={project.id} projectName={project.name} />
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {project.name}
            </h1>
            <ProjectStatusBadge status={project.status} />
          </div>
          {project.description && (
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              {project.description}
            </p>
          )}
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
          <span>{project._count.interviews} interviews</span>
          <span>{project._count.findings} findings</span>
          <span>{project._count.reports} reports</span>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ListChecks className="text-primary text-xl" />
                Research objectives
              </h2>
            </CardHeader>
            <CardContent className="p-6">
              <ObjectiveList
                projectId={project.id}
                objectives={project.researchObjectives}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Quick links
              </h2>
            </CardHeader>
            <CardContent className="p-4 space-y-2">
              <Link
                href={`/app/interviews?projectId=${project.id}`}
                className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-primary/30 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <MicrophoneStage className="text-primary text-xl shrink-0" />
                <span className="font-medium text-slate-900 dark:text-white">
                  Interviews
                </span>
                <span className="text-slate-500 text-sm ml-auto">
                  {project._count.interviews}
                </span>
              </Link>
              <Link
                href={`/app/reports?projectId=${project.id}`}
                className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-primary/30 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <FileText className="text-primary text-xl shrink-0" />
                <span className="font-medium text-slate-900 dark:text-white">
                  Reports
                </span>
                <span className="text-slate-500 text-sm ml-auto">
                  {project._count.reports}
                </span>
              </Link>
              <Link
                href={`/app/findings?projectId=${project.id}`}
                className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-primary/30 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <Lightbulb className="text-primary text-xl shrink-0" />
                <span className="font-medium text-slate-900 dark:text-white">
                  Findings
                </span>
                <span className="text-slate-500 text-sm ml-auto">
                  {project._count.findings}
                </span>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="text-primary text-xl" />
                Team
              </h2>
            </CardHeader>
            <CardContent className="p-4">
              {members.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No members in this workspace.
                </p>
              ) : (
                <ul className="space-y-2">
                  {members.map((m) => (
                    <li
                      key={m.email}
                      className="flex items-center gap-3 text-sm"
                    >
                      <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-xs shrink-0">
                        {m.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 dark:text-white truncate">
                          {m.name}
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 text-xs truncate">
                          {m.email}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
