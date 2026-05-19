import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateKit } from "@/lib/automation";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const { searchParams } = new URL(req.url);
  const secret = searchParams.get("secret");
  
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}` && secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const today = new Date();
    // Monthly Kits (intended to run on 1st of month, but let's make it idempotent)
    const activeSubscriptions = await prisma.subscription.findMany({
      where: { status: "active" },
      include: { user: { include: { onboarding: true } } },
    });

    let generatedCount = 0;
    for (const sub of activeSubscriptions) {
      const month = today.getMonth() + 1;
      const year = today.getFullYear();
      
      const existingKit = await prisma.contentKit.findFirst({
        where: { userId: sub.userId, month, year },
      });

      if (!existingKit && sub.user.onboarding) {
        await generateKit(sub.userId);
        generatedCount++;
      }
    }

    return NextResponse.json({ success: true, generatedCount });
  } catch (error: any) {
    console.error("Monthly cron error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
