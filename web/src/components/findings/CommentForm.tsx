"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { addComment } from "@/lib/finding-actions";

export function CommentForm({ findingId }: { findingId: string }) {
  const action = async (formData: FormData) => {
    await addComment(findingId, formData);
  };

  return (
    <form action={action} className="flex flex-col gap-3">
      <label htmlFor="body" className="text-sm font-semibold text-slate-900 dark:text-white">
        Add comment
      </label>
      <textarea
        id="body"
        name="body"
        rows={3}
        required
        placeholder="Write a comment…"
        className="flex w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
      />
      <CommentSubmitButton />
    </form>
  );
}

function CommentSubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="sm" disabled={pending}>
      {pending ? "Posting…" : "Post comment"}
    </Button>
  );
}
