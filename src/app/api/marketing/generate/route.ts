import { NextRequest, NextResponse } from "next/server";
import { generateInternalMarketing } from "@/lib/automation";

export async function POST(req: NextRequest) {
  try {
    const weekStart = new Date();
    weekStart.setHours(0, 0, 0, 0);
    // Find nearest Monday if desired, but for manual trigger we just use today's week
    
    await generateInternalMarketing(weekStart);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Marketing generation error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
