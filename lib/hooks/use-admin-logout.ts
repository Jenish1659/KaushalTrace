"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useAdminLogout() {
  const router = useRouter();

  return async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      toast.success("Signed out of Admin Console.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      router.push("/admin/login");
    }
  };
}
