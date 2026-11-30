import { Suspense } from "react";
import { redirect } from "next/navigation";
import { WorkerDashboard } from "@/components/worker/worker-dashboard";
import { getWorkerStats } from "@/lib/services/worker-dashboard";
import { getWorkerSession } from "@/lib/services/worker-session";

async function DashboardContent() {
  const worker = await getWorkerSession();
  if (!worker) redirect("/login");

  const stats = await getWorkerStats(worker.artisanId, { dashboard: true });
  return <WorkerDashboard initialStats={stats} />;
}

export default function WorkerDashboardPage() {
  return (
    <Suspense fallback={
      <div role="status" className="mx-auto max-w-[1520px] rounded-3xl border border-[#E8DEC8] bg-white p-6 text-[#103B24]">
        Loading dashboard…
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
