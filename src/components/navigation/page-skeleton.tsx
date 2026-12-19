export function PageSkeleton() {
  return (
    <div
      className="space-y-8 motion-safe:animate-pulse"
      role="status"
      aria-label="Carregando conteúdo"
    >
      <div className="overflow-hidden rounded-3xl border bg-card">
        <div className="space-y-5 p-7 sm:p-10">
          <div className="h-4 w-24 rounded-full bg-muted" />

          <div className="h-10 w-3/5 rounded-xl bg-muted" />

          <div className="h-5 w-4/5 rounded-lg bg-muted" />

          <div className="h-12 w-44 rounded-xl bg-muted" />
        </div>
      </div>

      <div className="space-y-4">
        <div className="h-6 w-36 rounded-lg bg-muted" />

        <div className="grid gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-16 rounded-2xl border bg-card"
            />
          ))}
        </div>
      </div>

      <span className="sr-only">Carregando...</span>
    </div>
  )
}