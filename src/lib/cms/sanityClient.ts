const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const API_VERSION = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";
const WRITE_TOKEN = process.env.SANITY_WRITE_TOKEN || "";

export function isSanityConfigured(): boolean {
  return Boolean(PROJECT_ID && PROJECT_ID.trim().length > 0);
}

interface SanityQueryOptions {
  params?: Record<string, string | number | boolean>;
  tags?: string[];
  revalidate?: number;
}

/**
 * Lightweight, zero-SDK GROQ query client using Next.js native fetch caching & ISR tags.
 * Returns null if Sanity is not configured or temporarily unreachable so services can fall back gracefully.
 */
export async function sanityFetch<T>(
  query: string,
  options: SanityQueryOptions = {}
): Promise<T | null> {
  if (!isSanityConfigured()) return null;

  const { params = {}, tags = ["cms"], revalidate = 300 } = options;
  const searchParams = new URLSearchParams({ query });
  for (const [key, value] of Object.entries(params)) {
    searchParams.set(`$${key}`, JSON.stringify(value));
  }

  const endpoint = `https://${PROJECT_ID}.apicdn.sanity.io/v${API_VERSION}/data/query/${DATASET}?${searchParams.toString()}`;

  try {
    const res = await fetch(endpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
      next: { revalidate, tags },
    });

    if (!res.ok) {
      console.error(`[Sanity] Query failed (${res.status}): ${res.statusText}`);
      return null;
    }

    const payload = (await res.json()) as { result?: T };
    return payload.result ?? null;
  } catch (err) {
    console.error("[Sanity] Network/parse error:", err);
    return null;
  }
}

/**
 * Authenticated server-side mutation helper (used for public review moderation queue).
 */
export async function sanityMutate(mutations: Record<string, unknown>[]): Promise<boolean> {
  if (!isSanityConfigured() || !WRITE_TOKEN) return false;

  const endpoint = `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/mutate/${DATASET}`;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${WRITE_TOKEN}`,
      },
      body: JSON.stringify({ mutations }),
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`[Sanity] Mutation failed (${res.status})`);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[Sanity] Mutation error:", err);
    return false;
  }
}

/**
 * Builds an optimized Sanity CDN image URL from an asset `_ref` or passes through direct URLs.
 */
export function buildSanityImageUrl(
  source: string | { asset?: { _ref?: string; url?: string } } | undefined,
  width = 1200
): string {
  if (!source) return "/banner.jpg";
  if (typeof source === "string") return source;
  if (source.asset?.url) {
    return `${source.asset.url}?auto=format&fit=max&w=${width}&q=82`;
  }
  const ref = source.asset?._ref;
  if (!ref || !PROJECT_ID) return "/banner.jpg";

  // Format: image-<id>-<width>x<height>-<ext>
  const parts = ref.split("-");
  if (parts.length < 4) return "/banner.jpg";
  const [, id, dimensions, ext] = parts;
  return `https://cdn.sanity.io/images/${PROJECT_ID}/${DATASET}/${id}-${dimensions}.${ext}?auto=format&fit=max&w=${width}&q=82`;
}
