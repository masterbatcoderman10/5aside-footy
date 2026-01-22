import { NextResponse, type NextRequest } from 'next/server';

import { createSupabaseRouteClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  try {
    const { supabase, applyCookies } = createSupabaseRouteClient(request);
    const { searchParams, origin } = new URL(request.url);
    const next = searchParams.get('next') ?? '/';

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${origin}/api/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });

    if (error) {
      console.error('OAuth initiation error:', error);
      return NextResponse.json(
        { error: 'Failed to initiate OAuth flow' },
        { status: 500 }
      );
    }

    if (!data.url) {
      return NextResponse.json(
        { error: 'No OAuth URL returned' },
        { status: 500 }
      );
    }

    const response = NextResponse.redirect(data.url);
    return applyCookies(response);
  } catch (error) {
    console.error('Unexpected error in OAuth route:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
