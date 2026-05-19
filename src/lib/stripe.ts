const stripeKey = process.env.STRIPE_SECRET_KEY || process.env.STRIPE_API_KEY;

export function getStripe() {
  if (!stripeKey) {
    console.log("[STRIPE MOCK] No Stripe key configured — running in mock mode");
    return null;
  }
  const Stripe = require('stripe');
  return new Stripe(stripeKey, {
    apiVersion: '2023-10-16' as any,
    appInfo: { name: 'Main Street Content Machine', version: '0.1.0' },
  });
}

export const stripe = getStripe();

export async function createCheckoutSession({ userId, email, priceId, successUrl, cancelUrl, mode = "payment" }: {
  userId: string; email: string; priceId: string; successUrl: string; cancelUrl: string; mode?: "payment" | "subscription";
}) {
  if (!stripe) {
    console.log(`[STRIPE MOCK] Checkout session for ${email} — ${priceId}`);
    return { id: "mock_session_" + Date.now(), url: successUrl };
  }
  return stripe.checkout.sessions.create({
    customer_email: email, mode,
    line_items: [{ price: priceId, quantity: 1 }],
    client_reference_id: userId,
    metadata: { userId },
    success_url: successUrl, cancel_url: cancelUrl,
    ...(mode === "subscription" && { subscription_data: { metadata: { userId } } }),
  });
}

export const PRICE_IDS = {
  contentRescue: process.env.STRIPE_PRICE_CONTENT_RESCUE || "price_mock_rescue",
  monthlyMachine: process.env.STRIPE_PRICE_MONTHLY_MACHINE || "price_mock_monthly",
  premiumGrowth: process.env.STRIPE_PRICE_PREMIUM_GROWTH || "price_mock_premium",
} as const;
