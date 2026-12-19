"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { BatchItem, StudentItem } from "@/types/dashboard";
import { createClient } from "@/utils/supabase/client";
import { useUser } from "@/context/user-context";

interface DashboardContextType {
  batches: BatchItem[];
  students: StudentItem[];
  teacherProfile: { fullName?: string; email?: string } | null;
  isLoading: boolean;
  isLoaded: boolean;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  refreshData: () => Promise<void>;
  updateBatchLocal: (batch: BatchItem) => void;
  removeBatchLocal: (batchId: string) => void;
  updateStudentLocal: (student: StudentItem) => void;
  removeStudentLocal: (studentId: string) => void;
}

interface CoreWorkspaceData {
  batches: BatchItem[];
  students: StudentItem[];
}

interface RawBatchStudentEnrollment {
  batch_id: string;
  custom_fee: number | string | null;
  batches: {
    id: string;
    name: string;
    default_monthly_fee: number | string;
  } | null;
}

interface RawStudentRow {
  id: string;
  full_name: string;
  grade: string | null;
  parent_name: string | null;
  parent_phone: string;
  joined_date: string;
  notes: string | null;
  is_archived: boolean;
  batch_students?: RawBatchStudentEnrollment[] | null;
}

const DashboardContext = createContext<DashboardContextType | null>(null);

async function fetchCoreWorkspaceData(): Promise<CoreWorkspaceData> {
  const supabase = createClient();

  const [batchesRes, studentsRes] = await Promise.all([
    supabase
      .from("batches")
      .select("*, batch_students(count)")
      .order("created_at", { ascending: false }),
    supabase
      .from("students")
      .select(`
        id,
        full_name,
        grade,
        parent_name,
        parent_phone,
        joined_date,
        notes,
        is_archived,
        batch_students (
          batch_id,
          custom_fee,
          batches (
            id,
            name,
            default_monthly_fee
          )
        )
      `)
      .order("full_name", { ascending: true }),
  ]);

  const batches: BatchItem[] = (batchesRes.data || []).map((b) => ({
    id: b.id,
    name: b.name,
    subject: b.subject,
    days: b.days,
    start_time: b.start_time,
    end_time: b.end_time,
    default_monthly_fee: Number(b.default_monthly_fee),
    student_count: b.batch_students?.[0]?.count || 0,
  }));

  const rawStudents = (studentsRes.data || []) as unknown as RawStudentRow[];
  const students: StudentItem[] = rawStudents.map((s) => ({
    id: s.id,
    full_name: s.full_name,
    grade: s.grade,
    parent_name: s.parent_name,
    parent_phone: s.parent_phone,
    joined_date: s.joined_date,
    notes: s.notes,
    is_archived: s.is_archived,
    enrollments: (s.batch_students || []).map((bs) => ({
      batch_id: bs.batch_id,
      custom_fee: bs.custom_fee !== null ? Number(bs.custom_fee) : null,
      batch: bs.batches
        ? {
            id: bs.batches.id,
            name: bs.batches.name,
            default_monthly_fee: Number(bs.batches.default_monthly_fee),
          }
        : undefined,
    })),
  }));

  return { batches, students };
}

export function DashboardProvider({
  children,
  initialBatches = [],
  initialStudents = [],
  initialProfile = null,
}: {
  children: ReactNode;
  initialBatches?: BatchItem[];
  initialStudents?: StudentItem[];
  initialProfile?: { fullName?: string; email?: string } | null;
}) {
  const { user, profile } = useUser();
  const queryClient = useQueryClient();
  const userId = user?.id ?? null;

  const coreQueryKey = useMemo(
    () => ["workspace", "core", userId] as const,
    [userId]
  );

  const { data: coreData, isFetching } = useQuery({
    queryKey: coreQueryKey,
    queryFn: fetchCoreWorkspaceData,
    enabled: Boolean(userId),
  });

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const refreshData = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: ["workspace"] });
  }, [queryClient]);

  const updateBatchLocal = useCallback(
    (batch: BatchItem) => {
      queryClient.setQueryData<CoreWorkspaceData>(coreQueryKey, (prev) => {
        if (!prev) return prev;
        const idx = prev.batches.findIndex((b) => b.id === batch.id);
        const nextBatches =
          idx >= 0
            ? prev.batches.map((b, i) => (i === idx ? { ...b, ...batch } : b))
            : [batch, ...prev.batches];
        return { ...prev, batches: nextBatches };
      });
      void queryClient.invalidateQueries({ queryKey: ["workspace"] });
    },
    [queryClient, coreQueryKey]
  );

  const removeBatchLocal = useCallback(
    (batchId: string) => {
      queryClient.setQueryData<CoreWorkspaceData>(coreQueryKey, (prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          batches: prev.batches.filter((b) => b.id !== batchId),
        };
      });
      void queryClient.invalidateQueries({ queryKey: ["workspace"] });
    },
    [queryClient, coreQueryKey]
  );

  const updateStudentLocal = useCallback(
    (student: StudentItem) => {
      queryClient.setQueryData<CoreWorkspaceData>(coreQueryKey, (prev) => {
        if (!prev) return prev;
        const idx = prev.students.findIndex((s) => s.id === student.id);
        const nextStudents =
          idx >= 0
            ? prev.students.map((s, i) => (i === idx ? { ...s, ...student } : s))
            : [...prev.students, student].sort((a, b) =>
                a.full_name.localeCompare(b.full_name)
              );
        return { ...prev, students: nextStudents };
      });
    },
    [queryClient, coreQueryKey]
  );

  const removeStudentLocal = useCallback(
    (studentId: string) => {
      queryClient.setQueryData<CoreWorkspaceData>(coreQueryKey, (prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          students: prev.students.filter((s) => s.id !== studentId),
        };
      });
    },
    [queryClient, coreQueryKey]
  );

  const hasInitialData = initialBatches.length > 0 || initialStudents.length > 0;
  const batches = coreData?.batches ?? initialBatches;
  const students = coreData?.students ?? initialStudents;
  const isLoaded = hasInitialData || Boolean(userId && coreData);
  const isLoading = Boolean(userId) && isFetching && !isLoaded;

  return (
    <DashboardContext.Provider
      value={{
        batches,
        students,
        teacherProfile: profile
          ? { fullName: profile.fullName, email: profile.email }
          : initialProfile,
        isLoading,
        isLoaded,
        sidebarCollapsed,
        toggleSidebar,
        refreshData,
        updateBatchLocal,
        removeBatchLocal,
        updateStudentLocal,
        removeStudentLocal,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
}
