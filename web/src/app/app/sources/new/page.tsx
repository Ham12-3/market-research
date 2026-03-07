import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { SourceForm } from "@/components/sources/SourceForm";

export default function NewSourcePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/app/sources">
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="text-lg" />
          Back to sources
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            New source
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Add a reference (document, report, survey). You can link it to evidence when adding quotes to findings.
          </p>
        </CardHeader>
        <CardContent>
          <SourceForm />
        </CardContent>
      </Card>
    </div>
  );
}
