"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function getUserWorkspaceIds(): Promise<string[]> {
  const session = await getSession();
  if (!session?.user?.id) return [];
  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    select: { workspaceId: true },
  });
  return memberships.map((m) => m.workspaceId);
}

async function assertFindingAccess(findingId: string) {
  const workspaceIds = await getUserWorkspaceIds();
  const finding = await prisma.finding.findFirst({
    where: {
      id: findingId,
      project: { workspaceId: { in: workspaceIds } },
    },
  });
  if (!finding) throw new Error("Finding not found");
  return finding;
}

export async function createFinding(formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const workspaceIds = await getUserWorkspaceIds();
  if (workspaceIds.length === 0) throw new Error("No workspace");

  const projectId = (formData.get("projectId") as string)?.trim();
  if (!projectId) throw new Error("Project is required");

  const project = await prisma.project.findFirst({
    where: { id: projectId, workspaceId: { in: workspaceIds } },
  });
  if (!project) throw new Error("Project not found");

  const title = (formData.get("title") as string)?.trim();
  if (!title) throw new Error("Title is required");

  const summary = (formData.get("summary") as string)?.trim();
  if (!summary) throw new Error("Summary is required");

  let interviewId = (formData.get("interviewId") as string)?.trim() || null;
  if (interviewId) {
    const interview = await prisma.interview.findFirst({
      where: { id: interviewId, projectId },
    });
    if (!interview) interviewId = null;
  }
  const theme = (formData.get("theme") as string)?.trim() || null;
  const confidence = (formData.get("confidence") as string)?.trim() || null;
  const reviewState = (formData.get("reviewState") as string)?.trim() || null;

  const finding = await prisma.finding.create({
    data: {
      projectId,
      interviewId,
      title,
      summary,
      theme,
      confidence,
      reviewState: reviewState || "draft",
    },
  });

  await prisma.activityLog.create({
    data: {
      projectId,
      userId: session.user.id,
      action: "finding_created",
      entityType: "finding",
      entityId: finding.id,
      metadata: JSON.stringify({ title: finding.title }),
    },
  });

  revalidatePath("/app");
  revalidatePath("/app/findings");
  revalidatePath("/app/activity");
  revalidatePath(`/app/projects/${projectId}`);
  redirect(`/app/findings/${finding.id}`);
}

export async function updateFinding(findingId: string, formData: FormData) {
  const finding = await assertFindingAccess(findingId);

  const title = (formData.get("title") as string)?.trim();
  if (!title) throw new Error("Title is required");

  const summary = (formData.get("summary") as string)?.trim();
  if (!summary) throw new Error("Summary is required");

  const theme = (formData.get("theme") as string)?.trim() || null;
  const confidence = (formData.get("confidence") as string)?.trim() || null;
  const reviewState = (formData.get("reviewState") as string)?.trim() || null;

  await prisma.finding.update({
    where: { id: findingId },
    data: { title, summary, theme, confidence, reviewState },
  });

  revalidatePath("/app");
  revalidatePath("/app/findings");
  revalidatePath(`/app/findings/${findingId}`);
  revalidatePath(`/app/projects/${finding.projectId}`);
  redirect(`/app/findings/${findingId}`);
}

export async function deleteFinding(findingId: string) {
  const finding = await assertFindingAccess(findingId);
  await prisma.finding.delete({ where: { id: findingId } });
  revalidatePath("/app");
  revalidatePath("/app/findings");
  revalidatePath(`/app/projects/${finding.projectId}`);
  redirect("/app/findings");
}

export async function addEvidence(findingId: string, formData: FormData) {
  await assertFindingAccess(findingId);

  const quote = (formData.get("quote") as string)?.trim();
  if (!quote) throw new Error("Quote is required");

  const location = (formData.get("location") as string)?.trim() || null;
  const transcriptId = (formData.get("transcriptId") as string)?.trim() || null;
  const sourceId = (formData.get("sourceId") as string)?.trim() || null;

  await prisma.evidence.create({
    data: { findingId, quote, location, transcriptId, sourceId },
  });

  revalidatePath(`/app/findings/${findingId}`);
}

export async function deleteEvidence(findingId: string, evidenceId: string) {
  await assertFindingAccess(findingId);
  await prisma.evidence.deleteMany({
    where: { id: evidenceId, findingId },
  });
  revalidatePath(`/app/findings/${findingId}`);
}

export async function addComment(findingId: string, formData: FormData) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await assertFindingAccess(findingId);

  const body = (formData.get("body") as string)?.trim();
  if (!body) throw new Error("Comment is required");

  await prisma.comment.create({
    data: { findingId, userId: session.user.id, body },
  });

  revalidatePath(`/app/findings/${findingId}`);
}
