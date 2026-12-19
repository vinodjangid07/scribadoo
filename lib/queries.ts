"use client";

import { useQuery } from "@tanstack/react-query";
import type {
  BatchAttendanceEntry,
  ExecutiveDashboardData,
  StudentAttendanceSummary,
  StudentFeeHistory,
  StudentItem,
} from "@/types/dashboard";
import type { MonthlyFeeSummary, StudentFeeEntry } from "@/types/fees";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error || `Request failed (${res.status})`);
  }
  return (await res.json()) as T;
}

export const queryKeys = {
  dashboard: ["workspace", "dashboard"] as const,
  attendanceRoot: ["workspace", "attendance"] as const,
  attendance: (batchId: string, date: string) =>
    ["workspace", "attendance", batchId, date] as const,
  feesRoot: ["workspace", "fees"] as const,
  fees: (month: string) => ["workspace", "fees", month] as const,
  studentRoot: ["workspace", "student"] as const,
  studentDetail: (id: string) => ["workspace", "student", id] as const,
};

export function useDashboardQuery() {
  return useQuery({
    queryKey: queryKeys.dashboard,
    queryFn: () => fetchJson<ExecutiveDashboardData>("/api/dashboard"),
  });
}

export interface BatchAttendancePayload {
  entries: BatchAttendanceEntry[];
  isRecorded: boolean;
}

export function useBatchAttendanceQuery(batchId: string, date: string) {
  return useQuery({
    queryKey: queryKeys.attendance(batchId, date),
    queryFn: () =>
      fetchJson<BatchAttendancePayload>(
        `/api/attendance?batchId=${encodeURIComponent(batchId)}&date=${encodeURIComponent(date)}`
      ),
    enabled: Boolean(batchId && date),
  });
}

export interface MonthlyFeesPayload {
  month: string;
  entries: StudentFeeEntry[];
  summary: MonthlyFeeSummary;
}

export function useMonthlyFeesQuery(month: string) {
  return useQuery({
    queryKey: queryKeys.fees(month),
    queryFn: () =>
      fetchJson<MonthlyFeesPayload>(`/api/fees?month=${encodeURIComponent(month)}`),
    enabled: Boolean(month),
  });
}

export interface StudentProfilePayload {
  student: StudentItem;
  attendanceSummary: StudentAttendanceSummary | null;
  feeHistory: StudentFeeHistory | null;
}

export function useStudentProfileQuery(studentId: string) {
  return useQuery({
    queryKey: queryKeys.studentDetail(studentId),
    queryFn: () =>
      fetchJson<StudentProfilePayload>(
        `/api/students/${encodeURIComponent(studentId)}`
      ),
    enabled: Boolean(studentId),
  });
}
