import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h2 className="text-3xl font-bold">404 · No encontrado</h2>
      <p className="mt-2 text-stone-400">Ese grano no existe en nuestro catálogo.</p>
      <Link href="/" className="mt-6 inline-block text-amber-400 underline">Volver al inicio</Link>
    </div>
  );
}
