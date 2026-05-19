'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

type FormState = {
  businessName: string;
  businessType: string;
  website: string;
  city: string;
  targetCustomer: string;
  productsServices: string;
  currentOffers: string;
  brandTone: string;
  neverSay: string;
  monthlyGoal: string;
  socialPlatforms: string;
  upcomingEvents: string;
  favoriteWords: string;
  competitors: string;
  story: string;
};

const toneOptions = ['Funny', 'Warm', 'Professional', 'Luxury', 'Friendly', 'Bold', 'Faith-friendly', 'Simple'];

const goalOptions = [
  'More foot traffic',
  'More online sales',
  'More appointments',
  'More engagement',
  'More email subscribers',
];

const initialState: FormState = {
  businessName: '',
  businessType: '',
  website: '',
  city: '',
  targetCustomer: '',
  productsServices: '',
  currentOffers: '',
  brandTone: '',
  neverSay: '',
  monthlyGoal: goalOptions[0],
  socialPlatforms: '',
  upcomingEvents: '',
  favoriteWords: '',
  competitors: '',
  story: '',
};

const requiredByStep: Array<Array<keyof FormState>> = [
  ['businessName', 'businessType', 'city'],
  ['targetCustomer', 'productsServices', 'socialPlatforms'],
  ['brandTone', 'monthlyGoal'],
  [],
];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const progress = (step / 4) * 100;

  const stepHasRequiredValues = useMemo(() => {
    const required = requiredByStep[step - 1];
    return required.every((field) => formData[field].trim().length > 0);
  }, [formData, step]);

  const updateField = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (!stepHasRequiredValues) {
      setError('Please complete the required fields before continuing.');
      return;
    }

    setError('');
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const prevStep = () => {
    setError('');
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Unable to save onboarding details right now.');
      }

      router.push('/dashboard?firstTime=true');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream/40 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="surface-card p-6 sm:p-10">
          <header className="mb-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-charcoal">Step {step} of 4</p>
            <h1 className="mt-2 text-3xl font-extrabold text-brand-navy">Tell us your vibe</h1>
            <p className="mt-2 text-sm text-brand-charcoal">
              These answers help us generate monthly content that sounds like your business.
            </p>
            <div className="mt-4 h-2 rounded-full bg-amber-100">
              <div className="h-full rounded-full bg-brand-amber transition-all" style={{ width: `${progress}%` }} />
            </div>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <section className="animate-fade-up space-y-5" aria-labelledby="step1">
                <h2 id="step1" className="text-xl font-bold text-brand-navy">
                  The basics
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="businessName" className="mb-2 block text-sm font-semibold text-brand-navy">
                      Business name *
                    </label>
                    <input
                      id="businessName"
                      value={formData.businessName}
                      onChange={(e) => updateField('businessName', e.target.value)}
                      className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="businessType" className="mb-2 block text-sm font-semibold text-brand-navy">
                      Business type *
                    </label>
                    <input
                      id="businessType"
                      value={formData.businessType}
                      onChange={(e) => updateField('businessType', e.target.value)}
                      placeholder="Boutique, salon, bakery..."
                      className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="website" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Website
                  </label>
                  <input
                    id="website"
                    type="url"
                    value={formData.website}
                    onChange={(e) => updateField('website', e.target.value)}
                    placeholder="https://"
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                  />
                </div>

                <div>
                  <label htmlFor="city" className="mb-2 block text-sm font-semibold text-brand-navy">
                    City / state *
                  </label>
                  <input
                    id="city"
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                    required
                  />
                </div>
              </section>
            )}

            {step === 2 && (
              <section className="animate-fade-up space-y-5" aria-labelledby="step2">
                <h2 id="step2" className="text-xl font-bold text-brand-navy">
                  Customers, offers & platforms
                </h2>

                <div>
                  <label htmlFor="targetCustomer" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Target customer *
                  </label>
                  <textarea
                    id="targetCustomer"
                    rows={3}
                    value={formData.targetCustomer}
                    onChange={(e) => updateField('targetCustomer', e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="productsServices" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Products / services sold *
                  </label>
                  <textarea
                    id="productsServices"
                    rows={3}
                    value={formData.productsServices}
                    onChange={(e) => updateField('productsServices', e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="currentOffers" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Current offers or promotions
                  </label>
                  <input
                    id="currentOffers"
                    value={formData.currentOffers}
                    onChange={(e) => updateField('currentOffers', e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                  />
                </div>

                <div>
                  <label htmlFor="socialPlatforms" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Social platforms you use *
                  </label>
                  <input
                    id="socialPlatforms"
                    value={formData.socialPlatforms}
                    onChange={(e) => updateField('socialPlatforms', e.target.value)}
                    placeholder="Instagram, Facebook, TikTok"
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="upcomingEvents" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Upcoming events or holidays
                  </label>
                  <textarea
                    id="upcomingEvents"
                    rows={2}
                    value={formData.upcomingEvents}
                    onChange={(e) => updateField('upcomingEvents', e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                  />
                </div>
              </section>
            )}

            {step === 3 && (
              <section className="animate-fade-up space-y-5" aria-labelledby="step3">
                <h2 id="step3" className="text-xl font-bold text-brand-navy">
                  Voice, positioning & goals
                </h2>

                <div>
                  <p className="mb-2 block text-sm font-semibold text-brand-navy">Brand tone *</p>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {toneOptions.map((tone) => (
                      <button
                        type="button"
                        key={tone}
                        onClick={() => updateField('brandTone', tone)}
                        className={`rounded-xl border-2 px-3 py-2 text-sm font-medium transition ${
                          formData.brandTone === tone
                            ? 'border-brand-terracotta bg-brand-cream text-brand-terracotta'
                            : 'border-amber-100 hover:border-brand-amber/50'
                        }`}
                      >
                        {tone}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="neverSay" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Things you never want to say
                  </label>
                  <input
                    id="neverSay"
                    value={formData.neverSay}
                    onChange={(e) => updateField('neverSay', e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                  />
                </div>

                <div>
                  <label htmlFor="monthlyGoal" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Monthly goal *
                  </label>
                  <select
                    id="monthlyGoal"
                    value={formData.monthlyGoal}
                    onChange={(e) => updateField('monthlyGoal', e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 bg-white px-4 py-3"
                  >
                    {goalOptions.map((goal) => (
                      <option key={goal}>{goal}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="favoriteWords" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Favorite words or phrases
                  </label>
                  <input
                    id="favoriteWords"
                    value={formData.favoriteWords}
                    onChange={(e) => updateField('favoriteWords', e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                  />
                </div>

                <div>
                  <label htmlFor="competitors" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Competitors or inspiration accounts
                  </label>
                  <textarea
                    id="competitors"
                    rows={2}
                    value={formData.competitors}
                    onChange={(e) => updateField('competitors', e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                  />
                </div>

                <div>
                  <label htmlFor="story" className="mb-2 block text-sm font-semibold text-brand-navy">
                    Any special story behind your business?
                  </label>
                  <textarea
                    id="story"
                    rows={3}
                    value={formData.story}
                    onChange={(e) => updateField('story', e.target.value)}
                    className="w-full rounded-xl border-2 border-amber-100 px-4 py-3"
                  />
                </div>
              </section>
            )}

            {step === 4 && (
              <section className="animate-scale-in space-y-5" aria-labelledby="step4">
                <h2 id="step4" className="text-xl font-bold text-brand-navy">
                  Review & submit
                </h2>
                <p className="text-sm text-brand-charcoal">
                  Looks good? Submit this form and we&apos;ll start generating your personalized content kit.
                </p>

                <div className="grid gap-3 rounded-xl border border-amber-100 bg-amber-50/40 p-4 text-sm text-brand-charcoal sm:grid-cols-2">
                  <p>
                    <strong className="text-brand-navy">Business:</strong> {formData.businessName || '—'}
                  </p>
                  <p>
                    <strong className="text-brand-navy">Type:</strong> {formData.businessType || '—'}
                  </p>
                  <p>
                    <strong className="text-brand-navy">Location:</strong> {formData.city || '—'}
                  </p>
                  <p>
                    <strong className="text-brand-navy">Tone:</strong> {formData.brandTone || '—'}
                  </p>
                  <p className="sm:col-span-2">
                    <strong className="text-brand-navy">Goal:</strong> {formData.monthlyGoal}
                  </p>
                </div>
              </section>
            )}

            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={prevStep}
                disabled={step === 1 || loading}
                className="rounded-full border border-amber-200 px-6 py-3 text-sm font-semibold text-brand-charcoal disabled:cursor-not-allowed disabled:opacity-50"
              >
                Back
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="rounded-full bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-charcoal"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-terracotta px-6 py-3 text-sm font-semibold text-white transition hover:bg-opacity-90 disabled:opacity-70"
                >
                  {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : null}
                  {loading ? 'Saving...' : 'Finish & Build My Machine'}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
