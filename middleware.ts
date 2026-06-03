import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher(["/checkout(.*)", "/orders(.*)", "/account(.*)"]);
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);
const hasClerkKeys = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY);

const authMiddleware = clerkMiddleware(async (auth, request) => {
  if (isProtectedRoute(request)) await auth.protect();

  if (isAdminRoute(request)) {
    const session = await auth.protect();
    const claims = session.sessionClaims as { publicMetadata?: { role?: string }; metadata?: { role?: string } } | null;
    if (claims?.metadata?.role !== "admin" && claims?.publicMetadata?.role !== "admin") {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }
});

function localMiddleware(_: NextRequest) {
  return NextResponse.next();
}

export default hasClerkKeys ? authMiddleware : localMiddleware;

export const config = {
  matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};
