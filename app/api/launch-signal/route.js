import { NextResponse } from "next/server";
import {
  getLaunchSignal,
  resetLaunchSignal,
  startLaunchSignal,
} from "@/lib/launch-signal";

export const dynamic = "force-dynamic";

const noStore = {
  "Cache-Control": "no-store, max-age=0",
};

export async function GET() {
  return NextResponse.json(getLaunchSignal(), { headers: noStore });
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const action = body?.action;

  if (action === "reset") {
    return NextResponse.json(resetLaunchSignal(), { headers: noStore });
  }

  if (action === "start") {
    return NextResponse.json(startLaunchSignal(), { headers: noStore });
  }

  return NextResponse.json(
    { error: "Aksi tidak valid" },
    { status: 400, headers: noStore }
  );
}
