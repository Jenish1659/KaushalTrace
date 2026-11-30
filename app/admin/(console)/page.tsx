import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { requireAdminPage } from "@/lib/services/admin-access";
import { getAdminDashboard } from "@/lib/services/admin-dashboard";

export default async function AdminDashboardPage() {
  await requireAdminPage();

  return <AdminDashboard data={getAdminDashboard()} />;
}
