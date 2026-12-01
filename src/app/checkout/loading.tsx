export default function CheckoutLoading() {
  return (
    <div className="min-h-screen bg-[var(--g1-bg)] pt-16">
      <div className="mx-auto max-w-4xl px-4 py-6 md:px-8 md:py-10">
        {/* Back button */}
        <div className="mb-4 h-4 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)]" />

        {/* Title */}
        <div className="mb-8">
          <div className="mb-2 h-7 w-44 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
          <div className="h-3 w-28 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
        </div>

        {/* Step indicator */}
        <div className="mb-8 flex items-center justify-between">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-8 w-8 animate-pulse rounded-full bg-[var(--g1-badge-bg)]" />
              <div className="hidden h-3 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)] sm:block" />
              {i < 2 && <div className="mx-2 h-px w-12 animate-pulse bg-[var(--g1-badge-bg)] md:w-24" />}
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Form area */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
              <div className="mb-5 h-4 w-32 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {Array.from({ length: 2 }).map((_, i) => (
                    <div key={i}>
                      <div className="mb-1.5 h-2.5 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                      <div className="h-11 w-full animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                    </div>
                  ))}
                </div>
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i}>
                    <div className="mb-1.5 h-2.5 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                    <div className="h-11 w-full animate-pulse rounded-xl bg-[var(--g1-badge-bg)]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
              <div className="mb-5 h-4 w-28 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-12 w-12 shrink-0 animate-pulse rounded-lg bg-[var(--g1-badge-bg)]" />
                    <div className="flex-1 space-y-1">
                      <div className="h-3 w-28 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                      <div className="h-2.5 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                    </div>
                    <div className="h-3 w-14 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  </div>
                ))}
              </div>
              <div className="mt-5 space-y-2 border-t border-[var(--g1-border)] pt-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex justify-between">
                    <div className="h-3 w-16 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                    <div className="h-3 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  </div>
                ))}
                <div className="border-t border-[var(--g1-border)] pt-3">
                  <div className="flex justify-between">
                    <div className="h-4 w-20 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                    <div className="h-5 w-24 animate-pulse rounded bg-[var(--g1-badge-bg)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
