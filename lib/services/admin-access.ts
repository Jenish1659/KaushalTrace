import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, validAdminSession } from "./admin-session";

const hasAdminAccess = cache(async () => {
  return validAdminSession((await cookies()).get(ADMIN_SESSION_COOKIE)?.value);
});

export async function requireAdminPage() {
  if (!(await hasAdminAccess())) redirect("/admin/login");
}

export async function requireAdminApi() {
  if (await hasAdminAccess()) return null;

  return NextResponse.json(
    { success: false, error: "Administrator sign-in required." },
    { status: 401, headers: { "Cache-Control": "private, no-store" } },
  );
}

export function privateAdminJson(body: unknown) {
  return NextResponse.json(body, { headers: { "Cache-Control": "private, no-store" } });
}
