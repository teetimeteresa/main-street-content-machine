import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (session?.user?.role !== "admin") {
      // For development, you might want to bypass this or check a specific email
      // if (session?.user?.email !== "admin@example.com") 
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const totalUsers = await prisma.user.count({ where: { role: "customer" } });
    const leadsCollected = await prisma.lead.count();
    const activeSubscriptions = await prisma.subscription.findMany({ 
      where: { status: "active" } 
    });
    const oneTimePurchases = await prisma.purchase.findMany({
      where: { status: "completed" }
    });
    
    const canceledSubscriptions = await prisma.subscription.count({ where: { status: "canceled" } });
    const contentKitsGenerated = await prisma.contentKit.count();
    const failedPayments = await prisma.subscription.count({ where: { status: "past_due" } });

    // MRR calculation (very basic)
    const mrr = activeSubscriptions.reduce((acc, sub) => {
      const price = sub.plan === "growth" ? 297 : 197;
      return acc + price;
    }, 0);

    const oneTimeRevenue = oneTimePurchases.reduce((acc, p) => acc + (p.amount / 100), 0);

    return NextResponse.json({
      totalUsers,
      totalPaidCustomers: activeSubscriptions.length + oneTimePurchases.length,
      mrr,
      oneTimeRevenue,
      canceledSubscriptions,
      leadsCollected,
      contentKitsGenerated,
      failedPayments,
      conversionRate: leadsCollected > 0 ? ((activeSubscriptions.length + oneTimePurchases.length) / leadsCollected * 100).toFixed(1) : 0,
    });
  } catch (error: any) {
    console.error("Admin stats error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
