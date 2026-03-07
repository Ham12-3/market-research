import { getSession } from "@/lib/auth";
import { getActivityForWorkspace } from "@/lib/activity-data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ClockCounterClockwise } from "@phosphor-icons/react/ssr";

function formatAction(action: string): string {
  return action.replace(/_/g, " ");
}

export default async function ActivityPage() {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const activity = await getActivityForWorkspace(session.user.id);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Activity
      </h1>
      <Card>
        <CardHeader className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ClockCounterClockwise className="text-xl text-primary" />
            Recent activity
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Audit trail for projects in your workspace.
          </p>
        </CardHeader>
        <CardContent className="p-0">
          {activity.length === 0 ? (
            <div className="p-12 text-center text-slate-500 dark:text-slate-400 text-sm">
              No activity yet.
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {activity.map((a) => (
                <li key={a.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-slate-900 dark:text-white capitalize">
                      {formatAction(a.action)}
                      {a.entityType && (
                        <span className="text-slate-500 dark:text-slate-400 font-normal">
                          {" "}({a.entityType})
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {a.projectName && <span>{a.projectName}</span>}
                      {a.projectName && (a.userName || a.userEmail) && " • "}
                      {a.userName || a.userEmail}
                    </p>
                    {a.metadata && (
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 truncate max-w-md">
                        {(() => {
                          try {
                            const parsed = JSON.parse(a.metadata);
                            return typeof parsed === "object" && parsed.title
                              ? parsed.title
                              : a.metadata.slice(0, 80);
                          } catch {
                            return a.metadata.slice(0, 80);
                          }
                        })()}
                      </p>
                    )}
                  </div>
                  <time
                    dateTime={a.createdAt.toISOString()}
                    className="text-sm text-slate-500 dark:text-slate-400 shrink-0"
                  >
                    {new Date(a.createdAt).toLocaleDateString(undefined, {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
