export default function GlobalLoading() {
  return (
    <div className="min-h-[55vh] px-4 py-16">
      <div className="mx-auto max-w-5xl animate-pulse space-y-4">
        <div className="h-8 w-2/3 rounded-xl bg-amber-100" />
        <div className="h-4 w-full rounded-lg bg-amber-50" />
        <div className="h-4 w-5/6 rounded-lg bg-amber-50" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="h-40 rounded-2xl bg-white shadow-sm ring-1 ring-amber-100" />
          ))}
        </div>
      </div>
    </div>
  );
}
