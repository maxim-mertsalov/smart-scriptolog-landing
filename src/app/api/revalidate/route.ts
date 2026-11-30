import { NextResponse, type NextRequest } from "next/server";
import { revalidateTag } from "next/cache";

const ALLOWED_TAGS = new Set([
  "cms",
  "featureFlags",
  "siteSettings",
  "blog",
  "reviews",
  "legal",
  "legal-privacy",
  "legal-terms",
]);

/**
 * On-demand ISR revalidation webhook called by Sanity Studio on publish.
 * Updates Feature Flags, Blog posts, Reviews, Prices, and Legal docs in ~1-2 seconds!
 */
export async function POST(request: NextRequest) {
  const expectedSecret = process.env.SANITY_REVALIDATE_SECRET;
  if (!expectedSecret) {
    return NextResponse.json(
      { ok: false, error: "Revalidation secret is not configured" },
      { status: 503 }
    );
  }

  const providedSecret =
    request.headers.get("x-revalidate-secret") ||
    request.nextUrl.searchParams.get("secret");

  if (!providedSecret || providedSecret !== expectedSecret) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let docType: string | undefined;
  try {
    const body = (await request.json()) as { _type?: string; tag?: string };
    docType = body.tag || body._type;
  } catch {
    // Allow empty POST body to revalidate everything
  }

  const tagsToRevalidate: string[] = [];
  if (docType === "featureFlags") tagsToRevalidate.push("featureFlags");
  else if (docType === "siteSettings") tagsToRevalidate.push("siteSettings");
  else if (docType === "blogPost" || docType === "blog") tagsToRevalidate.push("blog");
  else if (docType === "review" || docType === "reviews") tagsToRevalidate.push("reviews");
  else if (docType === "legalDocument" || docType === "legal") {
    tagsToRevalidate.push("legal", "legal-privacy", "legal-terms");
  } else if (docType && ALLOWED_TAGS.has(docType)) {
    tagsToRevalidate.push(docType);
  } else {
    tagsToRevalidate.push("featureFlags", "siteSettings", "blog", "reviews", "legal");
  }

  for (const tag of tagsToRevalidate) {
    revalidateTag(tag);
  }

  return NextResponse.json({
    ok: true,
    revalidated: tagsToRevalidate,
    timestamp: new Date().toISOString(),
  });
}
