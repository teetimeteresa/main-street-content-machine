import Link from 'next/link';

const steps = [
  {
    title: 'Tell Us Your Vibe',
    body: 'Fill out a quick onboarding form with your business type, goals, and voice.',
  },
  {
    title: 'We Build Your Machine',
    body: 'Our AI system creates captions, emails, reels, promos, and a monthly calendar built for your brand.',
  },
  {
    title: 'Download & Post',
    body: 'Log in, download your PDF/CSV kit, post with confidence, and get back to real business.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-brand-cream px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="animate-fade-up">
            <p className="mb-4 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
              Built for overwhelmed local businesses
            </p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
              You didn&apos;t open a business to become a content creator.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-charcoal sm:text-lg">
              We build your custom social + email marketing kit every month, so you can stop guessing what to post and start showing up consistently.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/free-generator"
                className="rounded-full bg-brand-terracotta px-7 py-3.5 text-center text-base font-bold text-white transition hover:-translate-y-0.5 hover:shadow-brand-soft"
              >
                Get My Free Post Ideas
              </Link>
              <Link
                href="/pricing"
                className="rounded-full border-2 border-brand-earth bg-white px-7 py-3.5 text-center text-base font-bold text-brand-earth transition hover:bg-brand-cream"
              >
                See Plans & Pricing
              </Link>
            </div>
          </div>

          <div className="animate-scale-in surface-card p-7 sm:p-9">
            <h2 className="text-lg font-bold text-brand-navy">What your monthly kit includes</h2>
            <ul className="mt-4 space-y-3 text-sm text-brand-charcoal">
              <li>30 social captions with hooks + CTAs</li>
              <li>10 short-form video ideas</li>
              <li>4 email newsletters + promo ideas</li>
              <li>Engagement questions and calendar prompts</li>
              <li>Downloadable PDF and CSV files</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-start">
          <div className="animate-fade-up">
            <h2 className="text-3xl font-bold leading-tight text-brand-navy sm:text-4xl">
              Social media is a full-time job. You already have one.
            </h2>
            <div className="mt-5 space-y-4 text-brand-charcoal sm:text-lg">
              <p>
                Most local business owners spend nights staring at a blank Instagram caption. Then they post something random and hope it works.
              </p>
              <p>
                Main Street Content Machine gives you strategic, human-sounding content that&apos;s ready to post and tailored to your brand.
              </p>
              <p className="font-bold text-brand-navy">Less guessing. More consistency. Better momentum.</p>
            </div>
          </div>

          <aside className="animate-scale-in rounded-brand border border-brand-amber/15 bg-brand-cream/60 p-6 shadow-brand-soft">
            <h3 className="text-base font-bold text-brand-navy">Your new weekly routine</h3>
            <ol className="mt-3 space-y-2 text-sm text-brand-charcoal">
              <li>✅ Download your kit</li>
              <li>✅ Pick a post from the calendar</li>
              <li>✅ Copy, paste, tweak, publish</li>
              <li>✅ Go back to running your business</li>
            </ol>
          </aside>
        </div>
      </section>

      <section className="bg-brand-cream/40 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-brand-navy sm:text-4xl">How it works</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <article key={step.title} className="surface-card animate-fade-up p-6" style={{ animationDelay: `${index * 80}ms` }}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-amber text-lg font-extrabold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold text-brand-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-charcoal">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-navy px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Stuck on what to post today?</h2>
          <p className="mt-4 text-base text-slate-200 sm:text-lg">
            Use our free tool to get 5 post ideas based on your business type and brand tone.
          </p>
          <Link
            href="/free-generator"
            className="mt-8 inline-block rounded-full bg-brand-amber px-8 py-3.5 text-base font-bold text-white transition hover:-translate-y-0.5 hover:bg-amber-500"
          >
            Send Me 5 Post Ideas
          </Link>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center animate-fade-up">
          <h2 className="text-3xl font-bold text-brand-navy sm:text-4xl">Stop stressing. Start posting.</h2>
          <p className="mt-4 text-brand-charcoal sm:text-lg">
            Join hundreds of business owners who finally have a marketing system they can stick with.
          </p>
          <Link
            href="/pricing"
            className="mt-8 inline-block rounded-full bg-brand-terracotta px-10 py-4 text-lg font-bold text-white shadow-brand-soft transition hover:bg-opacity-90"
          >
            Build My Content Machine
          </Link>
        </div>
      </section>
    </div>
  );
}
