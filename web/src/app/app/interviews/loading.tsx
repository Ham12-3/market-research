import { Card, CardContent } from "@/components/ui/card";

export default function InterviewsLoading() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="h-9 w-44 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
      <Card>
        <CardContent className="p-0">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-6 py-4 border-b border-slate-200 dark:border-slate-800 last:border-0"
            >
              <div className="h-12 w-12 rounded-lg bg-slate-200 dark:bg-slate-700 animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-52 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
                <div className="h-3 w-56 bg-slate-100 dark:bg-slate-800 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
