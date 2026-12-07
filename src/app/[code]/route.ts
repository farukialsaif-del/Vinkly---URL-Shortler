import { NextRequest, NextResponse } from "next/server";
import { getOriginalUrl } from "@/lib/store";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const originalUrl = getOriginalUrl(code);

  if (!originalUrl) {
    return NextResponse.json({ error: "Short link not found." }, { status: 404 });
  }

  return NextResponse.redirect(originalUrl, { status: 307 });
}
