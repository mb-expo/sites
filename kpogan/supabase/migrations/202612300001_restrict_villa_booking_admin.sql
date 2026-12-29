drop policy if exists "Signed-in hosts can manage bookings" on public.villa_bookings;
drop policy if exists "Admins can add bookings" on public.villa_bookings;
drop policy if exists "Admins can remove bookings" on public.villa_bookings;

create policy "Admins can add bookings"
  on public.villa_bookings
  for insert
  to authenticated
  with check (
    (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    and lower((select auth.jwt() ->> 'email')) = 'messan03@gmail.com'
  );

create policy "Admins can remove bookings"
  on public.villa_bookings
  for delete
  to authenticated
  using (
    (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    and lower((select auth.jwt() ->> 'email')) = 'messan03@gmail.com'
  );
