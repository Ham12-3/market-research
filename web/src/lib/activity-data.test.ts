import { describe, it, expect, vi, beforeEach } from "vitest";
import { getActivityForWorkspace } from "./activity-data";

vi.mock("@/lib/prisma", () => ({
  prisma: {
    workspaceMember: { findMany: vi.fn() },
    activityLog: { findMany: vi.fn() },
  },
}));

import { prisma } from "@/lib/prisma";

describe("getActivityForWorkspace", () => {
  beforeEach(() => {
    vi.mocked(prisma.workspaceMember.findMany).mockResolvedValue([
      { workspaceId: "ws-1" },
    ] as never);
  });

  it("returns empty array when user has no workspaces", async () => {
    vi.mocked(prisma.workspaceMember.findMany).mockResolvedValue([]);
    const result = await getActivityForWorkspace("user-1");
    expect(result).toEqual([]);
    expect(prisma.activityLog.findMany).not.toHaveBeenCalled();
  });

  it("returns mapped activity when user has workspaces", async () => {
    const now = new Date();
    vi.mocked(prisma.activityLog.findMany).mockResolvedValue([
      {
        id: "log-1",
        action: "project_created",
        entityType: "project",
        entityId: "proj-1",
        metadata: JSON.stringify({ title: "Alpha" }),
        createdAt: now,
        projectId: "proj-1",
        userId: "user-1",
        project: { name: "Alpha" },
        user: { name: "Test", email: "test@example.com" },
      },
    ] as never);
    const result = await getActivityForWorkspace("user-1");
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({
      id: "log-1",
      action: "project_created",
      entityType: "project",
      projectName: "Alpha",
      userName: "Test",
      userEmail: "test@example.com",
    });
    expect(prisma.activityLog.findMany).toHaveBeenCalledWith({
      where: { project: { workspaceId: { in: ["ws-1"] } } },
      include: expect.any(Object),
      orderBy: { createdAt: "desc" },
      take: 50,
    });
  });
});
