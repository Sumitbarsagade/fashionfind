"use client";

import { useState } from "react";
import Link from "next/link";
import { resetPassword } from "@/actions/auth";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"request" | "reset" | "done">("request");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function requestCode(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/otp/request", { method: "POST", body: JSON.stringify({ email, purpose: "RESET_PASSWORD" }) });
    setLoading(false);
    setStep("reset");
  }

  async function submitReset(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await resetPassword({ email, code, newPassword });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    setStep("done");
  }

  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold tracking-tight">Reset your password</h1>

        {step === "request" && (
          <form onSubmit={requestCode} className="mt-6 space-y-3">
            <label className="block text-sm">
              Email
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
            </label>
            <Button type="submit" className="w-full" disabled={loading}>{loading ? "Sending..." : "Send reset code"}</Button>
          </form>
        )}

        {step === "reset" && (
          <form onSubmit={submitReset} className="mt-6 space-y-3">
            <p className="text-sm text-muted-foreground">Enter the 6-digit code sent to {email}.</p>
            <input inputMode="numeric" maxLength={6} required value={code} onChange={(e) => setCode(e.target.value)} className="w-full rounded-md border border-border bg-background px-3 py-2 text-center text-lg tracking-[0.5em] outline-none focus:border-accent" />
            <label className="block text-sm">
              New password
              <input type="password" required minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
            </label>
            {error && <p className="text-xs text-danger">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>{loading ? "Resetting..." : "Reset password"}</Button>
          </form>
        )}

        {step === "done" && (
          <div className="mt-6 space-y-4">
            <p className="text-sm">Your password has been reset.</p>
            <Link href="/login"><Button className="w-full">Back to sign in</Button></Link>
          </div>
        )}
      </div>
    </div>
  );
}
