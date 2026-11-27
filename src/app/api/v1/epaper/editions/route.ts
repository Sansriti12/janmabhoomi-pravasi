import { NextRequest, NextResponse } from "next/server";

const BACKEND_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:4000";

const FALLBACK_EDITIONS = [
  {
    id: "edition-pub-pravasi-latest",
    publicationId: "pub-pravasi",
    editionDate: new Date().toISOString().split("T")[0],
    editionCity: "Mumbai",
    editionNameEn: "Janmabhoomi Pravasi Broadsheet",
    editionNameGu: "જન્મભૂમિ પ્રવાસી મુખ્ય આવૃત્તિ",
    totalPageCount: 12,
    status: "PUBLISHED",
    coverImageUrl: "/api/v1/epaper/preview-sheet?pub=pub-pravasi&page=1",
  },
  {
    id: "edition-pub-madhuvan-latest",
    publicationId: "pub-madhuvan",
    editionDate: new Date().toISOString().split("T")[0],
    editionCity: "Mumbai",
    editionNameEn: "Madhuvan Sunday Purti",
    editionNameGu: "મધુવન રવિવારીય પૂર્તિ",
    totalPageCount: 8,
    status: "PUBLISHED",
    coverImageUrl: "/api/v1/epaper/preview-sheet?pub=pub-madhuvan&page=1",
  },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const publication = searchParams.get("publication");

  // 1. Try live shared Fastify backend first
  try {
    const query = searchParams.toString();
    const targetUrl = `${BACKEND_BASE}/api/v1/epaper/editions${query ? `?${query}` : ""}`;
    const res = await fetch(targetUrl, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data?.success && Array.isArray(data.editions)) {
        return NextResponse.json(data);
      }
    }
  } catch {
    // Backend offline — fall through to fallback
  }

  let filtered = FALLBACK_EDITIONS;
  if (publication && publication !== "all") {
    const requested = publication.split(",").map((s) => s.trim());
    filtered = FALLBACK_EDITIONS.filter((ed) => requested.includes(ed.publicationId));
  }

  return NextResponse.json({
    success: true,
    editions: filtered,
  });
}
