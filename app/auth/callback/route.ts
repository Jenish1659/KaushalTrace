import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const next = requestUrl.searchParams.get("next") || "/dashboard";

  // In production with active Supabase session exchange:
  // if (code) { const supabase = await createClient(); await supabase.auth.exchangeCodeForSession(code); }

  return NextResponse.redirect(new URL(next, requestUrl.origin));
}
