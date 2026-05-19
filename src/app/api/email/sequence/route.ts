import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendSequenceEmail } from "@/lib/automation";

export async function POST(req: NextRequest) {
  try {
    const { leadId } = await req.json();
    if (!leadId) return NextResponse.json({ error: "Lead ID required" }, { status: 400 });

    const lead = await prisma.lead.findUnique({ where: { id: leadId } });
    if (!lead) return NextResponse.json({ error: "Lead not found" }, { status: 404 });

    // The logic to send the "right" email:
    // This endpoint triggers the NEXT email in the sequence for this lead.
    await sendSequenceEmail(lead);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Sequence trigger error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
