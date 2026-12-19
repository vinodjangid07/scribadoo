"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FeesView } from "@/components/fees/fees-view";
import { WorkspaceTableSkeleton } from "@/components/shared/workspace-skeletons";
import { useDashboard } from "@/context/dashboard-context";

function getCurrentMonthString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

function FeesPageContent() {
  const searchParams = useSearchParams();
  const { batches, isLoaded } = useDashboard();

  if (!isLoaded) {
    return (
      <WorkspaceTableSkeleton
        label="Loading fees"
        kpiCount={4}
        rowCount={7}
        withFilterBar
      />
    );
  }

  const selectedMonth = searchParams.get("month") || getCurrentMonthString();

  return <FeesView initialMonth={selectedMonth} batches={batches} />;
}

export default function FeesPage() {
  return (
    <Suspense
      fallback={
        <WorkspaceTableSkeleton
          label="Loading fees"
          kpiCount={4}
          rowCount={7}
          withFilterBar
        />
      }
    >
      <FeesPageContent />
    </Suspense>
  );
}
