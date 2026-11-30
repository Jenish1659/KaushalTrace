import Panel from "./records-panel";
import { requireAdminPage } from "@/lib/services/admin-access";
import { AdminService } from "@/lib/services/admin.service";

export default async function AdminRecordsReviewPage() {
  await requireAdminPage();

  return <Panel initialItems={AdminService.records} />;
}
