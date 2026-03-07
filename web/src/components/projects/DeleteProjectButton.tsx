"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Trash } from "@phosphor-icons/react";
import { deleteProject } from "@/lib/project-actions";

export function DeleteProjectButton({
  projectId,
  projectName,
}: {
  projectId: string;
  projectName: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm(`Delete project "${projectName}"? This cannot be undone.`))
      return;
    startTransition(() => {
      deleteProject(projectId);
    });
  }

  return (
    <Button
      variant="outline"
      size="sm"
      className="gap-2 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 dark:border-red-900 dark:hover:bg-red-900/20"
      onClick={handleClick}
      disabled={isPending}
    >
      <Trash className="text-lg" />
      Delete
    </Button>
  );
}
