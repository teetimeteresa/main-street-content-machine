import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendSequenceEmail, generateKit, generateInternalMarketing } from "@/lib/automation";

export async function GET(req: NextRequest) {
  // Simple security check via query param or header
  const authHeader = req.headers.get("authorization");
  const { searchParams } = new URL(req.url);
  const secret = searchParams.get("secret");
  
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}` && secret !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const results = {
    emailSequence: 0,
    monthlyKits: 0,
    marketingContent: false,
  };

  try {
    // 1. Lead Email Sequence
    const leads = await prisma.lead.findMany({
      where: {
        emailSequenceStep: { gt: 0, lt: 5 },
      },
    });

    for (const lead of leads) {
      const daysSinceSignup = (Date.now() - new Date(lead.createdAt).getTime()) / (1000 * 60 * 60 * 24);
      
      let shouldSend = false;
      if (lead.emailSequenceStep === 1 && daysSinceSignup >= 2) shouldSend = true;
      else if (lead.emailSequenceStep === 2 && daysSinceSignup >= 4) shouldSend = true;
      else if (lead.emailSequenceStep === 3 && daysSinceSignup >= 6) shouldSend = true;
      else if (lead.emailSequenceStep === 4 && daysSinceSignup >= 8) shouldSend = true;

      if (shouldSend) {
        await sendSequenceEmail(lead);
        results.emailSequence++;
      }
    }

    // 2. Monthly Kits (1st of month)
    const today = new Date();
    if (today.getDate() === 1) {
      const activeSubscriptions = await prisma.subscription.findMany({
        where: { status: "active" },
        include: { user: { include: { onboarding: true } } },
      });

      for (const sub of activeSubscriptions) {
        const month = today.getMonth() + 1;
        const year = today.getFullYear();
        
        const existingKit = await prisma.contentKit.findFirst({
          where: { userId: sub.userId, month, year },
        });

        if (!existingKit && sub.user.onboarding) {
          await generateKit(sub.userId);
          results.monthlyKits++;
        }
      }
    }

    // 3. Weekly Marketing Content for MSCM (Mondays)
    if (today.getDay() === 1) { // Monday
      const weekStart = new Date(today);
      weekStart.setHours(0,0,0,0);
      
      const existingMarketing = await prisma.marketingContent.findFirst({
        where: { weekStart },
      });

      if (!existingMarketing) {
        await generateInternalMarketing(weekStart);
        results.marketingContent = true;
      }
    }

    return NextResponse.json({ success: true, ...results });
  } catch (error: any) {
    console.error("Cron error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
