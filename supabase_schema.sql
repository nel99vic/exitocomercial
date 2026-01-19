-- Enable Row Level Security
alter table auth.users enable row level security;

-- Create Profiles Table
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  role text default 'customer' check (role in ('customer', 'admin', 'agent')),
  full_name text,
  phone text,
  company_name text,
  preferred_locale text default 'es',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on Profiles
alter table public.profiles enable row level security;

-- Profiles Policies
create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

create policy "Users can insert their own profile." on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on public.profiles
  for update using (auth.uid() = id);

-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Products Table
create table public.products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  price integer not null, -- stored in cents
  active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table public.products enable row level security;
create policy "Anyone can read active products" on public.products for select using (active = true);

-- Legal Consents Table
create table public.legal_consents (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  contract_version text not null,
  ip_address text,
  user_agent text,
  agreed_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table public.legal_consents enable row level security;
create policy "Users can view own consents" on public.legal_consents for select using (auth.uid() = user_id);
create policy "Users can insert own consents" on public.legal_consents for insert with check (auth.uid() = user_id);
