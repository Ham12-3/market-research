import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { User, Users, Envelope } from "@phosphor-icons/react/ssr";

export default async function SettingsPage() {
  const session = await getSession();
  if (!session?.user?.id) return null;

  const memberships = await prisma.workspaceMember.findMany({
    where: { userId: session.user.id },
    include: {
      workspace: { select: { id: true, name: true, slug: true } },
    },
  });

  // First workspace's members for "Team" (single-workspace view)
  const workspaceId = memberships[0]?.workspace?.id;
  const team = workspaceId
    ? await prisma.workspaceMember.findMany({
        where: { workspaceId },
        include: {
          user: { select: { id: true, name: true, email: true } },
        },
        orderBy: { userId: "asc" },
      })
    : [];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        Settings
      </h1>

      <Card>
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <User className="text-xl" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Profile
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Your account details (read-only)
            </p>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Envelope className="text-slate-400 text-lg shrink-0" />
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Email
              </p>
              <p className="text-slate-900 dark:text-white font-medium">
                {session.user.email}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <User className="text-slate-400 text-lg shrink-0" />
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Name
              </p>
              <p className="text-slate-900 dark:text-white font-medium">
                {session.user.name || "—"}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 pt-2">
            To change email or name, use your authentication provider or contact support.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Users className="text-xl" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Team
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {memberships[0]?.workspace?.name ?? "Default Workspace"} members
            </p>
          </div>
        </CardHeader>
        <CardContent>
          {team.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No team members in this workspace.
            </p>
          ) : (
            <ul className="space-y-3">
              {team.map((m) => (
                <li
                  key={m.user.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50"
                >
                  <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold text-sm shrink-0">
                    {(m.user.name ?? m.user.email).slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900 dark:text-white truncate">
                      {m.user.name || "—"}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                      {m.user.email}
                    </p>
                  </div>
                  <span className="ml-auto text-xs font-medium text-slate-500 dark:text-slate-400 capitalize shrink-0">
                    {m.role}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
