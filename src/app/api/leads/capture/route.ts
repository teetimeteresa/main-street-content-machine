import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { email, businessType, tone } = await req.json();
    if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });

    await prisma.lead.upsert({
      where: { email },
      update: { businessType: businessType || null, tone: tone || null, leadMagnet: "quiz", emailSequenceStep: 1 },
      create: { email, businessType: businessType || null, tone: tone || null, leadMagnet: "quiz", emailSequenceStep: 1 },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead capture error:", error);
    return NextResponse.json({ error: "Failed to capture lead" }, { status: 500 });
  }
}