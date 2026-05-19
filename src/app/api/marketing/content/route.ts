import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const marketingContent = await prisma.marketingContent.findMany({
      orderBy: { weekStart: "desc" },
    });

    return NextResponse.json(marketingContent);
  } catch (error: any) {
    console.error("Marketing fetch error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
