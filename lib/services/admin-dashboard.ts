import "server-only";
import { AdminService } from "./admin.service";
import type { AdminRecord } from "./admin.service";

export function getAdminDashboard() {
  let pendingRecordReviewsCount = 0;
  let approvedRecordsCount = 0;
  let flaggedRecordsCount = 0;
  let draftRecordsCount = 0;
  const recentRecords: Pick<AdminRecord, "id" | "status" | "workerAvatar" | "workerName" | "skillCategory" | "submittedOn">[] = [];

  for (const record of AdminService.records) {
    switch (record.status) {
      case "Under Review": pendingRecordReviewsCount++; break;
      case "Approved": approvedRecordsCount++; break;
      case "Flagged": flaggedRecordsCount++; break;
      case "Draft":
      case "Rejected": draftRecordsCount++; break;
    }
    if (recentRecords.length < 5 && (record.status === "Flagged" || record.status === "Under Review")) {
      const { id, status, workerAvatar, workerName, skillCategory, submittedOn } = record;
      recentRecords.push({ id, status, workerAvatar, workerName, skillCategory, submittedOn });
    }
  }

  return {
    totalWorkersCount: AdminService.workers.length,
    activePublicProfilesCount: AdminService.workers.filter((worker) => worker.profileStatus === "Public").length,
    pendingVerificationsCount: AdminService.verificationRequests.filter((request) => request.status === "Pending Review").length,
    totalRecordsCount: AdminService.records.length,
    pendingRecordReviewsCount,
    approvedRecordsCount,
    flaggedRecordsCount,
    draftRecordsCount,
    recentRecords,
  };
}

export type AdminDashboardData = ReturnType<typeof getAdminDashboard>;
