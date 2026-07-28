import type { NextAuthConfig } from "next-auth";

// Edge-safe config (no Prisma / bcrypt here) — consumed by middleware.ts
export const authConfig = {
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: { strategy: "jwt" },
  callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const protectedPaths = ["/dashboard", "/admin", "/wishlist/manage"];
      const isProtected = protectedPaths.some((p) => request.nextUrl.pathname.startsWith(p));
      if (isProtected && !isLoggedIn) {
        return Response.redirect(new URL("/login", request.nextUrl));
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) token.role = (user as { role?: string }).role ?? "USER";
      return token;
    },
    async session({ session, token }) {
      if (session.user) (session.user as { role?: string }).role = token.role as string;
      return session;
    },
  },
  providers: [], // populated in auth.ts (full Node runtime)
} satisfies NextAuthConfig;
