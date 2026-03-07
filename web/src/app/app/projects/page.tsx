import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Plus, Briefcase, ChartBar } from "@phosphor-icons/react/ssr";
import { ProjectStatusBadge } from "@/components/projects/ProjectStatusBadge";

export default async function ProjectsListPage() {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    select: { workspaceId: true },
  });
  const workspaceIds = memberships.map((m) => m.workspaceId);

  const projects = await prisma.project.findMany({
    where: { workspaceId: { in: workspaceIds } },
    include: {
      _count: {
        select: { interviews: true, findings: true, reports: true },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Projects
        </h1>
        <Link href="/app/projects/new">
          <Button className="gap-2">
            <Plus className="text-lg" />
            New Project
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            All projects
          </h2>
        </CardHeader>
        <CardContent className="p-0">
          {projects.length === 0 ? (
            <div className="p-12 text-center">
              <Briefcase className="mx-auto text-4xl text-slate-300 dark:text-slate-600 mb-4" />
              <p className="text-slate-500 dark:text-slate-400 mb-4">
                No projects yet. Create one to get started.
              </p>
              <Link href="/app/projects/new">
                <Button>New Project</Button>
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {projects.map((project) => (
                <li key={project.id}>
                  <Link
                    href={`/app/projects/${project.id}`}
                    className="group flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <ChartBar className="text-2xl" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors truncate">
                          {project.name}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                          {project.description || "—"} •{" "}
                          {project._count.interviews} interview
                          {project._count.interviews !== 1 ? "s" : ""},{" "}
                          {project._count.findings} finding
                          {project._count.findings !== 1 ? "s" : ""}
                        </p>
                      </div>
                    </div>
                    <ProjectStatusBadge status={project.status} />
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
