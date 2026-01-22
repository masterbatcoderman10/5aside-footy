import { NextResponse } from 'next/server';

import { supabaseServer } from '@/lib/supabase/server';

export async function POST() {
  try {
    const supabase = supabaseServer();

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Logout error:', error.message);
      return NextResponse.json(
        { error: 'Failed to logout', details: error.message },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { success: true, message: 'Successfully logged out' },
      { status: 200 },
    );
  } catch (err) {
    console.error('Unexpected logout error:', err);
    return NextResponse.json(
      { error: 'An unexpected error occurred during logout' },
      { status: 500 },
    );
  }
}
