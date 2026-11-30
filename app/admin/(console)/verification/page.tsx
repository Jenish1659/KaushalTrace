import Panel from "./verification-panel";
import { requireAdminPage } from "@/lib/services/admin-access";
import { AdminService } from "@/lib/services/admin.service";

export default async function AdminVerificationCenterPage() {
  await requireAdminPage();

  return <Panel initialItems={AdminService.verificationRequests} />;
}
