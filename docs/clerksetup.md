## 2. Configure Clerk Authentication & Environment Variables

This project uses [Clerk](https://clerk.com/) for authentication and user management in Next.js.

### Step 1: Install Clerk

Run the following command in your project directory:

```bash
npm install @clerk/nextjs
```

### Step 2: Create the Environment File

Copy the example environment file:

```bash
cp .env.example .env.local
```

If `.env.example` does not exist, create `.env.local` in the root directory of your project.

### Step 3: Configure Environment Variables

Add the following configuration to `.env.local`:

```env
# Clerk API credentials
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Authentication routes
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Redirect destinations
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/overview
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/overview
```

Replace the placeholder keys with your actual credentials from the [Clerk Dashboard](https://dashboard.clerk.com/).

### Step 4: Get Clerk API Keys

1. Sign in to the Clerk Dashboard.
2. Create or select your application.
3. Open the **API Keys** section.
4. Copy the Publishable Key and Secret Key into `.env.local`.

### Step 5: Configure Clerk in Next.js

For the **Next.js App Router**, wrap your application with `ClerkProvider`.

In `app/layout.tsx`:

```tsx
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
```

### Step 6: Create Sign-In and Sign-Up Pages

Create `app/sign-in/[[...sign-in]]/page.tsx`:

```tsx
import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return <SignIn />;
}
```

Create `app/sign-up/[[...sign-up]]/page.tsx`:

```tsx
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return <SignUp />;
}
```

### Step 7: Configure Route Protection (Optional)

For current Clerk SDK versions, create `proxy.ts` in the project root (or `src/proxy.ts` if your application uses `src/`):

```tsx
import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
```

This initializes Clerk middleware. To require authentication for specific routes, add the appropriate authorization logic using Clerk's current middleware APIs.

### Step 8: Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Security Notes

- Never commit `.env.local` or expose your Clerk Secret Key.
- Ensure `.env.local` is listed in `.gitignore`.
- Use test credentials during development and production credentials for deployment.
- Environment variable names and redirect behavior can vary by Clerk SDK version. Check the [official Clerk Next.js documentation](https://clerk.com/docs/nextjs) for your installed version.
