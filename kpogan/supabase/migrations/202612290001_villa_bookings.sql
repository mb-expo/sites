create table if not exists public.villa_bookings (
  check_in date not null,
  check_out date not null,
  constraint villa_bookings_valid_dates check (check_out > check_in),
  constraint villa_bookings_no_overlaps
    exclude using gist ((daterange(check_in, check_out, '[)')) with &&)
);

create index if not exists villa_bookings_check_out_idx
  on public.villa_bookings (check_out);

alter table public.villa_bookings enable row level security;
alter table public.villa_bookings replica identity full;

grant usage on schema public to anon, authenticated;
revoke all on table public.villa_bookings from public, anon, authenticated;
grant select on table public.villa_bookings to anon;
grant select, insert, delete on table public.villa_bookings to authenticated;

drop policy if exists "Anyone can read booking dates" on public.villa_bookings;
create policy "Anyone can read booking dates"
  on public.villa_bookings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Signed-in hosts can manage bookings" on public.villa_bookings;
create policy "Signed-in hosts can manage bookings"
  on public.villa_bookings
  for all
  to authenticated
  using ((select auth.uid()) is not null)
  with check ((select auth.uid()) is not null);

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
    and not exists (
      select 1
      from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'villa_bookings'
    )
  then
    alter publication supabase_realtime add table public.villa_bookings;
  end if;
end
$$;
