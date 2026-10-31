
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
  const pathname = req.nextUrl.pathname;

  // Public media must never require Clerk authentication.
  if (
    pathname.startsWith('/videos/') ||
    pathname.startsWith('/images/')
  ) {
    return;
  }

  // Preserve the existing application authentication policy.
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    // Exclude Next.js internals and public media directories.
    // Also exclude common static asset extensions, including video.
    '/((?!_next|videos/|images/|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|mp4|webm|mov|m4v|ogv)).*)',

    // Preserve middleware execution for API routes.
    '/(api|trpc)(.*)',
  ],
};
