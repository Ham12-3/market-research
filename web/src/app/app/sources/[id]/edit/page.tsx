import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { SourceForm } from "@/components/sources/SourceForm";

export default async function EditSourcePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const { id } = await params;
  const source = await prisma.source.findUnique({ where: { id } });

  if (!source) notFound();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href={`/app/sources/${source.id}`}>
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="text-lg" />
          Back to source
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Edit source
          </h1>
        </CardHeader>
        <CardContent>
          <SourceForm
            sourceId={source.id}
            defaultTitle={source.title}
            defaultType={source.type}
            defaultUrl={source.url}
            defaultMetadata={source.metadata}
          />
        </CardContent>
      </Card>
    </div>
  );
}
