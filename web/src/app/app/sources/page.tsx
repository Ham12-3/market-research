import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Plus, FileMagnifyingGlass } from "@phosphor-icons/react/ssr";

export default async function SourcesListPage() {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const sources = await prisma.source.findMany({
    include: { _count: { select: { evidence: true } } },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Sources
        </h1>
        <Link href="/app/sources/new">
          <Button className="gap-2">
            <Plus className="text-lg" />
            New source
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            All sources
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Reference sources for evidence. Link sources to evidence when adding quotes to findings.
          </p>
        </CardHeader>
        <CardContent className="p-0">
          {sources.length === 0 ? (
            <div className="p-12 text-center">
              <FileMagnifyingGlass className="mx-auto text-4xl text-slate-300 dark:text-slate-600 mb-4" />
              <p className="text-slate-500 dark:text-slate-400 mb-4">
                No sources yet. Add documents, reports, or references to link to evidence.
              </p>
              <Link href="/app/sources/new">
                <Button>New source</Button>
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {sources.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/app/sources/${s.id}`}
                    className="group flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <FileMagnifyingGlass className="text-2xl" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors truncate">
                          {s.title}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                          {s.type || "—"}
                          {s._count.evidence > 0 &&
                            ` • ${s._count.evidence} evidence linked`}
                        </p>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
