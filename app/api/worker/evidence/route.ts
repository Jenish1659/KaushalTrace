import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { AdminService } from "@/lib/services/admin.service";
import { getWorkerSession } from "@/lib/services/worker-session";

export async function POST(request: Request) {
  const worker = await getWorkerSession();
  if (!worker) {
    return NextResponse.json({ success: false, error: "Sign in to upload evidence." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (typeof body?.title !== "string" || !body.title.trim() || typeof body.imageSrc !== "string" ||
      !body.imageSrc.startsWith("blob:") || typeof body.fileTypeLabel !== "string") {
    return NextResponse.json({ success: false, error: "Invalid evidence details." }, { status: 400 });
  }

  const item = AdminService.addEvidence({
    id: `EV-${randomUUID()}`,
    title: body.title,
    recordId: "Direct Upload",
    type: body.type === "image" ? "image" : "pdf",
    fileTypeLabel: body.fileTypeLabel,
    imageSrc: body.imageSrc,
    submittedDate: "Just now",
    status: "Under Review",
    uploadedBy: worker.fullName,
    workerId: worker.artisanId,
    description: "Direct proof file uploaded from Artisan Evidence Vault.",
    source: "Worker Vault Upload",
    visibility: "Verified Users",
  });
  return NextResponse.json({ success: true, data: item });
}
