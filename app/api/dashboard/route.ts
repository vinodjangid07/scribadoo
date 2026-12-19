import { NextResponse } from "next/server";
import { getExecutiveDashboardData } from "@/app/actions/dashboard";

export async function GET() {
  const res = await getExecutiveDashboardData();

  if (res.error || !res.data) {
    const status = res.error === "Authentication required." ? 401 : 400;
    return NextResponse.json(
      { error: res.error || "Failed to load dashboard data." },
      { status }
    );
  }

  return NextResponse.json(res.data);
}
