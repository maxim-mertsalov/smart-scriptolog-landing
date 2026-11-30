import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import {
  checkRateLimit,
  escapeTelegramHtml,
  getClientIp,
  verifyTurnstile,
} from "@/lib/security";

const leadSchema = z.object({
  source: z.enum(["pricing", "service", "consultation", "modal", "blog", "roi"]),
  name: z.string().trim().min(1, "Name is required").max(120),
  phone: z.string().trim().min(5, "Phone is required").max(40),
  serviceOrPlan: z.string().trim().max(200).optional(),
  businessIdea: z.string().trim().max(1500).optional(),
  tasks: z.array(z.string().trim().max(200)).max(20).optional(),
  tools: z.array(z.string().trim().max(200)).max(20).optional(),
  teamScore: z.string().trim().max(30).optional(),
  preferredTime: z.string().trim().max(80).optional(),
  locale: z.enum(["uk", "ru", "en"]).default("uk"),
  website: z.string().max(200).optional(), // honeypot
  turnstileToken: z.string().max(2048).optional(),
});

export async function POST(request: NextRequest) {
  const ip = getClientIp(request.headers);
  const limit = checkRateLimit(`leads:${ip}`, 6, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "Забагато запитів. Спробуйте через хвилину." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Перевірте правильність заповнення полів." },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Silent honeypot drop for bots
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, message: "Received" }, { status: 201 });
  }

  // Optional Turnstile verification
  const humanOk = await verifyTurnstile(data.turnstileToken);
  if (!humanOk) {
    return NextResponse.json(
      { ok: false, error: "Помилка перевірки антиспам-захисту." },
      { status: 403 }
    );
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const topicId = process.env.TELEGRAM_TOPIC_LANDING || "14";

  // Build safe, HTML-escaped Telegram message
  const lines: string[] = [
    `<b>Нова заявка з сайту (${escapeTelegramHtml(data.source.toUpperCase())})</b>`,
    `👤 Ім'я: <i>${escapeTelegramHtml(data.name)}</i>`,
    `📞 Телефон: <code>${escapeTelegramHtml(data.phone)}</code>`,
    `🌐 Мова: <code>${escapeTelegramHtml(data.locale)}</code>`,
  ];

  if (data.serviceOrPlan) {
    lines.push(`📦 Послуга / тариф: <b>${escapeTelegramHtml(data.serviceOrPlan)}</b>`);
  }
  if (data.businessIdea) {
    lines.push(`💡 Про бізнес: ${escapeTelegramHtml(data.businessIdea)}`);
  }
  if (data.tasks && data.tasks.length > 0) {
    lines.push(`🎯 Завдання:\n• ${data.tasks.map(escapeTelegramHtml).join("\n• ")}`);
  }
  if (data.tools && data.tools.length > 0) {
    lines.push(`🛠 Інструменти:\n• ${data.tools.map(escapeTelegramHtml).join("\n• ")}`);
  }
  if (data.teamScore) {
    lines.push(`📊 Оцінка команди: <b>${escapeTelegramHtml(data.teamScore)}/10</b>`);
  }
  if (data.preferredTime) {
    lines.push(`🕒 Зручний час: ${escapeTelegramHtml(data.preferredTime)}`);
  }

  lines.push(`⏰ ${escapeTelegramHtml(new Date().toUTCString())}`);
  lines.push(`#${escapeTelegramHtml(data.source)} #smartscriptolog`);

  if (!botToken || !chatId) {
    // Allow local dev testing without crashing when Telegram env vars are absent
    if (process.env.NODE_ENV !== "production") {
      console.info("[Leads Dev Preview] Telegram not configured. Payload:", lines.join("\n"));
      return NextResponse.json({ ok: true, message: "Preview lead captured" }, { status: 201 });
    }
    console.error("[Leads] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing!");
    return NextResponse.json(
      { ok: false, error: "Сервіс прийому заявок тимчасово недоступний." },
      { status: 503 }
    );
  }

  try {
    const telegramPayload: Record<string, string> = {
      chat_id: chatId,
      text: lines.join("\n"),
      parse_mode: "HTML",
    };
    if (topicId) {
      telegramPayload.message_thread_id = topicId;
    }

    const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(telegramPayload),
    });

    const tgJson = (await tgRes.json().catch(() => ({}))) as { ok?: boolean };
    if (!tgRes.ok || !tgJson.ok) {
      console.error("[Leads] Telegram delivery failed:", tgRes.status, tgJson);
      return NextResponse.json(
        { ok: false, error: "Не вдалося доставити заявку. Напишіть нам напряму в Telegram." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, message: "Заявку успішно надіслано!" }, { status: 201 });
  } catch (err) {
    console.error("[Leads] Network error contacting Telegram:", err);
    return NextResponse.json(
      { ok: false, error: "Помилка з'єднання. Спробуйте ще раз." },
      { status: 502 }
    );
  }
}
