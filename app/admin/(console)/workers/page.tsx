import Panel from "./workers-panel";
import { requireAdminPage } from "@/lib/services/admin-access";
import { getAdminWorkers } from "@/lib/services/admin-workers";

export default async function AdminWorkersPage() {
  await requireAdminPage();

  return <Panel initialItems={await getAdminWorkers()} />;
}
