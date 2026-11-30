import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { PREVIEW_COOKIE_NAME } from "@/middleware";
import { checkRateLimit, getClientIp } from "@/lib/security";

const bodySchema = z.object({
  passcode: z.string().min(1).max(128),
});

export async function POST(request: NextRequest) {
  const ip = getClientIp(request.headers);
  const limit = checkRateLimit(`preview-auth:${ip}`, 10, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Try again shortly." },
      { status: 429 }
    );
  }

  const expected = process.env.PREVIEW_ACCESS_PASSCODE || "";
  if (!expected) {
    return NextResponse.json({ ok: true });
  }

  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success || parsed.data.passcode !== expected) {
      return NextResponse.json(
        { ok: false, error: "Невірний код доступу / Invalid passcode" },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ ok: true });
    res.cookies.set(PREVIEW_COOKIE_NAME, expected, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(PREVIEW_COOKIE_NAME);
  return res;
}
