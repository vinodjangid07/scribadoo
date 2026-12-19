import { NextRequest, NextResponse } from "next/server";
import { getMonthlyFees } from "@/app/actions/fees";

function getCurrentMonthString() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const month = searchParams.get("month") || getCurrentMonthString();

  const res = await getMonthlyFees(month);

  if (res.error) {
    const status = res.error === "Authentication required." ? 401 : 400;
    return NextResponse.json({ error: res.error }, { status });
  }

  return NextResponse.json({
    month,
    entries: res.entries,
    summary: res.summary,
  });
}
