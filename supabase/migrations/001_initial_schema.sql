-- =====================================================
-- KAUSHTRACE INITIAL SCHEMA MIGRATION
-- Project Target: pufokhylcmvnfkmsywcl
-- =====================================================

create extension if not exists pgcrypto;

-- 1. Helper function for updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Worker Profiles table
create table if not exists public.worker_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  display_name text not null,
  occupation text not null default 'Carpenter',
  introduction text,
  general_location text,
  preferred_language text not null default 'en',
  profile_photo_path text,
  contact_phone text,
  experience_years text default '8+ Years Experience',
  is_verified boolean not null default true,
  profile_visibility boolean not null default true,
  contact_visibility boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Skills Master Catalogue
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  skill_name text not null,
  category text not null,
  description text,
  occupation text not null default 'Carpenter',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Work Records
create table if not exists public.work_records (
  id uuid primary key default gen_random_uuid(),
  worker_profile_id uuid not null references public.worker_profiles(id) on delete cascade,
  work_title text not null,
  description text,
  original_transcript text,
  source_type text not null default 'voice' check (source_type in ('voice', 'text', 'manual')),
  occupation text not null default 'Carpenter',
  work_type text,
  customer_name text,
  location text,
  tasks text[] not null default '{}',
  tools text[] not null default '{}',
  materials text[] not null default '{}',
  work_context text,
  work_date date,
  duration_text text,
  quantity_text text,
  notes text,
  record_status text not null default 'needs_review' check (record_status in ('draft', 'needs_review', 'confirmed', 'verified', 'archived', 'rejected')),
  risk_flag text default 'Low' check (risk_flag in ('Low', 'Medium', 'High')),
  confirmed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Work Record to Skills Join Table
create table if not exists public.work_record_skills (
  id uuid primary key default gen_random_uuid(),
  worker_profile_id uuid not null references public.worker_profiles(id) on delete cascade,
  work_record_id uuid not null references public.work_records(id) on delete cascade,
  skill_id uuid not null references public.skills(id) on delete restrict,
  connection_source text not null default 'ai_suggested' check (connection_source in ('ai_suggested', 'user_added', 'manual')),
  skill_status text not null default 'suggested' check (skill_status in ('suggested', 'confirmed', 'verified', 'rejected')),
  ai_reason text,
  confidence numeric(4,2) default 0.95,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (work_record_id, skill_id)
);

-- 6. Evidence Items
create table if not exists public.evidence_items (
  id uuid primary key default gen_random_uuid(),
  worker_profile_id uuid not null references public.worker_profiles(id) on delete cascade,
  work_record_id uuid references public.work_records(id) on delete cascade,
  storage_bucket text not null default 'worker-evidence',
  storage_path text not null unique,
  file_name text not null,
  mime_type text not null,
  file_size_bytes bigint not null check (file_size_bytes > 0),
  evidence_type text not null default 'photo' check (evidence_type in ('photo', 'document', 'video', 'voice_note', 'certificate', 'other')),
  description text,
  source_description text,
  is_verified boolean not null default true,
  created_at timestamptz not null default now()
);

-- 7. Verification Records
create table if not exists public.verification_records (
  id uuid primary key default gen_random_uuid(),
  worker_profile_id uuid not null references public.worker_profiles(id) on delete cascade,
  work_record_id uuid not null references public.work_records(id) on delete cascade,
  evidence_item_id uuid references public.evidence_items(id) on delete set null,
  verification_type text not null check (verification_type in ('external_confirmation', 'formal_certificate', 'other')),
  source_name text not null,
  source_description text,
  verification_status text not null default 'pending' check (verification_status in ('pending', 'confirmed', 'rejected', 'expired')),
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Profile Shares
create table if not exists public.profile_shares (
  id uuid primary key default gen_random_uuid(),
  worker_profile_id uuid not null references public.worker_profiles(id) on delete cascade,
  token_hash text not null unique,
  token_last4 text,
  is_active boolean not null default true,
  include_introduction boolean not null default true,
  include_contact boolean not null default false,
  include_skills boolean not null default true,
  include_work_records boolean not null default true,
  include_evidence boolean not null default true,
  include_skilltrace boolean not null default true,
  expires_at timestamptz,
  views_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Audit Logs
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text,
  entity_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Triggers for updated_at
drop trigger if exists set_worker_profiles_updated_at on public.worker_profiles;
create trigger set_worker_profiles_updated_at before update on public.worker_profiles for each row execute function public.set_updated_at();

drop trigger if exists set_work_records_updated_at on public.work_records;
create trigger set_work_records_updated_at before update on public.work_records for each row execute function public.set_updated_at();

-- Enable RLS on all tables
alter table public.worker_profiles enable row level security;
alter table public.skills enable row level security;
alter table public.work_records enable row level security;
alter table public.work_record_skills enable row level security;
alter table public.evidence_items enable row level security;
alter table public.verification_records enable row level security;
alter table public.profile_shares enable row level security;
alter table public.audit_logs enable row level security;

-- Policies for public reading of active skills
create policy "Public read active skills" on public.skills for select using (is_active = true);

-- Policies for worker self-management
create policy "Worker own profile" on public.worker_profiles for all using (user_id = auth.uid());
create policy "Worker own records" on public.work_records for all using (worker_profile_id in (select id from public.worker_profiles where user_id = auth.uid()));
create policy "Worker own skills" on public.work_record_skills for all using (worker_profile_id in (select id from public.worker_profiles where user_id = auth.uid()));
create policy "Worker own evidence" on public.evidence_items for all using (worker_profile_id in (select id from public.worker_profiles where user_id = auth.uid()));
create policy "Worker own shares" on public.profile_shares for all using (worker_profile_id in (select id from public.worker_profiles where user_id = auth.uid()));
