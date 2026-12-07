import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export type Region = {
  id: number;
  slug: string;
  nombre: string;
  descripcion: string;
  altitud: string;
  color: string;
};

export type Cafe = {
  id: number;
  nombre: string;
  finca: string;
  region_id: number;
  proceso: "Lavado" | "Honey" | "Natural";
  notas: string;
  puntaje: number;
  precio: number;
};
