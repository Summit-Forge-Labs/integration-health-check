import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const STATUS_SOURCES = [
  "https://cdn.jsdelivr.net/gh/ProfessionalCanadian/summit-forge-agent-status@main/agent-status.json",
  "https://raw.githubusercontent.com/ProfessionalCanadian/summit-forge-agent-status/main/agent-status.json",
  "https://professionalcanadian.github.io/summit-forge-agent-status/agent-status.json",
];

function withCors(response: NextResponse) {
  response.headers.set("Access-Control-Allow-Origin", "*");
  response.headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
  response.headers.set("Access-Control-Allow-Headers", "Content-Type");
  response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  return response;
}

export async function GET() {
  for (const url of STATUS_SOURCES) {
    try {
      const upstream = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });

      if (!upstream.ok) continue;

      const text = await upstream.text();
      const payload = JSON.parse(text);
      const sourceUpdated = payload?.last_updated ?? null;
      const generatedAt = new Date().toISOString();
      return withCors(
        NextResponse.json({
          ...payload,
          last_updated: generatedAt,
          snapshot_generated_at: generatedAt,
          snapshot_source_updated_at: sourceUpdated,
        })
      );
    } catch {
      continue;
    }
  }

  return withCors(
    NextResponse.json(
      { error: "Status feed is temporarily unavailable" },
      { status: 503 }
    )
  );
}

export async function OPTIONS() {
  return withCors(new NextResponse(null, { status: 204 }));
}
