"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { InterviewStatus } from "@prisma/client";

async function getUserWorkspaceIds(): Promise<string[]> {
  const session = await getSession();
  if (!session?.user?.id) return [];
  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    select: { workspaceId: true },
  });
  return memberships.map((m) => m.workspaceId);
}

async function assertInterviewAccess(interviewId: string) {
  const workspaceIds = await getUserWorkspaceIds();
  const interview = await prisma.interview.findFirst({
    where: {
      id: interviewId,
      project: { workspaceId: { in: workspaceIds } },
    },
  });
  if (!interview) throw new Error("Interview not found");
  return interview;
}

export async function createInterview(formData: FormData) {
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

  const interviewee = (formData.get("interviewee") as string)?.trim() || null;
  const dateStr = (formData.get("date") as string)?.trim();
  const date = dateStr ? new Date(dateStr) : null;
  const status = (formData.get("status") as InterviewStatus) || "scheduled";
  const notes = (formData.get("notes") as string)?.trim() || null;

  const interview = await prisma.interview.create({
    data: {
      projectId,
      title,
      interviewee,
      date,
      status,
      notes,
    },
  });

  await prisma.activityLog.create({
    data: {
      projectId,
      userId: session.user.id,
      action: "interview_created",
      entityType: "interview",
      entityId: interview.id,
    },
  });

  revalidatePath("/app");
  revalidatePath("/app/projects");
  revalidatePath("/app/interviews");
  redirect(`/app/interviews/${interview.id}`);
}

export async function updateInterview(
  interviewId: string,
  formData: FormData
) {
  await assertInterviewAccess(interviewId);

  const title = (formData.get("title") as string)?.trim();
  if (!title) throw new Error("Title is required");

  const interviewee = (formData.get("interviewee") as string)?.trim() || null;
  const dateStr = (formData.get("date") as string)?.trim();
  const date = dateStr ? new Date(dateStr) : null;
  const status = (formData.get("status") as InterviewStatus) || "scheduled";
  const notes = (formData.get("notes") as string)?.trim() || null;

  await prisma.interview.update({
    where: { id: interviewId },
    data: { title, interviewee, date, status, notes },
  });

  revalidatePath("/app");
  revalidatePath("/app/interviews");
  revalidatePath(`/app/interviews/${interviewId}`);
  redirect(`/app/interviews/${interviewId}`);
}

export async function deleteInterview(interviewId: string) {
  const interview = await assertInterviewAccess(interviewId);
  await prisma.interview.delete({ where: { id: interviewId } });
  revalidatePath("/app");
  revalidatePath("/app/interviews");
  revalidatePath("/app/projects");
  redirect("/app/interviews");
}

export async function uploadTranscript(
  interviewId: string,
  formData: FormData
) {
  const session = await getSession();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await assertInterviewAccess(interviewId);

  const file = formData.get("file") as File | null;
  const content = (formData.get("content") as string)?.trim();

  let text = content || "";
  if (file && file.size > 0) {
    text = await file.text();
  }
  if (!text) throw new Error("Provide transcript text or upload a file");

  const fileName = file?.name || null;

  await prisma.transcript.create({
    data: {
      interviewId,
      content: text,
      fileName,
    },
  });

  await prisma.interview.update({
    where: { id: interviewId },
    data: { status: "transcript_uploaded" },
  });

  revalidatePath(`/app/interviews/${interviewId}`);
  revalidatePath("/app/interviews");
}
