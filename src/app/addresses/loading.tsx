export default function AddressesLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-3xl px-4 py-6 md:px-8 md:py-10">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="mb-2 h-7 w-36 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
            <div className="h-3 w-48 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          </div>
          <div className="h-9 w-24 animate-pulse rounded-full bg-[var(--g1-badge-bg)]" />
        </div>

        {/* Address cards */}
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                    {i === 0 && (
                      <div className="h-5 w-16 animate-pulse rounded-full bg-[#c8a97e]/20" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="h-2.5 w-32 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                    <div className="h-2.5 w-40 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                    <div className="h-2.5 w-36 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="h-8 w-8 animate-pulse rounded-lg bg-[var(--g1-badge-bg)]" />
                  <div className="h-8 w-8 animate-pulse rounded-lg bg-[var(--g1-badge-bg)]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add address button */}
        <div className="mt-8 h-12 w-full animate-pulse rounded-2xl bg-[var(--g1-badge-bg)]" />
      </div>
    </div>
  );
}
