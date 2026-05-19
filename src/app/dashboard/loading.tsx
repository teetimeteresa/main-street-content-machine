export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-cream-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl animate-pulse space-y-6">
        <div className="h-8 w-64 rounded-lg bg-amber-100" />
        <div className="h-28 rounded-2xl bg-white ring-1 ring-amber-100" />
        <div className="h-60 rounded-2xl bg-white ring-1 ring-amber-100" />
        <div className="h-40 rounded-2xl bg-white ring-1 ring-amber-100" />
      </div>
    </div>
  );
}
