import "server-only";
import { NextResponse } from "next/server";

export async function requireAdminPage() {
  // Admin panel opens directly without requiring login
}

export async function requireAdminApi() {
  return null;
}

export function privateAdminJson(body: unknown) {
  return NextResponse.json(body, { headers: { "Cache-Control": "private, no-store" } });
}
