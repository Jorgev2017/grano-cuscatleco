import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase, type Region, type Cafe } from "@/lib/supabase";

export async function generateStaticParams() {
  const { data } = await supabase.from("regiones").select("slug");
  return (data ?? []).map((r) => ({ slug: r.slug }));
}

const PROCESOS = ["Lavado", "Honey", "Natural"];

export default async function RegionPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ proceso?: string }>;
}) {
  const { slug } = await params;
  const { proceso } = await searchParams;

  const { data: region, error } = await supabase
    .from("regiones").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error(error.message);
  if (!region) notFound();
  const r = region as Region;

  let query = supabase.from("cafes").select("*").eq("region_id", r.id).order("puntaje", { ascending: false });
  if (proceso && PROCESOS.includes(proceso)) query = query.eq("proceso", proceso);
  const { data: cafes, error: e2 } = await query;
  if (e2) throw new Error(e2.message);

  return (
    <main>
      <div className={`mt-4 rounded-3xl bg-gradient-to-br ${r.color} p-8`}>
        <h1 className="text-3xl font-extrabold sm:text-5xl">{r.nombre}</h1>
        <p className="mt-2 max-w-2xl text-stone-100/90">{r.descripcion}</p>
        <p className="mt-3 text-sm text-stone-200/80">Altitud: {r.altitud}</p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {[undefined, ...PROCESOS].map((p) => (
          <Link key={p ?? "todos"} href={p ? `/regiones/${r.slug}?proceso=${p}` : `/regiones/${r.slug}`}
            className={`rounded-full border px-4 py-1 text-sm ${
              proceso === p || (!proceso && !p) ? "border-amber-500 bg-amber-500 text-stone-950" : "border-stone-700 text-stone-300 hover:border-amber-500"
            }`}>
            {p ?? "Todos"}
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(cafes as Cafe[]).map((c) => (
          <Link key={c.id} href={`/cafes/${c.id}`}
            className="rounded-2xl border border-stone-800 bg-stone-900 p-5 transition hover:border-amber-500">
            <div className="flex items-start justify-between">
              <h3 className="font-semibold">{c.nombre}</h3>
              <span className="font-bold text-amber-400">{c.puntaje}</span>
            </div>
            <p className="text-sm text-stone-400">{c.finca} · {c.proceso}</p>
            <p className="mt-2 text-sm text-stone-300">{c.notas}</p>
          </Link>
        ))}
        {cafes?.length === 0 && <p className="text-stone-400">No hay cafés con ese proceso.</p>}
      </div>
    </main>
  );
}
