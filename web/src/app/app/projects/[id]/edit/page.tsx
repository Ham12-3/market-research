import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { ProjectForm } from "@/components/projects/ProjectForm";

export default async function EditProjectPage({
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
  });

  if (!project) notFound();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href={`/app/projects/${project.id}`}>
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="text-lg" />
          Back to project
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Edit project
          </h1>
        </CardHeader>
        <CardContent>
          <ProjectForm
            action="edit"
            projectId={project.id}
            defaultName={project.name}
            defaultDescription={project.description}
            defaultStatus={project.status}
          />
        </CardContent>
      </Card>
    </div>
  );
}
