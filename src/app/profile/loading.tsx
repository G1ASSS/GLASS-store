export default function ProfileLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-2xl px-4 py-6 md:px-8 md:py-10">
        {/* Profile header */}
        <div className="mb-8 rounded-3xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-8">
          <div className="flex flex-col items-center gap-4">
            <div className="h-20 w-20 animate-pulse rounded-3xl bg-[var(--g1-badge-bg)]" />
            <div className="space-y-2 text-center">
              <div className="mx-auto h-5 w-32 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              <div className="mx-auto h-3 w-48 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              <div className="mx-auto h-8 w-36 animate-pulse rounded-full bg-[var(--g1-badge-bg)]" />
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="mb-8 grid grid-cols-3 gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-4"
            >
              <div className="h-9 w-9 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
              <div className="h-5 w-8 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              <div className="h-2 w-12 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
            </div>
          ))}
        </div>

        {/* Recent orders */}
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <div className="h-3 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
            <div className="h-3 w-14 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          </div>
          <div className="space-y-2">
            {Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-3.5"
              >
                <div className="h-10 w-10 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 w-32 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  <div className="h-2 w-40 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* VIP card */}
        <div className="mb-8 h-44 animate-pulse rounded-3xl bg-[var(--g1-badge-bg)]" />

        {/* Menu sections */}
        {Array.from({ length: 3 }).map((_, si) => (
          <div key={si} className="mb-6">
            <div className="mb-3 h-3 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
            <div className="overflow-hidden rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)]">
              {Array.from({ length: si === 2 ? 1 : 3 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-4 px-4 py-3.5 ${i > 0 ? "border-t border-[var(--g1-border)]" : ""}`}
                >
                  <div className="h-9 w-9 animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                  <div className="flex-1 space-y-1">
                    <div className="h-3 w-28 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                    <div className="h-2.5 w-40 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
