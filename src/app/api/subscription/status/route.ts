import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const sub = await prisma.subscription.findFirst({ where: { userId, status: "active" } });
    const purchase = await prisma.purchase.findFirst({ where: { userId } });

    return NextResponse.json({
      hasActiveSubscription: !!sub,
      plan: sub?.plan || "none",
      status: sub?.status || "none",
      currentPeriodEnd: sub?.currentPeriodEnd,
      hasPurchased: !!purchase,
      purchase: purchase?.product || null,
    });
  } catch (error) {
    console.error("Subscription status error:", error);
    return NextResponse.json({ error: "Failed to check status" }, { status: 500 });
  }
}