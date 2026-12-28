import { NextResponse } from "next/server";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  const timestamp = new Date().toISOString();

  if (!isSupabaseConfigured || !supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "Supabase environment variables are not configured.",
        timestamp,
      },
      { status: 503 }
    );
  }

  const { count, error } = await supabase
    .from("courses")
    .select("*", { count: "exact", head: true });

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        code: error.code ?? null,
        error: error.message,
        timestamp,
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    ok: true,
    coursesCount: count ?? 0,
    timestamp,
  });
}
