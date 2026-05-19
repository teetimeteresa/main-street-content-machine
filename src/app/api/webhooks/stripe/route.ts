import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/resend";

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature")!;
  const body = await req.text();

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as any;
        const userId = session.metadata?.userId;
        if (!userId) break;

        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) break;

        // Create purchase or subscription
        if (session.mode === "payment") {
          await prisma.purchase.create({
            data: {
              userId,
              stripeSessionId: session.id,
              product: "content-rescue-kit",
              amount: session.amount_total || 49700,
              status: "completed",
            },
          });

          // Send Purchase Confirmation
          await sendEmail({
            to: user.email,
            subject: "Welcome to the Machine! 🚀 (Next Steps)",
            html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;background:#FFF7ED;border-radius:16px;">
              <h1 style="color:#D97706;">Welcome to the Machine!</h1>
              <p>Thank you for joining Main Street Content Machine! We are so excited to help your business grow.</p>
              <p><b>Your next step:</b> Please complete your onboarding form to get started.</p>
              <a href="${process.env.NEXT_PUBLIC_APP_URL}/onboarding" style="display:inline-block;background:#D97706;color:white;padding:12px 24px;border-radius:50px;text-decoration:none;font-weight:bold;">Complete Onboarding →</a>
            </div>`,
          });
        } else if (session.mode === "subscription") {
          await prisma.subscription.create({
            data: {
              userId,
              stripeSubscriptionId: session.subscription,
              stripeCustomerId: session.customer,
              plan: "monthly",
              status: "active",
              currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            },
          });

          // Send Subscription Confirmation
          await sendEmail({
            to: user.email,
            subject: "Welcome to the Machine! 🚀 (Next Steps)",
            html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;background:#FFF7ED;border-radius:16px;">
              <h1 style="color:#D97706;">Welcome to the Machine!</h1>
              <p>Thank you for joining Main Street Content Machine! We are so excited to help your business grow.</p>
              <p><b>Your next step:</b> Please complete your onboarding form to get started.</p>
              <a href="${process.env.NEXT_PUBLIC_APP_URL}/onboarding" style="display:inline-block;background:#D97706;color:white;padding:12px 24px;border-radius:50px;text-decoration:none;font-weight:bold;">Complete Onboarding →</a>
            </div>`,
          });
        }
        break;
      }

      case "invoice.payment_failed": {
        const failedInvoice = event.data.object as any;
        const failedSubId = failedInvoice.subscription;
        if (!failedSubId) break;
        const sub = await prisma.subscription.findFirst({ where: { stripeSubscriptionId: failedSubId }, include: { user: true } });
        if (sub) {
          await prisma.subscription.update({ where: { id: sub.id }, data: { status: "past_due" } });
          
          // Send Payment Failure Email
          await sendEmail({
            to: sub.user.email,
            subject: "Oops! There was a problem with your payment",
            html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;background:#FFF7ED;border-radius:16px;">
              <h1 style="color:#D97706;">Payment Issue</h1>
              <p>We tried to process your monthly subscription, but there was an issue with the payment method on file.</p>
              <p>Don't worry, your account is still active for now! Please update your billing info to keep the machine running.</p>
              <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" style="display:inline-block;background:#D97706;color:white;padding:12px 24px;border-radius:50px;text-decoration:none;font-weight:bold;">Update Billing →</a>
            </div>`,
          });
        }
        break;
      }

      case "invoice.payment_succeeded": {
        const invoice = event.data.object as any;
        const subId = invoice.subscription;
        if (!subId) break;
        const sub = await prisma.subscription.findFirst({ where: { stripeSubscriptionId: subId } });
        if (sub) {
          await prisma.subscription.update({
            where: { id: sub.id },
            data: { status: "active", currentPeriodEnd: new Date(invoice.lines?.data?.[0]?.period?.end * 1000 || Date.now() + 30 * 24 * 60 * 60 * 1000) },
          });
        }
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as any;
        const existingSub = await prisma.subscription.findFirst({ where: { stripeSubscriptionId: subscription.id } });
        if (existingSub) {
          await prisma.subscription.update({
            where: { id: existingSub.id },
            data: { 
              status: subscription.status === "active" ? "active" : existingSub.status, 
              cancelAtPeriodEnd: subscription.cancel_at_period_end 
            },
          });
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as any;
        const existingSub = await prisma.subscription.findFirst({ where: { stripeSubscriptionId: subscription.id }, include: { user: true } });
        if (existingSub) {
          await prisma.subscription.update({
            where: { id: existingSub.id },
            data: { status: "canceled" },
          });

          // Send Cancellation Email
          await sendEmail({
            to: existingSub.user.email,
            subject: "We're sorry to see you go!",
            html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;background:#FFF7ED;border-radius:16px;">
              <h1 style="color:#D97706;">Subscription Canceled</h1>
              <p>Your subscription to Main Street Content Machine has been canceled.</p>
              <p>We've loved helping your business grow. If you ever need a marketing boost in the future, we'll be right here on Main Street.</p>
            </div>`,
          });
        }
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook handler error:", error);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
