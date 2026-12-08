import { WorkspaceTableSkeleton } from "@/components/shared/workspace-skeletons";

export default function AttendanceLoading() {
  return (
    <WorkspaceTableSkeleton
      label="Loading attendance"
      kpiCount={3}
      rowCount={7}
      withFilterBar
    />
  );
}
