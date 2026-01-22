import { NextResponse } from 'next/server';

import { supabaseServer } from '@/lib/supabase/server';

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');

  if (code) {
    const supabase = supabaseServer();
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
          return NextResponse.redirect(`${origin}/onboarding`);
        }

        // Redirect based on onboarding status
        const redirectPath = userRecord?.onboarding_completed
          ? '/dashboard'
          : '/onboarding';
        return NextResponse.redirect(`${origin}${redirectPath}`);
      }

      // Fallback to dashboard if we can't determine onboarding status
      return NextResponse.redirect(`${origin}/dashboard`);
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`);
}
