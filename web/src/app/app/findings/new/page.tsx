import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { FindingForm } from "@/components/findings/FindingForm";

export default async function NewFindingPage() {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    select: { workspaceId: true },
  });
  const workspaceIds = memberships.map((m) => m.workspaceId);

  const projects = await prisma.project.findMany({
    where: { workspaceId: { in: workspaceIds } },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  const interviews = await prisma.interview.findMany({
    where: { project: { workspaceId: { in: workspaceIds } } },
    select: { id: true, title: true, projectId: true },
    orderBy: { title: "asc" },
  });

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/app/findings">
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="text-lg" />
          Back to findings
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            New finding
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Add a finding with theme, confidence, and optional link to an interview. You can add evidence (quotes) on the finding detail page.
          </p>
        </CardHeader>
        <CardContent>
          <FindingForm action="create" projects={projects} interviews={interviews} />
        </CardContent>
      </Card>
    </div>
  );
}
