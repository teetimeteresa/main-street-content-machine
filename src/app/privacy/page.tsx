export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cream-50 px-4 py-12 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl rounded-2xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold text-navy-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-navy-500">Last updated: May 19, 2026</p>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-navy-600">
          <p>
            Main Street Content Machine is committed to protecting your privacy. This policy explains what information we collect and how we use it.
          </p>
          <h2 className="text-lg font-bold text-navy-900">Information we collect</h2>
          <p>We collect account details, onboarding responses, and payment-related metadata needed to deliver your content kits.</p>
          <h2 className="text-lg font-bold text-navy-900">How we use data</h2>
          <p>We use your information to personalize content, process billing, send service emails, and improve product quality.</p>
          <h2 className="text-lg font-bold text-navy-900">Third-party providers</h2>
          <p>We rely on trusted providers such as Stripe for billing, Resend for email, and OpenAI for content generation.</p>
          <h2 className="text-lg font-bold text-navy-900">Your rights</h2>
          <p>You may request access, correction, or deletion of your data by emailing hello@mainstreetcontentmachine.com.</p>
        </div>
      </article>
    </div>
  );
}
