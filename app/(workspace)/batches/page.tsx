"use client";

import { BatchesView } from "@/components/batches/batches-view";
import { BatchesGridSkeleton } from "@/components/shared/workspace-skeletons";
import { useDashboard } from "@/context/dashboard-context";

export default function BatchesPage() {
  const { batches, isLoaded } = useDashboard();

  if (!isLoaded) {
    return <BatchesGridSkeleton />;
  }

  return <BatchesView initialBatches={batches} />;
}
