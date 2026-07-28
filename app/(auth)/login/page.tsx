"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Chrome, Mail, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [mode, setMode] = useState<"password" | "otp">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function requestOtp() {
    setLoading(true);
    setError(null);
    await fetch("/api/otp/request", { method: "POST", body: JSON.stringify({ email, purpose: "LOGIN" }) });
    setOtpSent(true);
    setLoading(false);
  }

  async function handlePasswordLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn("credentials", { email, password, redirect: false });
    setLoading(false);
    if (res?.error) setError("Incorrect email or password");
    else window.location.href = "/dashboard";
  }

  async function handleOtpLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn("otp", { email, code: otp, redirect: false });
    setLoading(false);
    if (res?.error) setError("That code is invalid or has expired");
    else window.location.href = "/dashboard";
  }

  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">Save wishlists, track prices, get size-matched picks.</p>

        <Button variant="outline" className="mt-6 w-full gap-2" onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
          <Chrome className="h-4 w-4" /> Continue with Google
        </Button>

        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
          <div className="h-px flex-1 bg-border" /> or <div className="h-px flex-1 bg-border" />
        </div>

        <div className="mb-4 flex gap-2 rounded-full border border-border p-1 text-sm">
          <button
            onClick={() => setMode("password")}
            className={`flex-1 rounded-full py-1.5 ${mode === "password" ? "bg-primary text-primary-foreground dark:bg-secondary dark:text-secondary-foreground" : "text-muted-foreground"}`}
          >
            Password
          </button>
          <button
            onClick={() => setMode("otp")}
            className={`flex-1 rounded-full py-1.5 ${mode === "otp" ? "bg-primary text-primary-foreground dark:bg-secondary dark:text-secondary-foreground" : "text-muted-foreground"}`}
          >
            Email code
          </button>
        </div>

        {mode === "password" ? (
          <form onSubmit={handlePasswordLogin} className="space-y-3">
            <label className="block text-sm">
              Email
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
            </label>
            <label className="block text-sm">
              Password
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
            </label>
            <div className="text-right">
              <Link href="/forgot-password" className="text-xs text-accent hover:underline">Forgot password?</Link>
            </div>
            {error && <p className="text-xs text-danger">{error}</p>}
            <Button type="submit" className="w-full gap-2" disabled={loading}>
              <KeyRound className="h-4 w-4" /> {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleOtpLogin} className="space-y-3">
            <label className="block text-sm">
              Email
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
            </label>
            {!otpSent ? (
              <Button type="button" onClick={requestOtp} className="w-full gap-2" disabled={loading || !email}>
                <Mail className="h-4 w-4" /> {loading ? "Sending..." : "Send code"}
              </Button>
            ) : (
              <>
                <label className="block text-sm">
                  6-digit code
                  <input inputMode="numeric" maxLength={6} required value={otp} onChange={(e) => setOtp(e.target.value)} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-center text-lg tracking-[0.5em] outline-none focus:border-accent" />
                </label>
                {error && <p className="text-xs text-danger">{error}</p>}
                <Button type="submit" className="w-full" disabled={loading}>{loading ? "Verifying..." : "Verify & sign in"}</Button>
                <button type="button" onClick={requestOtp} className="w-full text-center text-xs text-muted-foreground hover:text-foreground">Resend code</button>
              </>
            )}
          </form>
        )}

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New here? <Link href="/register" className="text-accent hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
