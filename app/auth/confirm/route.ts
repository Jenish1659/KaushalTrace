import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const token_hash = requestUrl.searchParams.get("token_hash");
  const type = requestUrl.searchParams.get("type");
  const next = requestUrl.searchParams.get("next") || "/dashboard";

  // In production with Supabase OTP verification:
  // if (token_hash && type) { const supabase = await createClient(); await supabase.auth.verifyOtp({ type, token_hash }); }

  return NextResponse.redirect(new URL(next, requestUrl.origin));
}
