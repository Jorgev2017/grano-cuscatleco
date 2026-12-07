# ☕ Grano Cuscatleco

Landing page de café de especialidad de El Salvador. Construida con **Next.js (App Router)** y **Supabase**.

## Características
- Server Components consumiendo Supabase
- Rutas dinámicas: `/regiones/[slug]` (con `searchParams` para filtrar) y `/cafes/[id]`
- `generateStaticParams`, layout anidado, `loading.tsx`, `error.tsx` y `not-found.tsx`
- RLS activado: lectura pública, sin escritura para `anon`
- Diseño responsive con Tailwind CSS

## Instalación local
```bash
git clone <https://github.com/Jorgev2017/grano-cuscatleco>
cd <carpeta>
npm install
cp .env.example .env.local   # completa tus valores
npm run dev
```

## Base de datos
Ejecuta `supabase.sql` en el SQL Editor de Supabase (crea tablas, 8 registros y políticas RLS).

## Variables de entorno
| Variable | Descripción |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública anon |

## Despliegue
Desplegado en Vercel con las mismas variables de entorno.
