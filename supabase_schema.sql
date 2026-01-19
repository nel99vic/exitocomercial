-- Enable Row Level Security
alter table auth.users enable row level security;

-- 1. Profiles Table
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  role text default 'customer' check (role in ('customer', 'admin', 'agent')),
  full_name text,
  phone text,
  company_name text,
  preferred_locale text default 'es',
  crm_status text default 'lead' check (crm_status in ('lead', 'prospect', 'active', 'onboarding', 'completed', 'churned')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
alter table public.profiles enable row level security;

-- CRM Notes Table
create table public.crm_notes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  author_id uuid references public.profiles(id) not null, -- Admin who wrote the note
  content text not null,
  created_at timestamp with time zone default now()
);
alter table public.crm_notes enable row level security;
create policy "Admins can manage all notes" on public.crm_notes for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Users can view own notes" on public.crm_notes for select using (
  auth.uid() = user_id
  -- Optional: If you want notes to be internal-only, remove this policy.
  -- For now, letting users see notes might be transparent, but usually CRM notes are internal.
  -- Let's COMMENT OUT user access for now to keep it internal.
  -- auth.uid() = user_id 
  and false 
);

-- 9. Appointments
create table public.appointments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  start_time timestamp with time zone not null,
  end_time timestamp with time zone not null,
  status text default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled', 'no_show')),
  notes text,
  created_at timestamp with time zone default now()
);
alter table public.appointments enable row level security;
create policy "Users can view own appointments" on public.appointments for select using (auth.uid() = user_id);
create policy "Users can book appointments" on public.appointments for insert with check (auth.uid() = user_id);
create policy "Admins can manage all appointments" on public.appointments for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Profiles Policies
create policy "Public profiles are viewable by everyone." on public.profiles for select using (true);
create policy "Users can update own profile." on public.profiles for update using (auth.uid() = id);
-- Admin Policy
create policy "Admins can update any profile" on public.profiles for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Handler for new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Products Table
create table public.products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  price integer not null, -- stored in cents
  active boolean default true,
  created_at timestamp with time zone default now()
);
alter table public.products enable row level security;
create policy "Active products viewable by everyone" on public.products for select using (active = true);
create policy "Admins can manage products" on public.products for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- 3. Orders Table
create table public.orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  product_id uuid references public.products(id),
  amount integer not null,
  status text default 'pending' check (status in ('pending', 'paid', 'failed', 'refunded')),
  square_payment_id text,
  created_at timestamp with time zone default now()
);
alter table public.orders enable row level security;
create policy "Users can view own orders" on public.orders for select using (auth.uid() = user_id);
create policy "Admins can view all orders" on public.orders for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- 4. Legal Consents Table
create table public.legal_consents (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  contract_version text not null,
  ip_address text,
  user_agent text,
  agreed_at timestamp with time zone default now() not null
);
alter table public.legal_consents enable row level security;
create policy "Users can view own consents" on public.legal_consents for select using (auth.uid() = user_id);
create policy "Users can insert own consents" on public.legal_consents for insert with check (auth.uid() = user_id);
create policy "Admins can view all consents" on public.legal_consents for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- 5. Onboarding Forms
create table public.onboarding_forms (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  step integer default 1,
  data jsonb default '{}'::jsonb,
  status text default 'draft' check (status in ('draft', 'submitted', 'reviewing', 'approved', 'rejected')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);
alter table public.onboarding_forms enable row level security;
create policy "Users can view own forms" on public.onboarding_forms for select using (auth.uid() = user_id);
create policy "Users can update own forms" on public.onboarding_forms for update using (auth.uid() = user_id);
create policy "Users can insert own forms" on public.onboarding_forms for insert with check (auth.uid() = user_id);
create policy "Admins can view all forms" on public.onboarding_forms for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Admins can update all forms" on public.onboarding_forms for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- 6. Tickets (MSP Support)
create table public.tickets (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  subject text not null,
  status text default 'open' check (status in ('open', 'in_progress', 'resolved', 'closed')),
  priority text default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);
alter table public.tickets enable row level security;
create policy "Users can view own tickets" on public.tickets for select using (auth.uid() = user_id);
create policy "Users can create tickets" on public.tickets for insert with check (auth.uid() = user_id);
create policy "Admins can view all tickets" on public.tickets for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Admins can update all tickets" on public.tickets for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- 7. Ticket Messages
create table public.ticket_messages (
  id uuid default gen_random_uuid() primary key,
  ticket_id uuid references public.tickets(id) on delete cascade not null,
  user_id uuid references public.profiles(id) not null,
  message text not null,
  is_admin_reply boolean default false,
  created_at timestamp with time zone default now()
);
alter table public.ticket_messages enable row level security;
create policy "Users can view messages of own tickets" on public.ticket_messages for select using (
  exists (select 1 from public.tickets where id = ticket_id and user_id = auth.uid())
);
create policy "Users can add messages to own tickets" on public.ticket_messages for insert with check (
  auth.uid() = user_id and 
  exists (select 1 from public.tickets where id = ticket_id and user_id = auth.uid())
);
create policy "Admins can view all ticket messages" on public.ticket_messages for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
create policy "Admins can add messages" on public.ticket_messages for insert with check (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- 8. Deliverables/Documents
create table public.deliverables (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) not null,
  title text not null,
  file_url text, 
  status text default 'pending',
  created_at timestamp with time zone default now()
);
alter table public.deliverables enable row level security;
create policy "Users can view own deliverables" on public.deliverables for select using (auth.uid() = user_id);
create policy "Admins can manage deliverables" on public.deliverables for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
