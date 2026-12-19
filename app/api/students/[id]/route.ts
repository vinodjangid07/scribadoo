import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { getStudentAttendanceHistory } from "@/app/actions/attendance";
import { getStudentFeeHistory } from "@/app/actions/fees";
import type { StudentItem } from "@/types/dashboard";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    );
  }

  const [studentRes, attendanceRes, feeHistoryRes] = await Promise.all([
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
      .eq("id", id)
      .eq("teacher_id", user.id)
      .single(),
    getStudentAttendanceHistory(id),
    getStudentFeeHistory(id),
  ]);

  if (studentRes.error || !studentRes.data) {
    return NextResponse.json({ error: "Student not found." }, { status: 404 });
  }

  const s = studentRes.data;
  const student: StudentItem = {
    id: s.id,
    full_name: s.full_name,
    grade: s.grade,
    parent_name: s.parent_name,
    parent_phone: s.parent_phone,
    joined_date: s.joined_date,
    notes: s.notes,
    is_archived: s.is_archived,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    enrollments: (s.batch_students || []).map((bs: any) => ({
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
  };

  return NextResponse.json({
    student,
    attendanceSummary: attendanceRes?.summary || null,
    feeHistory: feeHistoryRes || null,
  });
}
