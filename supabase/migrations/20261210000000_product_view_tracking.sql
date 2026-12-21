create table if not exists public.product_view_counts (
  product_slug text primary key references public.products (slug) on delete cascade,
  view_count integer not null default 0 check (view_count >= 0),
  updated_at timestamptz not null default now()
);

alter table public.product_view_counts enable row level security;
revoke all on public.product_view_counts from public, anon, authenticated;

create function public.record_product_view(p_slug text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1
    from public.products
    where slug = p_slug
      and is_coming_soon = false
  ) then
    return false;
  end if;

  insert into public.product_view_counts (product_slug, view_count, updated_at)
  values (p_slug, 1, now())
  on conflict (product_slug) do update
    set view_count = public.product_view_counts.view_count + 1,
        updated_at = now();

  return true;
end;
$$;

create function public.get_product_view_counts(p_slugs text[])
returns table (slug text, view_count integer)
language sql
stable
security definer
set search_path = ''
as $$
  select product.slug, coalesce(views.view_count, 0)
  from unnest(coalesce(p_slugs, '{}'::text[])) as requested(requested_slug)
  join public.products as product
    on product.slug = requested.requested_slug
   and product.is_coming_soon = false
  left join public.product_view_counts as views
    on views.product_slug = product.slug;
$$;

revoke all on function public.record_product_view(text) from public, anon, authenticated;
grant execute on function public.record_product_view(text) to anon, authenticated;

revoke all on function public.get_product_view_counts(text[]) from public, anon, authenticated;
grant execute on function public.get_product_view_counts(text[]) to anon, authenticated;
