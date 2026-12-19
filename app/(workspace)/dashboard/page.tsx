"use client";

import { DashboardView } from "@/components/dashboard/dashboard-view";
import { DashboardOverviewSkeleton } from "@/components/shared/workspace-skeletons";
import { useDashboardQuery } from "@/lib/queries";

export default function DashboardPage() {
  const { data, isLoading, error, refetch } = useDashboardQuery();

  if (isLoading && !data) {
    return <DashboardOverviewSkeleton />;
  }

  if (error && !data) {
    return (
      <div className="p-8 text-center flex flex-col items-center gap-3">
        <p className="text-sm text-[#52525B] dark:text-[#A3A3A3]">
          Failed to load dashboard: {error.message}
        </p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="h-9 px-4 rounded-xl bg-[#18181B] dark:bg-[#EDEDED] text-[#FBFBF9] dark:text-[#121212] text-xs font-semibold cursor-pointer"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!data) {
    return <DashboardOverviewSkeleton />;
  }

  return <DashboardView initialData={data} />;
}
