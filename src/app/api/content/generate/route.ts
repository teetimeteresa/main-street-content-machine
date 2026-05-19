import { NextRequest, NextResponse } from "next/server";
import { generateKit } from "@/lib/automation";

export async function POST(req: NextRequest) {
  try {
    const { userId } = await req.json();
    if (!userId) return NextResponse.json({ error: "User ID required" }, { status: 400 });

    const kit = await generateKit(userId);
    if (!kit) return NextResponse.json({ error: "Generation failed" }, { status: 500 });

    return NextResponse.json({ success: true, kitId: kit.id });
  } catch (error) {
    console.error("Content generation error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
