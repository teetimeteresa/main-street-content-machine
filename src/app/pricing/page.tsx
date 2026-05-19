import Link from 'next/link';

const plans = [
  {
    name: 'Content Rescue Kit',
    price: '$497',
    interval: 'one-time',
    headline: 'The emergency reset button',
    description:
      'Perfect when you need a full month of content immediately and want a one-time purchase.',
    features: [
      '30 social captions',
      '10 reel + video ideas',
      '4 ready-to-send emails',
      '4 promo campaign ideas',
      '10 engagement questions',
      'Simple 30-day content calendar',
      '5 Canva graphic prompts',
    ],
    cta: 'Get Rescued',
    href: '/login?redirect=/checkout/rescue-kit',
    highlight: false,
  },
  {
    name: 'Monthly Content Machine',
    price: '$197',
    interval: 'per month',
    headline: 'Your marketing handled, every month',
    description:
      'For businesses that want consistency and recurring monthly kits without reinventing the wheel.',
    features: [
      '30 fresh captions monthly',
      '8 reel ideas + scripts',
      '4 monthly email newsletters',
      '1 promotional campaign idea',
      'Seasonal + holiday hooks',
      'Engagement prompts + content calendar',
      'Downloadable PDF + CSV',
    ],
    cta: 'Start Monthly Plan',
    href: '/login?redirect=/checkout/monthly',
    highlight: true,
  },
  {
    name: 'Main Street Growth Kit',
    price: '$297',
    interval: 'per month',
    headline: 'For owners pushing for growth',
    description:
      'Everything in Monthly plus more output for teams that want extra campaigns and higher volume.',
    features: [
      'Everything in $197 plan',
      '10 extra captions (40 total)',
      '5 extra reel scripts',
      '2 additional promo campaigns',
      '1 customer appreciation campaign',
      '1 monthly email sales sequence',
    ],
    cta: 'Go Premium',
    href: '/login?redirect=/checkout/growth',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-brand-cream/40 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-3xl text-center animate-fade-up">
          <h1 className="text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
            Choose your level of marketing magic
          </h1>
          <p className="mt-4 text-base text-brand-charcoal sm:text-lg">
            No contracts. No hidden fees. Just better content for real Main Street businesses.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              className={`animate-fade-up flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm ${
                plan.highlight
                  ? 'border-brand-terracotta ring-2 ring-brand-terracotta/15 lg:-translate-y-2'
                  : 'border-amber-100'
              }`}
              style={{ animationDelay: `${index * 70}ms` }}
            >
              {plan.highlight && (
                <p className="bg-brand-terracotta py-2 text-center text-xs font-bold uppercase tracking-wider text-white">
                  Most Popular
                </p>
              )}

              <div className="p-6 sm:p-7">
                <h2 className="text-2xl font-bold text-brand-navy">{plan.name}</h2>
                <p className="mt-1 text-sm font-semibold text-brand-amber">{plan.headline}</p>
                <div className="mt-4 flex items-end gap-2">
                  <span className="text-4xl font-extrabold text-brand-navy">{plan.price}</span>
                  <span className="pb-1 text-sm text-brand-charcoal">{plan.interval}</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-brand-charcoal">{plan.description}</p>
                <Link
                  href={plan.href}
                  className={`mt-6 block rounded-full px-6 py-3 text-center text-sm font-bold transition ${
                    plan.highlight
                      ? 'bg-brand-terracotta text-white hover:bg-opacity-90'
                      : 'bg-brand-navy text-white hover:bg-navy-700'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>

              <div className="h-full border-t border-amber-100 bg-amber-50/40 p-6 sm:p-7">
                <h3 className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-charcoal">What&apos;s included</h3>
                <ul className="mt-4 space-y-3 text-sm text-brand-charcoal">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-brand-sage" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <section className="mx-auto mt-16 max-w-3xl rounded-2xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-bold text-brand-navy">Pricing FAQ</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-brand-charcoal">
            <p>
              <strong className="text-brand-navy">Can I switch plans later?</strong> Yes — upgrade or downgrade anytime from your dashboard.
            </p>
            <p>
              <strong className="text-brand-navy">What if I cancel?</strong> You keep access until your billing cycle ends, and then charges stop.
            </p>
            <p>
              <strong className="text-brand-navy">Any setup fees?</strong> Nope. You pay for the plan, complete onboarding, and we handle the rest.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
