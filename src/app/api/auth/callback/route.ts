import { NextResponse, type NextRequest } from 'next/server';

import { createSupabaseRouteClient } from '@/lib/supabase/server';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');

  if (code) {
    const { supabase, applyCookies } = createSupabaseRouteClient(request);
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Get the authenticated user
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        // Check if user record exists in users table
        const { data: userRecord, error: userError } = await supabase
          .from('users')
          .select('onboarding_completed')
          .eq('id', user.id)
          .single();

        // If no user record exists, create one
        if (userError && userError.code === 'PGRST116') {
          await supabase.from('users').insert({
            id: user.id,
            role: 'player',
            onboarding_completed: false,
          });
          const response = NextResponse.redirect(`${origin}/onboarding`);
          return applyCookies(response);
        }

        // Redirect based on onboarding status
        const redirectPath = userRecord?.onboarding_completed
          ? '/dashboard'
          : '/onboarding';
        const response = NextResponse.redirect(`${origin}${redirectPath}`);
        return applyCookies(response);
      }

      // Fallback to dashboard if we can't determine onboarding status
      const response = NextResponse.redirect(`${origin}/dashboard`);
      return applyCookies(response);
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`);
}
