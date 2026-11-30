import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextResponse } from "next/server";

export const ADMIN_SESSION_COOKIE = "kt_admin_session";
const DAY = 24 * 60 * 60;

function sign(expiry: string) {
  const key = process.env.ADMIN_SESSION_SECRET;
  if (!key) {
    throw new Error("ADMIN_SESSION_SECRET must be configured before administrator sign-in.");
  }
  return createHmac("sha256", key).update(expiry).digest("base64url");
}

export function validAdminSession(token?: string) {
  if (!process.env.ADMIN_SESSION_SECRET) return false;
  const [expiry, signature, extra] = token?.split(".") ?? [];
  if (!expiry || !signature || extra !== undefined || !/^\d+$/.test(expiry)) return false;
  if (Number(expiry) <= Math.floor(Date.now() / 1000)) return false;

  const expected = Buffer.from(sign(expiry));
  const actual = Buffer.from(signature);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function setAdminSession(response: NextResponse, maxAge?: number) {
  const expiry = String(Math.floor(Date.now() / 1000) + (maxAge ?? DAY));
  response.cookies.set(ADMIN_SESSION_COOKIE, `${expiry}.${sign(expiry)}`, {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge,
  });
}

export function clearAdminSession(response: NextResponse) {
  response.cookies.set(ADMIN_SESSION_COOKIE, "", { path: "/", maxAge: 0 });
}

