import "server-only";
import { AdminService } from "./admin.service";
import { WorkRecordService } from "./work-record.service";

export async function getAdminWorkers() {
  const records = await WorkRecordService.getAll();
  const counts = new Map<string, number>();
  for (const record of records) {
    counts.set(record.worker_profile_id, (counts.get(record.worker_profile_id) ?? 0) + 1);
  }
  return AdminService.workers.map((worker) => ({
    ...worker,
    recordsCount: counts.get(worker.workerId) ?? counts.get(worker.id) ?? 0,
  }));
}
