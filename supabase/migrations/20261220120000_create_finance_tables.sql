create table public.categories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  icon text not null default 'Tag',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint categories_user_name_unique unique (user_id, name),
  constraint categories_id_user_unique unique (id, user_id)
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  category_id uuid,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  amount numeric(12, 2) not null check (amount > 0),
  is_expense boolean not null default true,
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint transactions_category_owner_fkey
    foreign key (category_id, user_id)
    references public.categories (id, user_id)
    on delete set null (category_id)
);

create function public.create_default_categories()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.categories (user_id, name, icon)
  values
    (new.id, 'Food & Drinks', 'Utensils'),
    (new.id, 'Study', 'GraduationCap'),
    (new.id, 'Utilities', 'SprayCan'),
    (new.id, 'Groceries', 'ShoppingCart'),
    (new.id, 'Data & Airtime', 'Smartphone'),
    (new.id, 'Bills (Light/Water)', 'Wallet'),
    (new.id, 'Rent', 'Home'),
    (new.id, 'Shopping', 'Shirt'),
    (new.id, 'Healthcare', 'HeartPulse'),
    (new.id, 'Entertainment', 'Film'),
    (new.id, 'Miscellaneous', 'MoreHorizontal');
  return new;
end;
$$;

revoke all on function public.create_default_categories()
  from public, anon, authenticated;

create trigger on_auth_user_created_seed_categories
after insert on auth.users
for each row execute function public.create_default_categories();

create index categories_user_id_idx on public.categories (user_id);
create index transactions_user_created_idx
  on public.transactions (user_id, created_at desc);
create index transactions_category_id_idx on public.transactions (category_id);

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.set_updated_at()
  from public, anon, authenticated;

create trigger categories_set_updated_at
before update on public.categories
for each row execute function public.set_updated_at();

create trigger transactions_set_updated_at
before update on public.transactions
for each row execute function public.set_updated_at();

alter table public.categories enable row level security;
alter table public.transactions enable row level security;

revoke all on public.categories, public.transactions
  from public, anon, authenticated;
grant select, insert, update, delete on public.categories, public.transactions
  to authenticated;

create policy "Users can view their own categories"
  on public.categories for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can create their own categories"
  on public.categories for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Users can update their own categories"
  on public.categories for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users can delete their own categories"
  on public.categories for delete to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can view their own transactions"
  on public.transactions for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "Users can create their own transactions"
  on public.transactions for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "Users can update their own transactions"
  on public.transactions for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users can delete their own transactions"
  on public.transactions for delete to authenticated
  using ((select auth.uid()) = user_id);
