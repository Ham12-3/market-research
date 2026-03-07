import { prisma } from "@/lib/prisma";

export type DashboardCounts = {
  activeProjects: number;
  pendingReports: number;
  interviewsAnalysed: number;
  keyInsights: number;
};

export type RecentProject = {
  id: string;
  name: string;
  description: string | null;
  status: string;
  progress: number;
  interviewCount: number;
  pendingInterviews: number;
  memberInitials: string[];
};

export type ActivityItem = {
  id: string;
  action: string;
  entityType: string | null;
  metadata: string | null;
  createdAt: Date;
  projectName: string | null;
};

export type ReportStatus = {
  total: number;
  done: number;
  active: number;
  queue: number;
};

export type DashboardData = {
  counts: DashboardCounts;
  recentProjects: RecentProject[];
  activity: ActivityItem[];
  reportStatus: ReportStatus;
  insights: { projectName: string; summary: string }[];
};

/**
 * Fetch dashboard data for the given user (by workspace membership).
 */
export async function getDashboardData(userId: string): Promise<DashboardData> {
  const memberships = await prisma.workspaceMember.findMany({
    where: { userId },
    select: { workspaceId: true },
  });
  const workspaceIds = memberships.map((m) => m.workspaceId);
  if (workspaceIds.length === 0) {
    return {
      counts: {
        activeProjects: 0,
        pendingReports: 0,
        interviewsAnalysed: 0,
        keyInsights: 0,
      },
      recentProjects: [],
      activity: [],
      reportStatus: { total: 0, done: 0, active: 0, queue: 0 },
      insights: [],
    };
  }

  const [projects, reportCounts, interviewAnalysedCount, findingCount, reports, activityLogs, findingsWithProject] =
    await Promise.all([
      prisma.project.findMany({
        where: { workspaceId: { in: workspaceIds } },
        include: {
          interviews: true,
          _count: { select: { interviews: true } },
        },
        orderBy: { updatedAt: "desc" },
        take: 10,
      }),
      prisma.report.groupBy({
        by: ["status"],
        where: { project: { workspaceId: { in: workspaceIds } } },
        _count: true,
      }),
      prisma.interview.count({
        where: {
          project: { workspaceId: { in: workspaceIds } },
          status: "analysed",
        },
      }),
      prisma.finding.count({
        where: { project: { workspaceId: { in: workspaceIds } } },
      }),
      prisma.report.findMany({
        where: { project: { workspaceId: { in: workspaceIds } } },
        select: { status: true },
      }),
      prisma.activityLog.findMany({
        where: { userId },
        include: { project: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
        take: 10,
      }),
      prisma.finding.findMany({
        where: { project: { workspaceId: { in: workspaceIds } } },
        select: { summary: true, project: { select: { name: true } } },
        take: 4,
      }),
    ]);

  const activeProjects = projects.filter(
    (p) => p.status === "in_progress" || p.status === "draft"
  ).length;
  const reportStatusMap = reports.reduce(
    (acc, r) => {
      if (r.status === "final") acc.done++;
      else if (r.status === "draft") acc.active++;
      else acc.queue++;
      return acc;
    },
    { done: 0, active: 0, queue: 0 }
  );
  const totalReports = reports.length;
  const pendingReportsCount = reportStatusMap.active + reportStatusMap.queue;

  const recentProjects: RecentProject[] = projects.slice(0, 5).map((p) => {
    const total = p.interviews.length;
    const analysed = p.interviews.filter((i) => i.status === "analysed").length;
    const pending = p.interviews.filter(
      (i) =>
        i.status === "scheduled" ||
        i.status === "completed" ||
        i.status === "transcript_uploaded"
    ).length;
    const computed =
      total > 0 ? Math.round((analysed / total) * 100) : 0;
    const progress = p.status === "complete" ? 100 : computed;
    return {
      id: p.id,
      name: p.name,
      description: p.description,
      status: p.status,
      progress,
      interviewCount: total,
      pendingInterviews: pending,
      memberInitials: ["DU"],
    };
  });

  const activity: ActivityItem[] = activityLogs.map((a) => ({
    id: a.id,
    action: a.action,
    entityType: a.entityType,
    metadata: a.metadata,
    createdAt: a.createdAt,
    projectName: a.project?.name ?? null,
  }));

  const insights = findingsWithProject.map((f) => ({
    projectName: f.project.name,
    summary: f.summary.slice(0, 120) + (f.summary.length > 120 ? "…" : ""),
  }));

  return {
    counts: {
      activeProjects,
      pendingReports: pendingReportsCount,
      interviewsAnalysed: interviewAnalysedCount,
      keyInsights: findingCount,
    },
    recentProjects,
    activity,
    reportStatus: {
      total: totalReports,
      done: reportStatusMap.done,
      active: reportStatusMap.active,
      queue: reportStatusMap.queue,
    },
    insights,
  };
}
