import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { getExecutiveDashboardData } from "@/app/actions/dashboard";

export const instant = false;

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const res = await getExecutiveDashboardData();

  if (res.error || !res.data) {
    return (
      <div className="p-8 text-center text-sm text-[#52525B] dark:text-[#A3A3A3]">
        Failed to load dashboard: {res.error || "Unknown error."}
      </div>
    );
  }

  return <DashboardView initialData={res.data} />;
}
