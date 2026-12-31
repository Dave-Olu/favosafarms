create table if not exists public.product_offer_inventory (
  offer_id text primary key check (char_length(offer_id) between 2 and 80),
  product_slug text not null references public.products (slug) on delete cascade,
  stock_quantity numeric(12, 2) check (
    stock_quantity is null or stock_quantity >= 0
  ),
  updated_at timestamptz not null default now()
);

create index if not exists product_offer_inventory_product_slug_idx
  on public.product_offer_inventory (product_slug);

drop trigger if exists product_offer_inventory_set_updated_at
  on public.product_offer_inventory;
create trigger product_offer_inventory_set_updated_at
before update on public.product_offer_inventory
for each row execute function public.set_updated_at();

alter table public.product_offer_inventory enable row level security;

drop policy if exists "Product offer stock is public to read"
  on public.product_offer_inventory;
create policy "Product offer stock is public to read"
on public.product_offer_inventory for select to anon, authenticated
using (true);

drop policy if exists "Admins can manage product offer stock"
  on public.product_offer_inventory;
create policy "Admins can manage product offer stock"
on public.product_offer_inventory for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

grant select on public.product_offer_inventory to anon, authenticated;
grant insert, update, delete on public.product_offer_inventory to authenticated;
