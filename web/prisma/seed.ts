import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import * as bcrypt from "bcryptjs";

/** Demo account: demo@premium-ai.com / Demo123! */
const DEMO_PASSWORD = "Demo123!";

async function main() {
  const hash = await bcrypt.hash(DEMO_PASSWORD, 10);

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@premium-ai.com" },
    update: {},
    create: {
      email: "demo@premium-ai.com",
      name: "Demo User",
      passwordHash: hash,
      role: "admin",
    },
  });

  const workspace = await prisma.workspace.upsert({
    where: { slug: "default" },
    update: {},
    create: {
      name: "Default Workspace",
      slug: "default",
    },
  });

  await prisma.workspaceMember.upsert({
    where: {
      workspaceId_userId: { workspaceId: workspace.id, userId: demoUser.id },
    },
    update: {},
    create: {
      workspaceId: workspace.id,
      userId: demoUser.id,
      role: "admin",
    },
  });

  const project = await prisma.project.upsert({
    where: { id: "seed-project-alpha" },
    update: {},
    create: {
      id: "seed-project-alpha",
      workspaceId: workspace.id,
      name: "Project Alpha Due Diligence",
      description: "Consumer Tech Sector",
      status: "in_progress",
    },
  });

  await prisma.researchObjective.upsert({
    where: { id: "seed-obj-1" },
    update: {},
    create: {
      id: "seed-obj-1",
      projectId: project.id,
      title: "Market size and growth",
      description: "TAM, SAM, SOM and 5Y outlook",
      sortOrder: 0,
    },
  });

  const interview = await prisma.interview.upsert({
    where: { id: "seed-interview-1" },
    update: {},
    create: {
      id: "seed-interview-1",
      projectId: project.id,
      title: "Expert call — Former CEO",
      interviewee: "Former CEO, Target Co",
      status: "transcript_uploaded",
      date: new Date(),
    },
  });

  await prisma.transcript.upsert({
    where: { id: "seed-transcript-1" },
    update: {},
    create: {
      id: "seed-transcript-1",
      interviewId: interview.id,
      fileName: "expert-call-001.txt",
      content:
        "We saw subscription models gaining traction. Competitors are shifting; I would expect a 15% revenue impact if pricing is maintained. Regulatory hurdles in EU have come up in several conversations.",
    },
  });

  const finding = await prisma.finding.upsert({
    where: { id: "seed-finding-1" },
    update: {},
    create: {
      id: "seed-finding-1",
      projectId: project.id,
      interviewId: interview.id,
      title: "Subscription shift and revenue impact",
      summary:
        "Key competitors are shifting towards subscription models. Expect a 15% revenue impact if current pricing is maintained.",
      theme: "Competitive dynamics",
      confidence: "high",
      reviewState: "approved",
    },
  });

  await prisma.evidence.upsert({
    where: { id: "seed-evidence-1" },
    update: {},
    create: {
      id: "seed-evidence-1",
      findingId: finding.id,
      transcriptId: "seed-transcript-1",
      quote:
        "We saw subscription models gaining traction. Competitors are shifting; I would expect a 15% revenue impact if pricing is maintained.",
      location: "00:12:00",
    },
  });

  await prisma.activityLog.create({
    data: {
      projectId: project.id,
      userId: demoUser.id,
      action: "report_generated",
      entityType: "report",
      metadata: JSON.stringify({ title: "Q3 Summary" }),
    },
  });

  const project2 = await prisma.project.upsert({
    where: { id: "seed-project-healthcare" },
    update: {},
    create: {
      id: "seed-project-healthcare",
      workspaceId: workspace.id,
      name: "Healthcare Market Entry",
      description: "MedTech",
      status: "in_progress",
    },
  });

  await prisma.report.upsert({
    where: { id: "seed-report-1" },
    update: {},
    create: {
      id: "seed-report-1",
      projectId: project.id,
      title: "Q3 Summary",
      status: "final",
    },
  });

  await prisma.report.upsert({
    where: { id: "seed-report-2" },
    update: {},
    create: {
      id: "seed-report-2",
      projectId: project2.id,
      title: "Market Overview",
      status: "draft",
    },
  });

  await prisma.reportSection.upsert({
    where: { id: "seed-section-1" },
    update: {},
    create: {
      id: "seed-section-1",
      reportId: "seed-report-1",
      title: "Executive Summary",
      content: "TechCo operates in a rapidly expanding TAM, projected to grow at a strong CAGR. Key themes from expert interviews include defensible orchestration and enterprise demand.",
      sortOrder: 0,
    },
  });
  await prisma.reportSection.upsert({
    where: { id: "seed-section-2" },
    update: {},
    create: {
      id: "seed-section-2",
      reportId: "seed-report-1",
      title: "Key Findings",
      content: "Customer preference for bundled pricing emerged across multiple interviews. Competition is intensifying but differentiation remains possible in verticals.",
      sortOrder: 1,
    },
  });

  await prisma.source.upsert({
    where: { id: "seed-source-1" },
    update: {},
    create: {
      id: "seed-source-1",
      title: "Gartner Enterprise IT Spending Report 2024",
      type: "secondary",
      url: "https://www.gartner.com/en/documents/example",
      metadata: "Market sizing and growth assumptions.",
    },
  });
  await prisma.source.upsert({
    where: { id: "seed-source-2" },
    update: {},
    create: {
      id: "seed-source-2",
      title: "Internal expert interview summary",
      type: "interview",
      metadata: "Synthesis of 5 expert calls, Q3.",
    },
  });

  await prisma.activityLog.createMany({
    data: [
      {
        projectId: project.id,
        userId: demoUser.id,
        action: "interview_uploaded",
        entityType: "interview",
        metadata: JSON.stringify({ title: "Expert call with former CEO" }),
      },
      {
        projectId: project2.id,
        userId: demoUser.id,
        action: "team_added",
        entityType: "project",
        metadata: JSON.stringify({ name: "Sarah J." }),
      },
    ],
  });

  console.log("Seed complete. Demo login: demo@premium-ai.com /", DEMO_PASSWORD);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
