"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AttendanceView } from "@/components/attendance/attendance-view";
import { WorkspaceTableSkeleton } from "@/components/shared/workspace-skeletons";
import { useDashboard } from "@/context/dashboard-context";

function getTodayString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function AttendancePageContent() {
  const searchParams = useSearchParams();
  const { batches, isLoaded } = useDashboard();

  if (!isLoaded) {
    return (
      <WorkspaceTableSkeleton
        label="Loading attendance"
        kpiCount={3}
        rowCount={7}
        withFilterBar
      />
    );
  }

  const batchId = searchParams.get("batchId") || batches[0]?.id || "";
  const date = searchParams.get("date") || getTodayString();

  return (
    <AttendanceView
      initialBatches={batches}
      initialBatchId={batchId}
      initialDate={date}
    />
  );
}

export default function AttendancePage() {
  return (
    <Suspense
      fallback={
        <WorkspaceTableSkeleton
          label="Loading attendance"
          kpiCount={3}
          rowCount={7}
          withFilterBar
        />
      }
    >
      <AttendancePageContent />
    </Suspense>
  );
}
