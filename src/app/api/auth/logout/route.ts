import { NextResponse, type NextRequest } from 'next/server';

import { createSupabaseRouteClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const { supabase, applyCookies } = createSupabaseRouteClient(request);

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Logout error:', error.message);
      return NextResponse.json(
        { error: 'Failed to logout', details: error.message },
        { status: 500 },
      );
    }

    const response = NextResponse.json(
      { success: true, message: 'Successfully logged out' },
      { status: 200 },
    );
    return applyCookies(response);
  } catch (err) {
    console.error('Unexpected logout error:', err);
    return NextResponse.json(
      { error: 'An unexpected error occurred during logout' },
      { status: 500 },
    );
  }
}
