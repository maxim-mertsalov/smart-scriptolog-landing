import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import {
  checkRateLimit,
  escapeTelegramHtml,
  getClientIp,
  verifyTurnstile,
} from "@/lib/security";
import { sanityMutate } from "@/lib/cms/sanityClient";

const reviewSchema = z.object({
  authorName: z.string().trim().min(2).max(100),
  company: z.string().trim().max(120).optional(),
  role: z.string().trim().max(120).optional(),
  email: z.string().trim().email().max(120).optional().or(z.literal("")),
  rating: z.number().int().min(1).max(5),
  serviceTag: z.string().trim().max(120).optional(),
  text: z.string().trim().min(10).max(2000),
  locale: z.enum(["uk", "ru", "en"]).default("uk"),
  website: z.string().max(200).optional(), // honeypot
  turnstileToken: z.string().max(2048).optional(),
});

export async function POST(request: NextRequest) {
  const ip = getClientIp(request.headers);
  const limit = checkRateLimit(`reviews:${ip}`, 4, 300_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Забагато спроб. Спробуйте пізніше." },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = reviewSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Перевірте заповнення форми (мінімум 10 символів у відгуку)." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, message: "Submitted" }, { status: 201 });
  }

  const humanOk = await verifyTurnstile(data.turnstileToken);
  if (!humanOk) {
    return NextResponse.json(
      { ok: false, error: "Помилка перевірки антиспам-захисту." },
      { status: 403 }
    );
  }

  // 1. Save pending review to Sanity moderation queue (if write token configured)
  const savedToSanity = await sanityMutate([
    {
      create: {
        _type: "review",
        format: "text",
        authorName: data.authorName,
        company: data.company || undefined,
        role: data.role || undefined,
        contactEmail: data.email || undefined,
        serviceTag: data.serviceTag || undefined,
        rating: data.rating,
        text: { [data.locale]: data.text },
        isVisible: false, // Hidden until Roman approves in Sanity Studio!
        showOnHome: false,
        status: "pending",
      },
    },
  ]);

  // 2. Notify Roman in Telegram so he can review and approve immediately
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const topicId = process.env.TELEGRAM_TOPIC_REVIEWS || process.env.TELEGRAM_TOPIC_LANDING || "14";

  if (botToken && chatId) {
    const stars = "⭐".repeat(data.rating);
    const lines = [
      `<b>Новий відгук на модерацію!</b>`,
      `${stars} (${data.rating}/5)`,
      `👤 Автор: <b>${escapeTelegramHtml(data.authorName)}</b>`,
      data.company ? `🏢 Компанія: ${escapeTelegramHtml(data.company)}` : "",
      data.role ? `💼 Посада: ${escapeTelegramHtml(data.role)}` : "",
      data.serviceTag ? `📦 Послуга: ${escapeTelegramHtml(data.serviceTag)}` : "",
      `💬 Відгук:\n<i>${escapeTelegramHtml(data.text)}</i>`,
      savedToSanity
        ? `✅ Збережено в Sanity Studio (статус: На модерації).`
        : `ℹ️ Sanity Write Token не налаштований — додайте відгук вручну в адмінці.`,
    ].filter(Boolean);

    try {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          message_thread_id: topicId,
          text: lines.join("\n"),
          parse_mode: "HTML",
        }),
      });
    } catch (err) {
      console.error("[Reviews] Telegram notification error:", err);
    }
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Дякуємо! Ваш відгук відправлено на модерацію і скоро з'явиться на сайті.",
    },
    { status: 201 }
  );
}
