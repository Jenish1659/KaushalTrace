"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useAdminLogout() {
  const router = useRouter();

  return async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      toast.success("Exited Admin Console.");
      router.push("/");
      router.refresh();
    } catch {
      router.push("/");
    }
  };
}
