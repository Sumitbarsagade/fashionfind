import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Runs on the edge — gates /dashboard, /admin and wishlist management
export default NextAuth(authConfig).auth;

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/wishlist/manage/:path*"],
};
