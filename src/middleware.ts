import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session and validate user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Define protected routes
  const protectedRoutes = [
    '/dashboard',
    '/profile',
    '/matches',
    '/admin',
    '/onboarding',
  ];

  // Check if current path starts with any protected route
  const isProtectedRoute = protectedRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  // Redirect unauthenticated users trying to access protected routes
  if (isProtectedRoute && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/auth/sign-in';
    return NextResponse.redirect(redirectUrl);
  }

  // For authenticated users, check onboarding status
  if (user) {
    const { data: userRecord } = await supabase
      .from('users')
      .select('onboarding_completed, player_id')
      .eq('id', user.id)
      .single();

    const isOnboarded =
      (userRecord?.onboarding_completed ?? false) &&
      Boolean(userRecord?.player_id);
    const isOnboardingRoute = request.nextUrl.pathname.startsWith('/onboarding');

    // Redirect to onboarding if not completed and trying to access other protected routes
    if (!isOnboarded && isProtectedRoute && !isOnboardingRoute) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = '/onboarding';
      return NextResponse.redirect(redirectUrl);
    }

    // Redirect to dashboard if onboarding is complete and trying to access onboarding page
    if (isOnboarded && isOnboardingRoute) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = '/dashboard';
      return NextResponse.redirect(redirectUrl);
    }

    // Redirect authenticated users from landing/login to appropriate destination
    if (request.nextUrl.pathname === '/' || request.nextUrl.pathname === '/auth/sign-in') {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = isOnboarded ? '/dashboard' : '/onboarding';
      return NextResponse.redirect(redirectUrl);
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - /api/auth/* (auth API routes)
     * - Other static assets
     */
    '/((?!_next/static|_next/image|favicon.ico|api/auth|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
