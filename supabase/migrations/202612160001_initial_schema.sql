begin;
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text, city text, country_code text default 'BR', style_preferences text[] not null default '{}',
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.categories (
 id uuid primary key default gen_random_uuid(), slug text not null unique, name text not null,
 slot text not null check (slot in ('top','bottom','outerwear','full_body','footwear','accessory'))
);
create table public.occasions (id uuid primary key default gen_random_uuid(), slug text not null unique, name text not null);
create table public.clothing_items (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 category_id uuid not null references public.categories(id), name text not null check (length(trim(name)) between 1 and 100),
 description text, color text, fabric text, image_path text,
 min_temperature numeric(4,1), max_temperature numeric(4,1), rain_suitable boolean not null default false,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 unique(id,user_id), check(min_temperature <= max_temperature),
 check(image_path is null or split_part(image_path,'/',1)=user_id::text)
);
create table public.clothing_occasions (
 clothing_id uuid not null references public.clothing_items(id) on delete cascade,
 occasion_id uuid not null references public.occasions(id), primary key(clothing_id,occasion_id)
);
create table public.outfits (
 id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
 name text not null, occasion_id uuid references public.occasions(id), weather_snapshot jsonb,
 created_at timestamptz not null default now(), unique(id,user_id)
);
create table public.outfit_items (
 outfit_id uuid not null, clothing_id uuid not null, user_id uuid not null default auth.uid(),
 primary key(outfit_id,clothing_id),
 foreign key(outfit_id,user_id) references public.outfits(id,user_id) on delete cascade,
 foreign key(clothing_id,user_id) references public.clothing_items(id,user_id) on delete cascade
);
create table public.outfit_history (
 id uuid primary key default gen_random_uuid(), outfit_id uuid not null, user_id uuid not null default auth.uid(), worn_at timestamptz not null default now(),
 foreign key(outfit_id,user_id) references public.outfits(id,user_id) on delete cascade
);
create table public.favorites (
 outfit_id uuid not null, user_id uuid not null default auth.uid(), created_at timestamptz not null default now(), primary key(user_id,outfit_id),
 foreign key(outfit_id,user_id) references public.outfits(id,user_id) on delete cascade
);
create index clothing_user_category_idx on public.clothing_items(user_id,category_id);
create index outfits_user_idx on public.outfits(user_id);
create index outfit_items_clothing_idx on public.outfit_items(clothing_id,user_id);
create index history_user_date_idx on public.outfit_history(user_id,worn_at desc);
create index history_outfit_idx on public.outfit_history(outfit_id,user_id);
create function public.set_updated_at() returns trigger language plpgsql set search_path='' as $$ begin new.updated_at=now(); return new; end; $$;
create trigger profiles_updated before update on public.profiles for each row execute function public.set_updated_at();
create trigger clothing_updated before update on public.clothing_items for each row execute function public.set_updated_at();
create function public.handle_new_user() returns trigger language plpgsql security definer set search_path='' as $$ begin insert into public.profiles(id,full_name) values(new.id,new.raw_user_meta_data->>'full_name') on conflict(id) do nothing; return new; end; $$;
create trigger styloai_new_user after insert on auth.users for each row execute function public.handle_new_user();
insert into public.profiles(id,full_name) select id,raw_user_meta_data->>'full_name' from auth.users on conflict(id) do nothing;
-- Enable RLS before committing, even if the policy migration has not run yet.
do $$ declare t text; begin foreach t in array array['profiles','categories','occasions','clothing_items','clothing_occasions','outfits','outfit_items','outfit_history','favorites'] loop execute format('alter table public.%I enable row level security',t); end loop; end $$;
commit;
