-- Album gambar bagi setiap aktiviti (Arkib Aktiviti)
-- Setiap unsur: laluan relatif dalam app (images/...) atau URL https (storan Supabase).

create or replace function public.valid_photo_list(arr text[]) returns boolean
language sql immutable as $$
  select coalesce(bool_and(p ~* '^(https://|images/)[^[:space:]<>"'']+$' and char_length(p) <= 500), true)
  from unnest(arr) as p
$$;

alter table public.events add column if not exists photos text[] not null default '{}'::text[];

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'events_photos_valid') then
    alter table public.events add constraint events_photos_valid check (cardinality(photos) <= 24 and public.valid_photo_list(photos));
  end if;
end $$;
