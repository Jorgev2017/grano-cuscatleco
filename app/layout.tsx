import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grano Cuscatleco | Café de especialidad de El Salvador",
  description: "Explora regiones y cafés de especialidad salvadoreños.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-stone-950 text-stone-100 antialiased">
        <header className="sticky top-0 z-10 border-b border-stone-800 bg-stone-950/90 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-lg font-bold text-amber-400">☕ Grano Cuscatleco</Link>
            <Link href="/#regiones" className="text-sm text-stone-300 hover:text-amber-300">Regiones</Link>
          </nav>
        </header>
        {children}
        <footer className="mt-16 border-t border-stone-800 py-8 text-center text-sm text-stone-500">
          Proyecto académico · Next.js + Supabase · Datos de ejemplo
        </footer>
      </body>
    </html>
  );
}
