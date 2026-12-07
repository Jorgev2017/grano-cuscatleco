import Link from "next/link";
import { supabase, type Region, type Cafe } from "@/lib/supabase";

export const revalidate = 60;

export default async function Home() {
  const [regs, tops] = await Promise.all([
    supabase.from("regiones").select("*").order("nombre"),
    supabase.from("cafes").select("*").order("puntaje", { ascending: false }).limit(3),
  ]);
  if (regs.error) throw new Error(regs.error.message);
  if (tops.error) throw new Error(tops.error.message);
  const regiones = regs.data as Region[];
  const destacados = tops.data as Cafe[];

  return (
    <main className="mx-auto max-w-6xl px-4">
      <section className="py-16 text-center sm:py-24">
        <p className="text-sm uppercase tracking-widest text-amber-400">Café de especialidad</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-6xl">El sabor de los volcanes salvadoreños</h1>
        <p className="mx-auto mt-4 max-w-2xl text-stone-400">
          Descubre las regiones cafetaleras de El Salvador y los lotes mejor puntuados.
        </p>
        <a href="#regiones" className="mt-8 inline-block rounded-full bg-amber-500 px-6 py-3 font-semibold text-stone-950 hover:bg-amber-400">
          Explorar regiones
        </a>
      </section>

      <section id="regiones" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">Regiones</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {regiones.map((r) => (
            <Link key={r.id} href={`/regiones/${r.slug}`}
              className={`rounded-2xl bg-gradient-to-br ${r.color} p-5 transition hover:scale-[1.03]`}>
              <h3 className="text-lg font-bold">{r.nombre}</h3>
              <p className="mt-1 text-sm text-stone-200/80">{r.altitud}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-bold">Mejor puntuados</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {destacados.map((c) => (
            <Link key={c.id} href={`/cafes/${c.id}`}
              className="rounded-2xl border border-stone-800 bg-stone-900 p-5 transition hover:border-amber-500">
              <span className="text-2xl font-bold text-amber-400">{c.puntaje}</span>
              <h3 className="mt-2 font-semibold">{c.nombre}</h3>
              <p className="text-sm text-stone-400">{c.finca}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
