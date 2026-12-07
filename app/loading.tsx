export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20">
      <div className="h-10 w-2/3 animate-pulse rounded bg-stone-800" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-stone-800" />
        ))}
      </div>
    </div>
  );
}
