import { NextRequest, NextResponse } from "next/server";
import { getBatchAttendance } from "@/app/actions/attendance";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const batchId = searchParams.get("batchId") || "";
  const date = searchParams.get("date") || "";

  if (!batchId || !date) {
    return NextResponse.json(
      { error: "Batch and date are required.", entries: [], isRecorded: false },
      { status: 400 }
    );
  }

  const res = await getBatchAttendance(batchId, date);

  if (res.error) {
    const status = res.error === "Authentication required." ? 401 : 400;
    return NextResponse.json(
      { error: res.error, entries: [], isRecorded: false },
      { status }
    );
  }

  return NextResponse.json({
    entries: res.entries,
    isRecorded: res.isRecorded,
  });
}
