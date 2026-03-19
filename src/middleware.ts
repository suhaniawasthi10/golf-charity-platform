/**
 * MIDDLEWARE
 *
 * In Express, you had middleware like: app.use(authMiddleware)
 * This is the same concept! It runs BEFORE every request.
 *
 * What it does:
 * 1. Refreshes the user's auth session (keeps them logged in)
 * 2. Redirects unauthenticated users away from protected pages
 * 3. Redirects logged-in users away from login/signup pages
 */

import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Refresh the session — this keeps the user logged in
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname

  // If not logged in and trying to access protected routes → redirect to login
  const protectedRoutes = ['/dashboard', '/scores', '/draws', '/settings', '/admin']
  const isProtected = protectedRoutes.some((route) => path.startsWith(route))

  if (!user && isProtected) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  // If logged in and trying to access auth pages → redirect to dashboard
  const authRoutes = ['/login', '/signup']
  const isAuthRoute = authRoutes.some((route) => path.startsWith(route))

  if (user && isAuthRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}

// Tell Next.js which routes this middleware should run on
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
