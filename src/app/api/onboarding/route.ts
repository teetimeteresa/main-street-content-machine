import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { generateKit } from "@/lib/automation";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const data = await req.json();

    // Map frontend fields to Prisma schema if necessary
    // Schema fields: businessName, businessType, website, city, targetCustomer, productsServices, currentOffers, brandTone, neverSay, monthlyGoal, socialPlatforms, upcomingEvents, favoriteWords, competitors, story
    
    await prisma.onboarding.upsert({
      where: { userId: user.id },
      update: { 
        ...data,
        completed: true 
      },
      create: { 
        ...data,
        userId: user.id,
        completed: true 
      },
    });

    // Trigger AI Content Generation in the background
    generateKit(user.id).catch(err => {
      console.error("Delayed Kit Generation Error:", err);
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Onboarding error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
