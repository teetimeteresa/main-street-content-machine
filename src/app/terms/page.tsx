export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream-50 px-4 py-12 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-3xl rounded-2xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold text-navy-900">Terms of Service</h1>
        <p className="mt-2 text-sm text-navy-500">Last updated: May 19, 2026</p>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-navy-600">
          <p>
            By using Main Street Content Machine, you agree to these terms.
          </p>
          <h2 className="text-lg font-bold text-navy-900">Service description</h2>
          <p>We provide AI-assisted marketing content kits based on your onboarding details and selected plan.</p>
          <h2 className="text-lg font-bold text-navy-900">Billing & cancellation</h2>
          <p>Subscriptions are billed monthly. You may cancel any time, and cancellation takes effect at period end.</p>
          <h2 className="text-lg font-bold text-navy-900">Content use</h2>
          <p>You can edit and publish generated content for your own business. Reselling kits as a service is prohibited.</p>
          <h2 className="text-lg font-bold text-navy-900">Limitation of liability</h2>
          <p>Service is provided as-is. Please review generated content before publishing publicly.</p>
          <h2 className="text-lg font-bold text-navy-900">Contact</h2>
          <p>Questions? hello@mainstreetcontentmachine.com.</p>
        </div>
      </article>
    </div>
  );
}
