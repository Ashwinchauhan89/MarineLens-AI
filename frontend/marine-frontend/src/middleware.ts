import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// Explicitly match ONLY the home page ('/'), sign-in, and sign-up routes as public.
// All other application routes (including /overview, /monitor, /detection, /forecast,
// /historical, /indicators, /reports, /data-sources, /settings, and API routes) are protected.
const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
