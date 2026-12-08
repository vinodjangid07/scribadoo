import { WorkspaceTableSkeleton } from "@/components/shared/workspace-skeletons";

export default function StudentsLoading() {
  return (
    <WorkspaceTableSkeleton
      label="Loading students"
      kpiCount={0}
      rowCount={7}
      withFilterBar
    />
  );
}
