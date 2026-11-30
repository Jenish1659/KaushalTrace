import Panel from "./shares-panel";
import { requireAdminPage } from "@/lib/services/admin-access";
import { AdminService } from "@/lib/services/admin.service";

export default async function AdminSharesPage() {
  await requireAdminPage();

  return <Panel initialItems={AdminService.shareLinks} />;
}
