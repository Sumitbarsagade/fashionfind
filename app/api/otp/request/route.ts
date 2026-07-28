import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendOtp } from "@/actions/auth";

const schema = z.object({
  email: z.string().email(),
  purpose: z.enum(["LOGIN", "RESET_PASSWORD", "VERIFY_EMAIL"]),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });

  await sendOtp(parsed.data.email, parsed.data.purpose);
  return NextResponse.json({ ok: true });
}
