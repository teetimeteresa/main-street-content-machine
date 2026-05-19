import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateWithAI } from "@/lib/openai";
import { sendEmail } from "@/lib/resend";

export async function POST(req: NextRequest) {
  try {
    const { email, businessType, tone } = await req.json();
    if (!email || !businessType || !tone) {
      return NextResponse.json({ error: "Email, business type, and tone are required" }, { status: 400 });
    }

    // Save lead
    const lead = await prisma.lead.upsert({
      where: { email },
      update: { businessType, tone, leadMagnet: "free-ideas", emailSequenceStep: 1 },
      create: { email, businessType, tone, leadMagnet: "free-ideas", emailSequenceStep: 1 },
    });

    // Generate ideas
    const prompt = `Generate 5 social media post ideas for a ${businessType} business with a ${tone} tone.
For each idea include: a hook, 1-2 sentences of body, a call to action, and an image suggestion.
Format each as: "Idea N: **Hook** — Body. CTA: ... 📸 Image: ..."`;

    const content = await generateWithAI({ prompt });

    // Send email
    await sendEmail({
      to: email,
      subject: "🎉 Your 5 Free Post Ideas Are Here!",
      html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px;background:#FFF7ED;border-radius:16px;">
        <h1 style="color:#D97706;">Your 5 Post Ideas for This Week</h1>
        <p style="color:#1E293B;">Hey there! Here are 5 post ideas tailored for your ${businessType} business.</p>
        <div style="background:white;padding:20px;border-radius:12px;border:1px solid #FED7AA;white-space:pre-wrap;">${content}</div>
        <p style="color:#64748B;margin-top:20px;">Want a full month of content like this? <a href="${process.env.NEXT_PUBLIC_APP_URL}/pricing" style="color:#D97706;font-weight:bold;">Check out our plans →</a></p>
      </div>`,
    });

    // Log email
    await prisma.emailLog.create({
      data: { leadId: lead.id, email, type: "free-ideas", status: "sent" },
    });

    return NextResponse.json({ success: true, ideas: content });
  } catch (error) {
    console.error("Free ideas error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
