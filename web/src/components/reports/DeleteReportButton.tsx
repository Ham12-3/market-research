"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Trash } from "@phosphor-icons/react";
import { deleteReport } from "@/lib/report-actions";

export function DeleteReportButton({
  reportId,
  reportTitle,
}: {
  reportId: string;
  reportTitle: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm(`Delete report "${reportTitle}"? This cannot be undone.`)) return;
    startTransition(() => {
      deleteReport(reportId);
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
