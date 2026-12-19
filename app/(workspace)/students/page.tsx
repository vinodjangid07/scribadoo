"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { StudentsView } from "@/components/students/students-view";
import { WorkspaceTableSkeleton } from "@/components/shared/workspace-skeletons";
import { useDashboard } from "@/context/dashboard-context";

function StudentsPageContent() {
  const searchParams = useSearchParams();
  const { students, batches, isLoaded } = useDashboard();

  if (!isLoaded) {
    return (
      <WorkspaceTableSkeleton
        label="Loading students"
        kpiCount={0}
        rowCount={7}
        withFilterBar
      />
    );
  }

  const initialBatchId = searchParams.get("batchId") || undefined;

  return (
    <StudentsView
      initialStudents={students}
      initialBatches={batches}
      initialBatchId={initialBatchId}
    />
  );
}

export default function StudentsPage() {
  return (
    <Suspense
      fallback={
        <WorkspaceTableSkeleton
          label="Loading students"
          kpiCount={0}
          rowCount={7}
          withFilterBar
        />
      }
    >
      <StudentsPageContent />
    </Suspense>
  );
}
