import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Pencil, FileMagnifyingGlass, Lightbulb } from "@phosphor-icons/react/ssr";
import { SourceForm } from "@/components/sources/SourceForm";
import { DeleteSourceButton } from "@/components/sources/DeleteSourceButton";

export default async function SourceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const { id } = await params;
  const source = await prisma.source.findUnique({
    where: { id },
    include: {
      evidence: {
        include: {
          finding: {
            select: { id: true, title: true },
          },
        },
      },
    },
  });

  if (!source) notFound();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/app/sources">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="text-lg" />
            Back to sources
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <Link href={`/app/sources/${source.id}/edit`}>
            <Button variant="outline" size="sm" className="gap-2">
              <Pencil className="text-lg" />
              Edit
            </Button>
          </Link>
          <DeleteSourceButton sourceId={source.id} sourceTitle={source.title} />
        </div>
      </div>

      <Card>
        <CardHeader className="border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <FileMagnifyingGlass className="text-2xl" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                {source.title}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {source.type || "—"}
                {source.url && (
                  <>
                    {" • "}
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Open link
                    </a>
                  </>
                )}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          {source.metadata && (
            <section>
              <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Metadata / notes
              </h2>
              <pre className="text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap rounded-lg bg-slate-50 dark:bg-slate-800/50 p-4">
                {source.metadata}
              </pre>
            </section>
          )}
          <section>
            <h2 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              Evidence linked ({source.evidence.length})
            </h2>
            {source.evidence.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No evidence linked yet. When adding evidence to a finding, you can select this source.
              </p>
            ) : (
              <ul className="space-y-2">
                {source.evidence.map((e) => (
                  <li key={e.id}>
                    <Link
                      href={`/app/findings/${e.finding.id}`}
                      className="flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      <Lightbulb className="text-lg shrink-0" />
                      <span className="line-clamp-1">{e.finding.title}</span>
                    </Link>
                    <p className="ml-7 text-xs text-slate-500 dark:text-slate-400 italic line-clamp-2">
                      &ldquo;{e.quote}&rdquo;
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
