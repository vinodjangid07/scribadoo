import { WorkspaceTableSkeleton } from "@/components/shared/workspace-skeletons";

export default function FeesLoading() {
  return (
    <WorkspaceTableSkeleton
      label="Loading fees"
      kpiCount={4}
      rowCount={7}
      withFilterBar
    />
  );
}
