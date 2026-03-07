import { ChatCircle } from "@phosphor-icons/react/ssr";

type CommentItem = {
  id: string;
  body: string;
  createdAt: Date;
  user: { name?: string | null; email?: string | null };
};

export function CommentList({ comments }: { comments: CommentItem[] }) {
  if (comments.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        No comments yet.
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {comments.map((c) => (
        <li key={c.id} className="flex gap-3">
          <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <ChatCircle className="text-lg" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-slate-700 dark:text-slate-300">{c.body}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {c.user.name || c.user.email || "User"} •{" "}
              {new Date(c.createdAt).toLocaleDateString(undefined, {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
