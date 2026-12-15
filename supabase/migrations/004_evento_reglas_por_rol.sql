-- Ajuste de 003: una regla por tipo de usuario. Con una sola regla, la visita de alguien sin sesión
-- fallaba, porque Postgres revisaba también la parte del negocio (que solo aplica con sesión).
drop policy if exists "anotar mi uso" on evento;
create policy "anotar visita sin sesion" on evento for insert to anon with check (usuario is null and negocio_id is null);
create policy "anotar mi uso" on evento for insert to authenticated with check (
  usuario = auth.uid() and (negocio_id is null or negocio_id in (select id from negocio where owner = auth.uid()))
);
