import { NextRequest, NextResponse } from "next/server";
import { buildShortUrl } from "@/lib/brand";
import { saveShortUrl } from "@/lib/store";
import { isValidHttpUrl } from "@/lib/url";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const rawUrl =
    typeof body === "object" && body !== null && "url" in body
      ? (body as { url: unknown }).url
      : undefined;

  if (typeof rawUrl !== "string" || rawUrl.trim().length === 0) {
    return NextResponse.json(
      { error: "Please enter a URL to shorten." },
      { status: 400 }
    );
  }

  const trimmed = rawUrl.trim();
  if (!isValidHttpUrl(trimmed)) {
    return NextResponse.json(
      { error: "Please enter a valid URL starting with http:// or https://." },
      { status: 400 }
    );
  }

  const code = saveShortUrl(trimmed);
  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const forwardedHost =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host")?.trim();
  const requestOrigin = forwardedHost
    ? `${forwardedProto || request.nextUrl.protocol.replace(/:$/, "")}://${forwardedHost}`
    : request.nextUrl.origin;
  const shortUrl = buildShortUrl(
    code,
    process.env.BASE_URL?.trim() || requestOrigin
  );

  return NextResponse.json(
    {
      code,
      shortUrl,
      originalUrl: trimmed,
    },
    { status: 201 }
  );
}
