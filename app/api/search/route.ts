import { NextResponse } from "next/server";
import { getArchiveSearchData } from "@/lib/archive-service";

export const revalidate = 60;

export async function GET() {
  const data = await getArchiveSearchData();

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
