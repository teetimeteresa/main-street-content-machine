export default function AdminLoading() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl animate-pulse space-y-6">
        <div className="h-8 w-56 rounded-lg bg-gray-200" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="h-28 rounded-2xl bg-white ring-1 ring-gray-200" />
          ))}
        </div>
        <div className="h-80 rounded-2xl bg-white ring-1 ring-gray-200" />
      </div>
    </div>
  );
}
