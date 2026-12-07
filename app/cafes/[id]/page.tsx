import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

export async function generateStaticParams() {
  const { data } = await supabase.from("cafes").select("id");
  return (data ?? []).map((c) => ({ id: String(c.id) }));
}

export default async function CafePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const { data: c, error } = await supabase
    .from("cafes").select("*, regiones(nombre, slug)").eq("id", Number(id)).maybeSingle();
  if (error) throw new Error(error.message);
  if (!c) notFound();

  const reg = c.regiones as unknown as { nombre: string; slug: string };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href={`/regiones/${reg.slug}`} className="text-sm text-stone-400 hover:text-amber-300">
        ← {reg.nombre}
      </Link>
      <h1 className="mt-4 text-4xl font-extrabold">{c.nombre}</h1>
      <p className="text-stone-400">{c.finca}</p>

      <div className="mt-8 grid grid-cols-3 gap-4 text-center">
        <div className="rounded-2xl bg-stone-900 p-4"><p className="text-2xl font-bold text-amber-400">{c.puntaje}</p><p className="text-xs text-stone-400">Puntaje SCA</p></div>
        <div className="rounded-2xl bg-stone-900 p-4"><p className="text-2xl font-bold">{c.proceso}</p><p className="text-xs text-stone-400">Proceso</p></div>
        <div className="rounded-2xl bg-stone-900 p-4"><p className="text-2xl font-bold">${c.precio}</p><p className="text-xs text-stone-400">Bolsa 340 g</p></div>
      </div>

      <h2 className="mt-8 text-lg font-semibold">Notas de cata</h2>
      <p className="mt-1 text-stone-300">{c.notas}</p>
    </main>
  );
}
