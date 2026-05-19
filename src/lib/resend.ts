import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY;

export const resend = resendApiKey ? new Resend(resendApiKey) : null;

const fromEmail = process.env.RESEND_FROM_EMAIL || "hello@mainstreetcontentmachine.com";

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  if (!resend) {
    console.log(`[EMAIL MOCK] To: ${to} | Subject: ${subject}`);
    return { id: "mock-id", mocked: true };
  }

  return resend.emails.send({
    from: `Main Street Content Machine <${fromEmail}>`,
    to: [to],
    subject,
    html,
    text: text || html.replace(/<[^>]*>/g, ''),
  });
}
