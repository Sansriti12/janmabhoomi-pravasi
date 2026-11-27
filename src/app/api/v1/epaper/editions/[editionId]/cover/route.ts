import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:4000";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ editionId: string }> }
) {
  const { editionId } = await params;

  try {
    const query = new URL(request.url).search;
    const res = await fetch(
      `${BACKEND_BASE}/api/v1/epaper/editions/${encodeURIComponent(editionId)}/cover${query}`,
      { cache: "no-store" }
    );
    if (res.ok) {
      const buf = await res.arrayBuffer();
      return new NextResponse(buf, {
        status: 200,
        headers: {
          "Content-Type": res.headers.get("content-type") || "image/png",
          "Cache-Control": "public, max-age=3600",
        },
      });
    }
  } catch {}

  const pub = editionId.includes("madhuvan") ? "pub-madhuvan" : "pub-pravasi";
  return NextResponse.redirect(
    new URL(`/api/v1/epaper/preview-sheet?pub=${pub}&page=1`, request.url)
  );
}
