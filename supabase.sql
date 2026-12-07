create table regiones (
  id serial primary key,
  slug text unique not null,
  nombre text not null,
  descripcion text not null,
  altitud text not null,
  color text not null default 'from-amber-700 to-stone-900'
);

create table cafes (
  id serial primary key,
  nombre text not null,
  finca text not null,
  region_id int not null references regiones(id) on delete cascade,
  proceso text not null check (proceso in ('Lavado','Honey','Natural')),
  notas text not null,
  puntaje numeric(4,1) not null,
  precio numeric(6,2) not null
);

insert into regiones (slug, nombre, descripcion, altitud, color) values
('apaneca-ilamatepec','Apaneca-Ilamatepec','La cordillera cafetalera más extensa del país, con suelos volcánicos y clima fresco.','1,000 - 1,800 msnm','from-emerald-700 to-stone-900'),
('alotepec-metapan','Alotepec-Metapán','Región fronteriza al norte, de microclimas húmedos y cafés muy dulces.','1,000 - 1,500 msnm','from-sky-700 to-stone-900'),
('cacahuatique','Cacahuatique','Montañas del oriente con cafés de cuerpo medio y acidez brillante.','900 - 1,600 msnm','from-orange-700 to-stone-900'),
('chinchontepec','Chinchontepec','Alrededor del volcán de San Vicente, con cafés de perfil achocolatado.','800 - 1,700 msnm','from-rose-700 to-stone-900');

insert into cafes (nombre, finca, region_id, proceso, notas, puntaje, precio) values
('Bourbon del Volcán','Finca Los Nubarrones',1,'Lavado','Caramelo, naranja y panela',86.5,14.00),
('Pacamara Reserva','Finca La Brisa',1,'Honey','Frutos rojos, miel y jazmín',88.0,22.00),
('Pacas Amanecer','Finca El Mirador',1,'Natural','Fresa, cacao y vino tinto',85.0,16.50),
('Bourbon Frontera','Finca Las Pilas',2,'Lavado','Panela, nuez y mandarina',84.5,13.00),
('Catuaí Neblina','Finca San Isidro',2,'Honey','Durazno, vainilla y té negro',86.0,15.00),
('Pacamara Oriente','Finca El Roble',3,'Natural','Mango, chocolate con leche',87.0,18.00),
('Bourbon Cacahuatique','Finca La Esperanza',3,'Lavado','Manzana verde, almendra',84.0,12.50),
('Chocolate del Volcán','Finca Cuscatlán',4,'Honey','Cacao, caramelo y avellana',85.5,14.50);

alter table regiones enable row level security;
alter table cafes enable row level security;

create policy "Lectura pública regiones" on regiones for select to anon, authenticated using (true);
create policy "Lectura pública cafes" on cafes for select to anon, authenticated using (true);

grant usage on schema public to anon, authenticated;
grant select on public.regiones to anon, authenticated;
grant select on public.cafes to anon, authenticated;