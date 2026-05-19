import Link from 'next/link';

const kitSummary = [
  { label: 'Captions', count: '30' },
  { label: 'Video Ideas', count: '10' },
  { label: 'Emails', count: '4' },
  { label: 'Engagement Posts', count: '10' },
  { label: 'Promo Posts', count: '4' },
  { label: 'Hashtags', count: '10' },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-cream-50">
      <header className="border-b border-amber-100 bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span aria-hidden>🏪</span>
            <p className="font-bold text-navy-900">Main Street Content Machine</p>
          </div>
          <div className="flex items-center justify-between gap-4 text-sm sm:justify-end">
            <span className="truncate text-navy-500">hello@mybusiness.com</span>
            <Link href="/" className="font-semibold text-navy-600 transition hover:text-amber-600">
              Log out
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Your dashboard</h1>

        <section className="mt-6 rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-navy-900">Monthly Content Machine</h2>
              <p className="text-sm text-navy-500">Active · Next billing: June 19, 2026</p>
            </div>
            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">Active</span>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-bold text-navy-900">May 2026 Content Kit</h2>
            <div className="flex flex-wrap gap-2">
              <button className="rounded-full bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-700">
                Download PDF
              </button>
              <button className="rounded-full border border-amber-200 px-4 py-2 text-sm font-semibold text-navy-700 transition hover:border-amber-400">
                Download CSV
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
            {kitSummary.map((item) => (
              <article key={item.label} className="rounded-xl border border-amber-100 bg-cream-50 p-4">
                <p className="text-2xl font-extrabold text-amber-600">{item.count}</p>
                <p className="text-sm text-navy-600">{item.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-navy-900">Sample caption of the week</h2>
          <article className="mt-4 rounded-xl border border-amber-100 bg-cream-50 p-5 text-sm leading-relaxed text-navy-700">
            <p>
              <strong className="text-amber-700">Hook:</strong> 3 things nobody tells you about running a small business...
            </p>
            <p className="mt-3">
              Spoiler: none of them involve becoming a full-time content creator. But here we are, making it work anyway.
            </p>
            <p className="mt-3">
              <strong className="text-amber-700">CTA:</strong> Drop a 🖐 if this is your life this week.
            </p>
            <p className="mt-2">
              <strong className="text-amber-700">Visual:</strong> You behind the counter, in your studio, or prepping an order.
            </p>
            <p className="mt-2">
              <strong className="text-amber-700">Best platform:</strong> Instagram + Facebook
            </p>
          </article>
        </section>
      </div>
    </div>
  );
}
