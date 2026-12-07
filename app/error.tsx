"use client";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h2 className="text-2xl font-bold">Algo salió mal ☹️</h2>
      <p className="mt-2 text-stone-400">{error.message}</p>
      <button onClick={reset} className="mt-6 rounded-full bg-amber-500 px-5 py-2 font-semibold text-stone-950">
        Reintentar
      </button>
    </div>
  );
}
