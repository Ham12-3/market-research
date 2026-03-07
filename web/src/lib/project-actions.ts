"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { ProjectStatus } from "@prisma/client";

async function getUserWorkspaceIds(): Promise<string[]> {
  const session = await getSession();
  if (!session?.user?.id) return [];
  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    select: { workspaceId: true },
  });
  return memberships.map((m) => m.workspaceId);
}

async function assertProjectAccess(projectId: string) {
  const workspaceIds = await getUserWorkspaceIds();
  const project = await prisma.project.findFirst({
    where: { id: projectId, workspaceId: { in: workspaceIds } },
  });
  if (!project) throw new Error("Project not found");
  return project;
}

export async function createProject(formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const workspaceIds = await getUserWorkspaceIds();
  if (workspaceIds.length === 0) throw new Error("No workspace");

  const name = (formData.get("name") as string)?.trim();
  if (!name) throw new Error("Name is required");

  const description = (formData.get("description") as string)?.trim() || null;
  const status = (formData.get("status") as ProjectStatus) || "draft";

  const project = await prisma.project.create({
    data: {
      workspaceId: workspaceIds[0],
      name,
      description,
      status,
    },
  });

  await prisma.activityLog.create({
    data: {
      projectId: project.id,
      userId: session.user.id,
      action: "project_created",
      entityType: "project",
      entityId: project.id,
    },
  });

  revalidatePath("/app");
  revalidatePath("/app/projects");
  redirect(`/app/projects/${project.id}`);
}

export async function updateProject(projectId: string, formData: FormData) {
  await assertProjectAccess(projectId);

  const name = (formData.get("name") as string)?.trim();
  if (!name) throw new Error("Name is required");

  const description = (formData.get("description") as string)?.trim() || null;
  const status = (formData.get("status") as ProjectStatus) || "draft";

  await prisma.project.update({
    where: { id: projectId },
    data: { name, description, status },
  });

  revalidatePath("/app");
  revalidatePath("/app/projects");
  revalidatePath(`/app/projects/${projectId}`);
  redirect(`/app/projects/${projectId}`);
}

export async function deleteProject(projectId: string) {
  await assertProjectAccess(projectId);
  await prisma.project.delete({ where: { id: projectId } });
  revalidatePath("/app");
  revalidatePath("/app/projects");
  redirect("/app/projects");
}

export async function createObjective(projectId: string, formData: FormData) {
  await assertProjectAccess(projectId);

  const title = (formData.get("title") as string)?.trim();
  if (!title) throw new Error("Title is required");

  const description = (formData.get("description") as string)?.trim() || null;

  const maxOrder = await prisma.researchObjective.findFirst({
    where: { projectId },
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });

  await prisma.researchObjective.create({
    data: {
      projectId,
      title,
      description,
      sortOrder: (maxOrder?.sortOrder ?? -1) + 1,
    },
  });

  revalidatePath(`/app/projects/${projectId}`);
}

export async function updateObjective(
  projectId: string,
  objectiveId: string,
  formData: FormData
) {
  await assertProjectAccess(projectId);

  const title = (formData.get("title") as string)?.trim();
  if (!title) throw new Error("Title is required");

  const description = (formData.get("description") as string)?.trim() || null;

  await prisma.researchObjective.updateMany({
    where: { id: objectiveId, projectId },
    data: { title, description },
  });

  revalidatePath(`/app/projects/${projectId}`);
}

export async function deleteObjective(
  projectId: string,
  objectiveId: string
) {
  await assertProjectAccess(projectId);
  await prisma.researchObjective.deleteMany({
    where: { id: objectiveId, projectId },
  });
  revalidatePath(`/app/projects/${projectId}`);
}
