import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:4000";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ pageId: string }> }
) {
  const { pageId } = await params;
  const query = new URL(request.url).search;

  try {
    const authHeader = request.headers.get("authorization");
    const res = await fetch(
      `${BACKEND_BASE}/api/v1/epaper/pages/${encodeURIComponent(pageId)}/thumbnail${query}`,
      {
        cache: "no-store",
        headers: authHeader ? { Authorization: authHeader } : undefined,
      }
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

  const match = pageId.match(/^page-(pub-[a-z-]+)-(\d+)$/);
  const pub = match?.[1] || "pub-pravasi";
  const page = match?.[2] || "1";
  return NextResponse.redirect(
    new URL(`/api/v1/epaper/preview-sheet?pub=${pub}&page=${page}`, request.url)
  );
}
