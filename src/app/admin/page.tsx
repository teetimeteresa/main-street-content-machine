import Link from 'next/link';

const stats = [
  { label: 'Total Users', value: '0', change: '+0 this week' },
  { label: 'Paid Customers', value: '0', change: '+0 this month' },
  { label: 'Monthly Recurring Revenue', value: '$0', change: 'MRR' },
  { label: 'One-time Sales', value: '$0', change: 'total' },
  { label: 'Canceled Subscriptions', value: '0', change: 'lifetime' },
  { label: 'Leads Collected', value: '0', change: 'all time' },
  { label: 'Conversion Rate', value: '0%', change: 'lead → paid' },
  { label: 'Content Kits Generated', value: '0', change: 'total' },
  { label: 'Failed Payments', value: '0', change: 'this month' },
];

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-navy-900 px-4 py-4 text-white sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-bold">🏪 Admin · Main Street Content Machine</p>
          <Link href="/" className="text-sm text-navy-300 transition hover:text-white">
            View site
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Admin dashboard</h1>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((item, index) => (
            <article
              key={item.label}
              className="animate-fade-up rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              style={{ animationDelay: `${index * 55}ms` }}
            >
              <p className="text-2xl font-extrabold text-navy-900">{item.value}</p>
              <p className="text-sm text-navy-500">{item.label}</p>
              <p className="mt-1 text-xs text-gray-400">{item.change}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <header className="border-b border-gray-100 px-6 py-4">
            <h2 className="font-bold text-navy-900">Recent customers</h2>
          </header>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-navy-600">
                <tr>
                  {['Email', 'Plan', 'Status', 'Joined', 'Actions'].map((heading) => (
                    <th key={heading} className="px-6 py-3 font-semibold">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-6 py-5 text-gray-500" colSpan={5}>
                    No customers yet. Launch to start collecting live data.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-navy-900">Quick actions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="rounded-full bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-700">
              Regenerate customer kit
            </button>
            <button className="rounded-full border border-amber-200 px-4 py-2 text-sm font-semibold text-navy-700 transition hover:border-amber-400">
              View onboarding answers
            </button>
            <button className="rounded-full border border-amber-200 px-4 py-2 text-sm font-semibold text-navy-700 transition hover:border-amber-400">
              Generate marketing content
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
