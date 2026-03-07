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

async function assertReportAccess(reportId: string) {
  const workspaceIds = await getUserWorkspaceIds();
  const report = await prisma.report.findFirst({
    where: {
      id: reportId,
      project: { workspaceId: { in: workspaceIds } },
    },
  });
  if (!report) throw new Error("Report not found");
  return report;
}

export async function createReport(formData: FormData) {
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

  const report = await prisma.report.create({
    data: { projectId, title, status: "draft" },
  });

  await prisma.activityLog.create({
    data: {
      projectId,
      userId: session.user.id,
      action: "report_created",
      entityType: "report",
      entityId: report.id,
      metadata: JSON.stringify({ title: report.title }),
    },
  });

  revalidatePath("/app");
  revalidatePath("/app/reports");
  revalidatePath("/app/activity");
  revalidatePath(`/app/projects/${projectId}`);
  redirect(`/app/reports/${report.id}`);
}

export async function updateReport(reportId: string, formData: FormData) {
  const report = await assertReportAccess(reportId);

  const title = (formData.get("title") as string)?.trim();
  if (!title) throw new Error("Title is required");

  const status = (formData.get("status") as string)?.trim() || "draft";

  await prisma.report.update({
    where: { id: reportId },
    data: { title, status },
  });

  revalidatePath("/app");
  revalidatePath("/app/reports");
  revalidatePath(`/app/reports/${reportId}`);
  revalidatePath(`/app/reports/${reportId}/view`);
  revalidatePath(`/app/projects/${report.projectId}`);
  redirect(`/app/reports/${reportId}`);
}

export async function deleteReport(reportId: string) {
  const report = await assertReportAccess(reportId);
  await prisma.report.delete({ where: { id: reportId } });
  revalidatePath("/app");
  revalidatePath("/app/reports");
  revalidatePath(`/app/projects/${report.projectId}`);
  redirect("/app/reports");
}

export async function createSection(reportId: string, formData: FormData) {
  await assertReportAccess(reportId);

  const title = (formData.get("title") as string)?.trim();
  if (!title) throw new Error("Section title is required");

  const content = (formData.get("content") as string)?.trim() ?? "";

  const maxOrder = await prisma.reportSection.findFirst({
    where: { reportId },
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });
  const sortOrder = (maxOrder?.sortOrder ?? -1) + 1;

  await prisma.reportSection.create({
    data: { reportId, title, content, sortOrder },
  });

  revalidatePath(`/app/reports/${reportId}`);
  revalidatePath(`/app/reports/${reportId}/view`);
}

export async function updateSection(
  reportId: string,
  sectionId: string,
  formData: FormData
) {
  await assertReportAccess(reportId);

  const title = (formData.get("title") as string)?.trim();
  if (!title) throw new Error("Section title is required");

  const content = (formData.get("content") as string)?.trim() ?? "";

  await prisma.reportSection.updateMany({
    where: { id: sectionId, reportId },
    data: { title, content },
  });

  revalidatePath(`/app/reports/${reportId}`);
  revalidatePath(`/app/reports/${reportId}/view`);
}

export async function deleteSection(reportId: string, sectionId: string) {
  await assertReportAccess(reportId);
  await prisma.reportSection.deleteMany({
    where: { id: sectionId, reportId },
  });
  revalidatePath(`/app/reports/${reportId}`);
  revalidatePath(`/app/reports/${reportId}/view`);
}

export async function reorderSections(
  reportId: string,
  sectionIds: string[]
) {
  await assertReportAccess(reportId);
  await prisma.$transaction(
    sectionIds.map((id, index) =>
      prisma.reportSection.updateMany({
        where: { id, reportId },
        data: { sortOrder: index },
      })
    )
  );
  revalidatePath(`/app/reports/${reportId}`);
  revalidatePath(`/app/reports/${reportId}/view`);
}
