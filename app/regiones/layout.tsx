import Link from "next/link";

export default function RegionesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <Link href="/" className="text-sm text-stone-400 hover:text-amber-300">← Inicio</Link>
      {children}
    </div>
  );
}
