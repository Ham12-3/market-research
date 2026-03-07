import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { ProjectForm } from "@/components/projects/ProjectForm";

export default function NewProjectPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/app/projects">
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="text-lg" />
          Back to projects
        </Button>
      </Link>
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            New project
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Create a project to organise research, interviews, and reports.
          </p>
        </CardHeader>
        <CardContent>
          <ProjectForm action="create" />
        </CardContent>
      </Card>
    </div>
  );
}
