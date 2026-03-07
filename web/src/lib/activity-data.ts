import { prisma } from "@/lib/prisma";

export type ActivityEntry = {
  id: string;
  action: string;
  entityType: string | null;
  entityId: string | null;
  metadata: string | null;
  createdAt: Date;
  projectName: string | null;
  userName: string | null;
  userEmail: string;
};

/**
 * Fetch recent activity across all projects in the user's workspaces (audit trail).
 */
export async function getActivityForWorkspace(userId: string): Promise<ActivityEntry[]> {
  const memberships = await prisma.workspaceMember.findMany({
    where: { userId },
    select: { workspaceId: true },
  });
  const workspaceIds = memberships.map((m) => m.workspaceId);
  if (workspaceIds.length === 0) return [];

  const logs = await prisma.activityLog.findMany({
    where: {
      project: { workspaceId: { in: workspaceIds } },
    },
    include: {
      project: { select: { name: true } },
      user: { select: { name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return logs.map((a) => ({
    id: a.id,
    action: a.action,
    entityType: a.entityType,
    entityId: a.entityId,
    metadata: a.metadata,
    createdAt: a.createdAt,
    projectName: a.project?.name ?? null,
    userName: a.user.name ?? null,
    userEmail: a.user.email,
  }));
}
