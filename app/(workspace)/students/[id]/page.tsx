"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { StudentProfileView } from "@/components/students/student-profile-view";
import { StudentProfileSkeleton } from "@/components/shared/workspace-skeletons";
import { useDashboard } from "@/context/dashboard-context";
import { useStudentProfileQuery } from "@/lib/queries";

function StudentDetailContent() {
  const params = useParams<{ id: string }>();
  const studentId = params?.id || "";
  const { batches, isLoaded } = useDashboard();
  const { data, isLoading, error } = useStudentProfileQuery(studentId);

  if ((isLoading && !data) || !isLoaded) {
    return <StudentProfileSkeleton />;
  }

  if (error || !data) {
    return (
      <div className="p-10 text-center flex flex-col items-center gap-3">
        <p className="text-sm font-medium text-[#18181B] dark:text-[#EDEDED]">
          {error?.message || "Student not found."}
        </p>
        <Link
          href="/students"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52525B] dark:text-[#A3A3A3] hover:text-[#18181B] dark:hover:text-[#EDEDED]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to students</span>
        </Link>
      </div>
    );
  }

  return (
    <StudentProfileView
      student={data.student}
      batches={batches}
      initialAttendanceSummary={data.attendanceSummary}
      initialFeeHistory={data.feeHistory}
    />
  );
}

export default function StudentDetailPage() {
  return (
    <Suspense fallback={<StudentProfileSkeleton />}>
      <StudentDetailContent />
    </Suspense>
  );
}
