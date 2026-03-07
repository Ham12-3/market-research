"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Trash } from "@phosphor-icons/react";
import { deleteFinding } from "@/lib/finding-actions";

export function DeleteFindingButton({
  findingId,
  findingTitle,
}: {
  findingId: string;
  findingTitle: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm(`Delete finding "${findingTitle}"? This cannot be undone.`)) return;
    startTransition(() => {
      deleteFinding(findingId);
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
