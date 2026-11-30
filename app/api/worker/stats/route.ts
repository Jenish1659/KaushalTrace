import { NextResponse } from "next/server";
import { getWorkerStats } from "@/lib/services/worker-dashboard";
import { getWorkerSession } from "@/lib/services/worker-session";

export async function GET(request: Request) {
  const worker = await getWorkerSession();
  if (!worker) {
    return NextResponse.json({ success: false, error: "Sign in to view dashboard data." }, { status: 401 });
  }

  const dashboard = new URL(request.url).searchParams.get("view") === "dashboard";
  const data = await getWorkerStats(worker.artisanId, { dashboard });
  return NextResponse.json({ success: true, data }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
