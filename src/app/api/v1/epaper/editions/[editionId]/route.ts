import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:4000";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ editionId: string }> }
) {
  const { editionId } = await params;

  // 1. Try live shared Fastify backend first (supports both real UUIDs and edition-pub-*-latest aliases)
  try {
    const query = new URL(request.url).search;
    const targetUrl = `${BACKEND_BASE}/api/v1/epaper/editions/${encodeURIComponent(editionId)}${query}`;
    const res = await fetch(targetUrl, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data?.success && data.edition) {
        return NextResponse.json(data);
      }
    }
  } catch {
    // Backend offline — fall through to synthetic preview
  }

  const isMadhuvan = editionId.includes("madhuvan");
  const publicationId = isMadhuvan ? "pub-madhuvan" : "pub-pravasi";
  const editionNameEn = isMadhuvan ? "Madhuvan Sunday Purti" : "Janmabhoomi Pravasi Broadsheet";
  const editionNameGu = isMadhuvan ? "મધુવન રવિવારીય પૂર્તિ" : "જન્મભૂમિ પ્રવાસી મુખ્ય આવૃત્તિ";
  const totalPageCount = isMadhuvan ? 8 : 12;

  const pages = Array.from({ length: totalPageCount }, (_, i) => {
    const pageNum = i + 1;
    return {
      id: `page-${publicationId}-${pageNum}`,
      pageNumber: pageNum,
      labelGu: `પાનું ${pageNum}`,
      labelEn: `Page ${pageNum}`,
      widthPx: 1200,
      heightPx: 1800,
      isFreePreview: pageNum === 1,
      imageThumbnailKey: `/api/v1/epaper/preview-sheet?pub=${publicationId}&page=${pageNum}`,
    };
  });

  return NextResponse.json({
    success: true,
    edition: {
      id: editionId,
      publicationId,
      editionDate: new Date().toISOString().split("T")[0],
      editionCity: "Mumbai",
      editionNameEn,
      editionNameGu,
      totalPageCount,
      freePreviewPageLimit: 1,
      status: "PUBLISHED",
      pages,
    },
  });
}
