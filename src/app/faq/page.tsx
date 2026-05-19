import Link from 'next/link';

const faqs = [
  {
    q: 'What exactly is Main Street Content Machine?',
    a: 'We generate monthly social media and email kits personalized to your business so you always know what to post.',
  },
  {
    q: 'Is this generic AI content?',
    a: 'No. Your onboarding answers shape the voice, offers, and messaging, so your kit sounds like your business.',
  },
  {
    q: 'Do I need to be tech-savvy?',
    a: 'Nope. If you can open email and click download, you can use this comfortably.',
  },
  {
    q: 'Can I edit what you generate?',
    a: 'Absolutely. Think of it as a 90% head start that you can tweak with local details and photos.',
  },
  {
    q: 'When do I get monthly content?',
    a: 'New kits are generated on the 1st of each month and available in your dashboard.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Cancel from your dashboard and keep access until your current billing period ends.',
  },
];

export default function FAQ() {
  return (
    <div className="min-h-screen bg-brand-cream/40 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <header className="text-center animate-fade-up">
          <h1 className="text-4xl font-extrabold text-brand-navy">Frequently asked questions</h1>
          <p className="mt-3 text-brand-charcoal">Everything you need to know before you hand off your monthly content planning.</p>
        </header>

        <div className="mt-8 space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.q}
              className="animate-fade-up rounded-xl border border-amber-100 bg-white p-5 shadow-sm open:ring-2 open:ring-amber-200/60"
              style={{ animationDelay: `${index * 45}ms` }}
            >
              <summary className="cursor-pointer list-none pr-8 text-lg font-bold text-brand-navy marker:hidden">
                {faq.q}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-brand-charcoal">{faq.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-brand-navy p-8 text-center text-white">
          <h2 className="text-2xl font-bold">Still have questions?</h2>
          <p className="mt-2 text-sm text-slate-200">We are happy to help you pick the best starting plan.</p>
          <Link
            href="/contact"
            className="mt-5 inline-block rounded-full bg-brand-amber px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-500"
          >
            Contact support
          </Link>
        </div>
      </div>
    </div>
  );
}
