const rawBrandName = process.env.BRAND_NAME?.trim() || "Vinkly";
const rawTagline =
  process.env.BRAND_TAGLINE?.trim() || "Paste a long link. Get a short one.";
const inferredDeployUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
  process.env.VERCEL_URL?.trim();
const rawBaseUrl = (
  process.env.BASE_URL?.trim() ||
  (inferredDeployUrl ? `https://${inferredDeployUrl}` : "http://localhost:3000")
).replace(/\/+$/, "");

/**
 * Central brand configuration driven by .env (BRAND_NAME, BRAND_TAGLINE, BASE_URL).
 */
export const BRAND = {
  name: rawBrandName,
  tagline: rawTagline,
  baseUrl: rawBaseUrl,
  title: `${rawBrandName} - Free URL Shortener`,
  description: `${rawTagline} Free, fast URL shortening with ${rawBrandName}.`,
  storagePrefix: rawBrandName.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "vinkly",
} as const;

/**
 * Splits a brand name into normal-colored prefix and accent-colored suffix
 * (for "Vinkly", returns ["Vin", "kly"]).
 */
export function splitBrandWordmark(name: string): [string, string] {
  if (name.length <= 2) {
    return [name, ""];
  }
  const splitAt = Math.ceil(name.length / 2);
  return [name.slice(0, splitAt), name.slice(splitAt)];
}

/**
 * Builds a public short URL using the provided base URL or configured BASE_URL + "/" + slug.
 */
export function buildShortUrl(slug: string, baseUrl?: string): string {
  const cleanSlug = slug.replace(/^\/+/, "");
  const origin = (baseUrl?.trim() || BRAND.baseUrl).replace(/\/+$/, "");
  return `${origin}/${cleanSlug}`;
}
