import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ArrowLeft,
  Pencil,
  Trash,
  CalendarBlank,
  MicrophoneStage,
  FileText,
} from "@phosphor-icons/react/ssr";
import { InterviewStatusBadge } from "@/components/interviews/InterviewStatusBadge";
import { TranscriptUpload } from "@/components/interviews/TranscriptUpload";
import { MockAIAnalysis } from "@/components/interviews/MockAIAnalysis";
import { DeleteInterviewButton } from "@/components/interviews/DeleteInterviewButton";

export default async function InterviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session?.user?.id) notFound();

  const { id } = await params;
  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    select: { workspaceId: true },
  });
  const workspaceIds = memberships.map((m) => m.workspaceId);

  const interview = await prisma.interview.findFirst({
    where: { id, project: { workspaceId: { in: workspaceIds } } },
    include: {
      project: { select: { id: true, name: true } },
      transcripts: { orderBy: { uploadedAt: "desc" } },
    },
  });

  if (!interview) notFound();

  const latestTranscript = interview.transcripts[0];
  const dateStr = interview.date
    ? new Date(interview.date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link href="/app/interviews">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="text-lg" />
            Back to interviews
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <Link href={`/app/interviews/${interview.id}/edit`}>
            <Button variant="outline" size="sm" className="gap-2">
              <Pencil className="text-lg" />
              Edit
            </Button>
          </Link>
          <DeleteInterviewButton
            interviewId={interview.id}
            interviewTitle={interview.title}
          />
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {interview.title}
            </h1>
            <InterviewStatusBadge status={interview.status} />
          </div>
          <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <FileText size={16} />
              {interview.project.name}
            </span>
            {interview.interviewee && (
              <span className="inline-flex items-center gap-1.5">
                <MicrophoneStage size={16} />
                {interview.interviewee}
              </span>
            )}
            {dateStr && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarBlank size={16} />
                {dateStr}
              </span>
            )}
          </div>
          {interview.notes && (
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              {interview.notes}
            </p>
          )}
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Transcript
              </h2>
            </CardHeader>
            <CardContent className="p-6">
              {latestTranscript ? (
                <div className="space-y-4">
                  {latestTranscript.fileName && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      File: {latestTranscript.fileName} • Uploaded{" "}
                      {new Date(latestTranscript.uploadedAt).toLocaleString()}
                    </p>
                  )}
                  <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-4">
                    <pre className="whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed">
                      {latestTranscript.content}
                    </pre>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                  No transcript yet. Paste content or upload a file below.
                </p>
              )}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  {latestTranscript ? "Replace or add transcript" : "Upload transcript"}
                </h3>
                <TranscriptUpload interviewId={interview.id} />
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <MockAIAnalysis
            hasTranscript={!!latestTranscript}
            projectName={interview.project.name}
          />
        </div>
      </div>
    </div>
  );
}
