'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

const businessTypes = [
  'Boutique',
  'Salon',
  'Coffee Shop',
  'Florist',
  'Optical Shop',
  'Gift Store',
  'Med Spa',
  'Bakery',
  'Photographer',
  'Retailer',
];

const tones = ['Funny', 'Warm', 'Professional', 'Luxury', 'Friendly', 'Bold', 'Simple'];

export default function FreeGenerator() {
  const [step, setStep] = useState(1);
  const [businessType, setBusinessType] = useState('');
  const [tone, setTone] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<string[]>([]);
  const [error, setError] = useState('');

  const disabledNext = useMemo(() => !businessType || !tone, [businessType, tone]);

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/leads/generate-free', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessType, tone, email }),
      });

      if (!response.ok) {
        throw new Error('Unable to generate ideas right now.');
      }

      const data = await response.json();
      if (Array.isArray(data.ideas) && data.ideas.length > 0) {
        setIdeas(data.ideas.slice(0, 5));
        setStep(3);
      } else {
        throw new Error('We could not generate ideas. Please try again.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream/40 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <div className="surface-card p-6 sm:p-10">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-charcoal">
              Step {step} of 3
            </p>
            <div className="mt-3 h-2 rounded-full bg-amber-100">
              <div className="h-full rounded-full bg-brand-amber transition-all" style={{ width: `${(step / 3) * 100}%` }} />
            </div>
          </div>

          {step === 1 && (
            <div className="animate-fade-up space-y-8">
              <header className="text-center">
                <h1 className="text-3xl font-extrabold text-brand-navy sm:text-4xl">What Should I Post Today?</h1>
                <p className="mt-3 text-brand-charcoal">
                  Pick your business type and tone, then we&apos;ll generate 5 ideas you can use this week.
                </p>
              </header>

              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-wider text-brand-navy">Business type</p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {businessTypes.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setBusinessType(type)}
                      className={`rounded-xl border-2 px-3 py-2.5 text-sm font-medium transition ${
                        businessType === type
                          ? 'border-brand-terracotta bg-brand-cream text-brand-terracotta'
                          : 'border-amber-100 bg-amber-50/50 text-brand-charcoal hover:border-brand-amber/50'
                      }`}
                      aria-pressed={businessType === type}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-sm font-bold uppercase tracking-wider text-brand-navy">Brand tone</p>
                <div className="flex flex-wrap gap-2.5">
                  {tones.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTone(item)}
                      className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition ${
                        tone === item
                          ? 'border-brand-terracotta bg-brand-cream text-brand-terracotta'
                          : 'border-amber-100 bg-amber-50/50 text-brand-charcoal hover:border-brand-amber/50'
                      }`}
                      aria-pressed={tone === item}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <button
                disabled={disabledNext}
                onClick={() => setStep(2)}
                className="w-full rounded-full bg-brand-terracotta px-5 py-3.5 text-base font-bold text-white transition hover:bg-opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-up space-y-6">
              <header className="text-center">
                <h2 className="text-3xl font-bold text-brand-navy">Where should we send your ideas?</h2>
                <p className="mt-2 text-brand-charcoal">
                  You&apos;ll get 5 ideas for your {businessType} in a {tone.toLowerCase()} tone.
                </p>
              </header>

              <form className="space-y-5" onSubmit={handleGenerate} noValidate>
                <div>
                  <label htmlFor="lead-email" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Business email
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    placeholder="you@yourbusiness.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3.5 text-base transition focus:border-brand-amber"
                  />
                </div>

                {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-terracotta px-5 py-3.5 text-base font-bold text-white transition hover:bg-opacity-90 disabled:opacity-80"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-[3px] border-white/40 border-t-white" />
                      Generating ideas...
                    </>
                  ) : (
                    'Send Me My 5 Ideas'
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full rounded-full border border-amber-200 px-5 py-3 text-sm font-semibold text-brand-charcoal hover:bg-amber-50"
                >
                  Back
                </button>
              </form>
            </div>
          )}

          {step === 3 && (
            <div className="animate-scale-in space-y-6">
              <header className="text-center">
                <p className="mx-auto mb-3 inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-700">
                  Ideas delivered
                </p>
                <h2 className="text-3xl font-bold text-brand-navy">Your 5 ideas are ready</h2>
                <p className="mt-2 text-sm text-brand-charcoal">We also emailed a copy to {email}.</p>
              </header>

              <div className="space-y-3" aria-live="polite">
                {ideas.map((idea, index) => (
                  <article key={`${idea}-${index}`} className="rounded-xl border border-brand-amber/20 bg-brand-cream/50 p-4">
                    <p className="text-sm font-bold text-brand-terracotta">Idea {index + 1}</p>
                    <p className="mt-1 leading-relaxed text-brand-navy">{idea}</p>
                  </article>
                ))}
              </div>

              <div className="rounded-xl border border-amber-100 bg-white p-5 text-center">
                <h3 className="text-lg font-bold text-brand-navy">Want a full month done for you?</h3>
                <p className="mt-2 text-sm text-brand-charcoal">
                  Get captions, reels, emails, and a calendar you can post from immediately.
                </p>
                <Link
                  href="/pricing"
                  className="mt-4 inline-block rounded-full bg-brand-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-charcoal"
                >
                  See Plans
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
