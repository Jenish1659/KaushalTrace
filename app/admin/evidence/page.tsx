"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminEvidencePage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/admin/records");
  }, [router]);

  return null;
}
