import { createClient } from "@/lib/supabase/server";
import { safeRedirect } from "@/lib/safe-redirect";
import { NextRequest, NextResponse } from "next/server";

/**
 * Landing point for Supabase auth redirects:
 * - Google OAuth ("Continue with Google" on /login and /signup)
 * - Email confirmation links from sign-up
 * Both arrive with a PKCE `code` that is exchanged for a session cookie,
 * then the user is sent to the dashboard (or a safe same-site `next` path).
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeRedirect(searchParams.get("next"));

  // The provider (or Supabase) can send the user back with an error instead
  // of a code, e.g. when Google sign-in is cancelled or not configured.
  if (searchParams.get("error")) {
    return NextResponse.redirect(`${origin}/login?error=oauth_failed`);
  }

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=confirmation_failed`);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(`${origin}/login?error=confirmation_failed`);
  }

  return NextResponse.redirect(`${origin}${next}`);
}
