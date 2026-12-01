export default function HelpLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-4xl px-4 py-6 md:px-8 md:py-10">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 h-10 w-10 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
          <div className="mx-auto mb-2 h-7 w-40 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          <div className="mx-auto h-3 w-60 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
        </div>

        {/* Category tabs */}
        <div className="mb-8 flex justify-center gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-9 w-24 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
          ))}
        </div>

        {/* FAQ accordion */}
        <div className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-5"
            >
              <div className="flex items-center justify-between">
                <div className="h-3.5 w-64 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                <div className="h-4 w-4 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
