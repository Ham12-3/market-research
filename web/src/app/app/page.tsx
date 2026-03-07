import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getDashboardData } from "@/lib/dashboard-data";
import { DashboardView } from "@/components/dashboard/DashboardView";

export default async function AppDashboardPage() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/signin?callbackUrl=/app");
  }

  const data = await getDashboardData(session.user.id);

  return <DashboardView data={data} />;
}
