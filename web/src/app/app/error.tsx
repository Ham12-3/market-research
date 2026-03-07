"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Warning } from "@phosphor-icons/react";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="max-w-md mx-auto py-16 px-4 text-center">
      <div className="h-16 w-16 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto mb-4">
        <Warning className="text-4xl" weight="fill" />
      </div>
      <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
        Something went wrong
      </h2>
      <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
        {error.message || "An unexpected error occurred."}
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
