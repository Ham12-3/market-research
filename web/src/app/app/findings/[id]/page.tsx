import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ArrowLeft,
  Pencil,
  Lightbulb,
  ChartBar,
  FileText,
  MicrophoneStage,
} from "@phosphor-icons/react/ssr";
import { FindingReviewBadge } from "@/components/findings/FindingReviewBadge";
import { EvidenceBlock } from "@/components/findings/EvidenceBlock";
import { AddEvidenceForm } from "@/components/findings/AddEvidenceForm";
import { CommentForm } from "@/components/findings/CommentForm";
import { CommentList } from "@/components/findings/CommentList";
import { DeleteFindingButton } from "@/components/findings/DeleteFindingButton";

export default async function FindingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const { id } = await params;
  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    select: { workspaceId: true },
  });
  const workspaceIds = memberships.map((m) => m.workspaceId);

  const finding = await prisma.finding.findFirst({
    where: {
      id,
      project: { workspaceId: { in: workspaceIds } },
    },
    include: {
      project: { select: { id: true, name: true } },
      interview: { select: { id: true, title: true } },
      evidence: {
        include: {
          transcript: {
            select: {
              id: true,
              interview: { select: { id: true, title: true } },
            },
          },
          source: { select: { id: true, title: true } },
        },
      },
      comments: {
        orderBy: { createdAt: "asc" },
        include: { user: { select: { name: true, email: true } } },
      },
    },
  });

  if (!finding) notFound();

  // Transcripts for this project (for add-evidence dropdown)
  const transcripts = await prisma.transcript.findMany({
    where: {
      interview: {
        projectId: finding.projectId,
        project: { workspaceId: { in: workspaceIds } },
      },
    },
    include: {
      interview: { select: { id: true, title: true } },
    },
  });

  const sources = await prisma.source.findMany({
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });

  const evidenceWithRelations = finding.evidence.map((e) => ({
    id: e.id,
    quote: e.quote,
    location: e.location,
    transcript: e.transcript
      ? {
          id: e.transcript.id,
          interview: e.transcript.interview,
        }
      : null,
    source: e.source,
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/app/findings">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="text-lg" />
            Back to findings
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <Link href={`/app/findings/${finding.id}/edit`}>
            <Button variant="outline" size="sm" className="gap-2">
              <Pencil className="text-lg" />
              Edit
            </Button>
          </Link>
          <DeleteFindingButton findingId={finding.id} findingTitle={finding.title} />
        </div>
      </div>

      <Card>
        <CardHeader className="border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Lightbulb className="text-2xl" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                  {finding.title}
                </h1>
                <div className="flex flex-wrap items-center gap-2 mt-1 text-sm text-slate-500 dark:text-slate-400">
                  <Link
                    href={`/app/projects/${finding.project.id}`}
                    className="flex items-center gap-1 text-primary hover:underline"
                  >
                    <ChartBar className="text-base" />
                    {finding.project.name}
                  </Link>
                  {finding.theme && <span>• {finding.theme}</span>}
                  {finding.confidence && <span>• {finding.confidence}</span>}
                  {finding.interview && (
                    <Link
                      href={`/app/interviews/${finding.interview.id}`}
                      className="flex items-center gap-1 text-primary hover:underline"
                    >
                      <MicrophoneStage className="text-base" />
                      {finding.interview.title}
                    </Link>
                  )}
                </div>
              </div>
            </div>
            <FindingReviewBadge reviewState={finding.reviewState} />
          </div>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          <section>
            <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              Summary
            </h2>
            <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
              {finding.summary}
            </p>
          </section>

          <section>
            <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
              Evidence
            </h2>
            <EvidenceBlock findingId={finding.id} evidence={evidenceWithRelations} />
            <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                Add evidence (quote + optional transcript/source)
              </p>
              <AddEvidenceForm
                findingId={finding.id}
                transcripts={transcripts}
                sources={sources}
                defaultTranscriptId={finding.interviewId ? undefined : null}
              />
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
              Comments
            </h2>
            <CommentList comments={finding.comments} />
            <div className="mt-4">
              <CommentForm findingId={finding.id} />
            </div>
          </section>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2 text-sm">
        <Link
          href={`/app/projects/${finding.project.id}`}
          className="text-primary hover:underline flex items-center gap-1"
        >
          <ChartBar className="text-base" />
          Project
        </Link>
        <Link href="/app/reports" className="text-primary hover:underline flex items-center gap-1">
          <FileText className="text-base" />
          Reports
        </Link>
      </div>
    </div>
  );
}
