import { NextResponse, type NextRequest } from "next/server";
import { i18n } from "@/config/i18n";

export const PREVIEW_COOKIE_NAME = "ss_preview_access";

function attachRobotsHeader(response: NextResponse): NextResponse {
  if (process.env.NEXT_PUBLIC_ALLOW_INDEX !== "true") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // 1. Environment-based site access control (for dev/staging branches)
  const accessMode = (process.env.SITE_ACCESS_MODE || "public").toLowerCase();
  const passcode = process.env.PREVIEW_ACCESS_PASSCODE || "";

  if (accessMode === "disabled" && !pathname.startsWith("/api/revalidate")) {
    const html = `<!doctype html>
<html lang="uk"><head><meta charset="utf-8"/><meta name="robots" content="noindex,nofollow"/>
<title>Preview Disabled — Smart Scriptolog</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#030C24;color:#f4f7fb;font-family:system-ui,sans-serif;text-align:center;padding:24px}
.box{max-width:440px;padding:36px;border-radius:16px;background:#0a1636;border:1px solid rgba(255,255,255,.1)}
h1{margin:0 0 12px;font-size:22px}p{margin:0;color:#9fb0cf;line-height:1.6}</style></head>
<body><div class="box"><h1>Тестове середовище вимкнено</h1><p>Цей preview-стенд більше не активний. Перейдіть на основний сайт <a style="color:#34d399" href="https://s-script.site">s-script.site</a>.</p></div></body></html>`;
    return new NextResponse(html, {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  if (
    accessMode === "private" &&
    passcode.length > 0 &&
    !pathname.startsWith("/preview-access") &&
    !pathname.startsWith("/api/preview-access") &&
    !pathname.startsWith("/api/revalidate")
  ) {
    const queryToken = request.nextUrl.searchParams.get("access");
    const cookieToken = request.cookies.get(PREVIEW_COOKIE_NAME)?.value;

    // Magic shareable link for Roman: ?access=<passcode> sets HttpOnly cookie and strips param
    if (queryToken && queryToken === passcode) {
      const cleanUrl = request.nextUrl.clone();
      cleanUrl.searchParams.delete("access");
      const redirectRes = NextResponse.redirect(cleanUrl, 302);
      redirectRes.cookies.set(PREVIEW_COOKIE_NAME, passcode, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return attachRobotsHeader(redirectRes);
    }

    if (cookieToken !== passcode) {
      const gateUrl = request.nextUrl.clone();
      gateUrl.pathname = "/preview-access";
      gateUrl.search = `?next=${encodeURIComponent(`${pathname}${search}`)}`;
      return attachRobotsHeader(NextResponse.redirect(gateUrl, 307));
    }
  }

  // Skip i18n routing for preview gate and internal routes
  if (pathname.startsWith("/preview-access")) {
    return attachRobotsHeader(NextResponse.next());
  }

  // 2. Canonical 301 redirect for explicit /uk/* or legacy /ua/* -> /* (PRESERVING query/UTM params!)
  if (
    pathname === `/${i18n.defaultLocale}` ||
    pathname.startsWith(`/${i18n.defaultLocale}/`)
  ) {
    const stripped = pathname.replace(new RegExp(`^/${i18n.defaultLocale}`), "") || "/";
    const target = new URL(`${stripped}${search}`, request.url);
    return attachRobotsHeader(NextResponse.redirect(target, 301));
  }

  if (pathname === "/ua" || pathname.startsWith("/ua/")) {
    const stripped = pathname.replace(/^\/ua/, "") || "/";
    const target = new URL(`${stripped}${search}`, request.url);
    return attachRobotsHeader(NextResponse.redirect(target, 301));
  }

  // 3. Rewrite unprefixed paths to default locale ('uk') while PRESERVING query/UTM params!
  const missingLocale = i18n.locales.every(
    (locale) => pathname !== `/${locale}` && !pathname.startsWith(`/${locale}/`)
  );

  if (missingLocale) {
    const rewriteUrl = new URL(`/${i18n.defaultLocale}${pathname}${search}`, request.url);
    return attachRobotsHeader(NextResponse.rewrite(rewriteUrl));
  }

  return attachRobotsHeader(NextResponse.next());
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|robots.txt|sitemap.xml|.*\\.(?:ico|png|jpg|jpeg|svg|webp|avif|gif|xml|txt|json|css|js|woff2)).*)",
  ],
};
