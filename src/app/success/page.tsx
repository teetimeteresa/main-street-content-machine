import Link from 'next/link';

export default function SuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream-50 px-4 py-10">
      <div className="animate-scale-in w-full max-w-xl text-center">
        <p className="text-6xl" aria-hidden>
          🎉
        </p>
        <h1 className="mt-4 text-3xl font-extrabold text-navy-900 sm:text-4xl">Payment successful</h1>
        <p className="mt-3 text-base text-navy-600 sm:text-lg">
          Welcome to Main Street Content Machine. Let&apos;s personalize your first kit.
        </p>

        <section className="mt-8 rounded-2xl border border-amber-100 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-navy-900">Next step: onboarding form</h2>
          <p className="mt-2 text-sm leading-relaxed text-navy-500">
            Share your business details, tone, offers, and goals. It takes about five minutes and helps us generate content that actually sounds like your brand.
          </p>
          <Link
            href="/onboarding"
            className="mt-6 inline-block rounded-full bg-amber-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-amber-700"
          >
            Start onboarding
          </Link>
        </section>

        <p className="mt-6 text-sm text-navy-400">A confirmation email is on its way to your inbox.</p>
      </div>
    </div>
  );
}
