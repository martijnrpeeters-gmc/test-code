import { NextResponse } from "next/server";
import { loadSnapshot } from "@/lib/snapshot/load";

export const dynamic = "force-static";

export async function GET() {
  const snap = await loadSnapshot();
  return NextResponse.json(snap);
}
