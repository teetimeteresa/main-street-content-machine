import { prisma } from "./prisma";
import { sendEmail } from "./resend";
import { generateWithAI } from "./openai";

export async function sendSequenceEmail(lead: any) {
  const step = lead.emailSequenceStep;
  let subject = "";
  let body = "";

  // Email content based on step
  switch (step) {
    case 1: // Email 2: The Struggle
      subject = "Why posting feels impossible (and what actually works)";
      body = `Hi ${lead.email.split('@')[0]},<br><br>Be honest: how many times have you sat down to write a caption, only to get distracted by a customer, a delivery, or a phone call?<br><br>By the time you get back to it, the "vibe" is gone and you just end up ghosting your followers for another week.<br><br>Consistency is the #1 thing social media algorithms crave, but it's the #1 thing small business owners lack time for. <br><br>Tomorrow, I'm going to show you how to get 30 days of consistency in about 5 minutes.<br><br>Best,<br>The Main Street Content Machine Team`;
      break;
    case 2: // Email 3: The Offer
      subject = "Meet the Content Rescue Kit";
      body = `Hi ${lead.email.split('@')[0]},<br><br>If those 5 ideas were helpful, imagine having 30 of them. Plus emails. Plus reel scripts. Plus a calendar.<br><br>Our <b>Content Rescue Kit</b> is a one-time injection of marketing energy for your business. For $497, we build your entire next month of marketing based on *your* specific brand voice.<br><br>No more guessing. No more blinking cursors.<br><br><a href="${process.env.NEXT_PUBLIC_APP_URL}/pricing">Check out the Rescue Kit</a><br><br>Cheers,<br>The Main Street Content Machine Team`;
      break;
    case 3: // Email 4: The Proof
      subject = "Real captions that get comments";
      body = `Hi ${lead.email.split('@')[0]},<br><br>What makes a "good" caption? It's not about being fancy. It's about being human.<br><br>Here is an example of a caption we generated for a local florist last week:<br>"POV: You forgot your anniversary. 🌹 Don't worry, we didn't. Swing by and grab the 'I'm Sorry' bouquet before she gets home. We won't tell."<br><br>Simple. Witty. Effective.<br><br>Our monthly members get 30 of these every single month.<br><br><a href="${process.env.NEXT_PUBLIC_APP_URL}/pricing">See the Monthly Plans</a><br><br>Talk soon,<br>The Main Street Content Machine Team`;
      break;
    case 4: // Email 5: The Final CTA
      subject = "Last call to stop stressing about content";
      body = `Hi ${lead.email.split('@')[0]},<br><br>You can keep struggling with content-creator-guilt... or you can put your marketing on autopilot.<br><br>For less than the price of a few lattes a week, the <b>Monthly Content Machine</b> handles the "what to say" so you can focus on the "who to serve."<br><br>Ready to reclaim your time?<br><br><a href="${process.env.NEXT_PUBLIC_APP_URL}/pricing">Join the Machine</a><br><br>See you on the inside,<br>The Main Street Content Machine Team`;
      break;
  }

  if (subject && body) {
    await sendEmail({
      to: lead.email,
      subject,
      html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;background:#FFF7ED;border-radius:16px;color:#1E293B;">
        ${body}
      </div>`,
    });

    await prisma.emailLog.create({
      data: {
        leadId: lead.id,
        email: lead.email,
        type: `sequence-step-${step + 1}`,
        status: "sent",
      },
    });

    await prisma.lead.update({
      where: { id: lead.id },
      data: { emailSequenceStep: step + 1 },
    });
  }
}

export async function generateKit(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { onboarding: true, subscriptions: true, purchases: true },
  });

  if (!user || !user.onboarding) return;

  const o = user.onboarding;
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const subscription = user.subscriptions[0];
  const purchase = user.purchases[0];
  const plan = subscription?.plan || purchase?.product || "monthly";
  const isGrowth = plan === "growth" || plan === "premium";

  const prompt = `Create a complete monthly content kit for a ${o.businessType} business named "${o.businessName}" in ${o.city || "their town"}.
Brand Tone: ${o.brandTone}
Target Customer: ${o.targetCustomer}
Products: ${o.productsServices}
Goal: ${o.monthlyGoal}

Plan Tier: ${plan}
${isGrowth ? 'Include EXTRA content: 10 extra captions, 5 extra Reel scripts, 2 promotional campaigns, 1 customer appreciation campaign, 1 sales email sequence.' : ''}

Format as JSON with keys: captions, videoIdeas, emails, engagementPosts, promotionalPosts, behindScenes, appreciationPosts, seasonalPosts, calendar, hashtags, canvaPrompts.`;

  const kitData = await generateWithAI({ prompt, maxTokens: 4000 });

  const kit = await prisma.contentKit.create({
    data: {
      userId,
      month,
      year,
      plan,
      status: "ready",
      kitData,
      generatedAt: new Date(),
    },
  });

  await sendEmail({
    to: user.email,
    subject: `✨ Your ${now.toLocaleString('default', { month: 'long' })} Content Kit is Ready!`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;background:#FFF7ED;border-radius:16px;">
      <h1 style="color:#D97706;">It's Here! 🎉</h1>
      <p>Your personalized content kit for ${o.businessName} is ready.</p>
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" style="display:inline-block;background:#D97706;color:white;padding:12px 24px;border-radius:50px;text-decoration:none;font-weight:bold;">View Kit →</a>
    </div>`,
  });

  return kit;
}

export async function generateInternalMarketing(weekStart: Date) {
  const prompt = `Generate a week of marketing content for "Main Street Content Machine" itself.
We sell automated content kits to overwhelmed small business owners.
Target audience: Boutique owners, florists, salon owners who "hate social media" and "never know what to post".

Generate:
- 5 Facebook posts
- 5 LinkedIn posts
- 5 Pinterest pin titles/descriptions
- 3 blog post drafts
- 3 short video scripts
- 1 email newsletter

Format as a clear readable text.`;

  const content = await generateWithAI({ prompt, maxTokens: 4000 });

  await prisma.marketingContent.create({
    data: {
      weekStart,
      contentType: "weekly-bundle",
      title: `Marketing Bundle - Week of ${weekStart.toLocaleDateString()}`,
      content,
    },
  });
}
