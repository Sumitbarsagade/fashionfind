"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const registerSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email(),
  password: z.string().min(8, "Use at least 8 characters"),
});

export async function registerUser(input: z.infer<typeof registerSchema>) {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false as const, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { ok: false as const, error: "An account with this email already exists" };

  const hashed = await bcrypt.hash(password, 12);
  await prisma.user.create({ data: { name, email, password: hashed } });

  await sendOtp(email, "VERIFY_EMAIL");
  return { ok: true as const };
}

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function sendOtp(email: string, purpose: "LOGIN" | "RESET_PASSWORD" | "VERIFY_EMAIL") {
  const code = generateCode();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

  await prisma.otpCode.create({ data: { email, code, purpose, expiresAt } });

  const subjectByPurpose = {
    LOGIN: "Your FashionFind sign-in code",
    RESET_PASSWORD: "Reset your FashionFind password",
    VERIFY_EMAIL: "Verify your FashionFind email",
  } as const;

  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM || "FashionFind <auth@fashionfind.app>",
      to: email,
      subject: subjectByPurpose[purpose],
      text: `Your verification code is ${code}. It expires in 10 minutes.`,
    });
  } catch {
    // In local dev without a Resend key, log instead of failing the flow.
    console.info(`[dev-only] OTP for ${email}: ${code}`);
  }

  return { ok: true as const };
}

const resetSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6),
  newPassword: z.string().min(8),
});

export async function resetPassword(input: z.infer<typeof resetSchema>) {
  const parsed = resetSchema.safeParse(input);
  if (!parsed.success) return { ok: false as const, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  const { email, code, newPassword } = parsed.data;

  const otp = await prisma.otpCode.findFirst({
    where: { email, code, purpose: "RESET_PASSWORD", consumed: false, expiresAt: { gt: new Date() } },
    orderBy: { createdAt: "desc" },
  });
  if (!otp) return { ok: false as const, error: "That code is invalid or has expired" };

  const hashed = await bcrypt.hash(newPassword, 12);
  await prisma.$transaction([
    prisma.user.update({ where: { email }, data: { password: hashed } }),
    prisma.otpCode.update({ where: { id: otp.id }, data: { consumed: true } }),
  ]);

  return { ok: true as const };
}
