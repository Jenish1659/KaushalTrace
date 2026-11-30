# KaushalTrace — Database Documentation

**File:** `database.md`  
**Project:** KaushalTrace  
**Initial Occupation:** Carpenter  
**Database:** Supabase PostgreSQL  
**File Storage:** Supabase Storage  
**Authentication:** Supabase Auth  
**Architecture:** Relational database with Row Level Security (RLS)

---

# 1. DATABASE OVERVIEW

## 1.1 Purpose

The KaushalTrace database stores and manages worker profiles, work records, skill information, evidence, verification information and profile-sharing settings.

The database must support the following main activities:

1. Register and authenticate workers.
2. Store worker profile information.
3. Save individual work records.
4. Maintain a controlled carpenter skill catalogue.
5. Connect work records with relevant skills.
6. Store evidence information.
7. Maintain external verification records when actual verification exists.
8. Create and manage public profile-sharing links.
9. Control which records, skills and evidence are shared.
10. Support the SkillTrace graph.
11. Maintain audit information for important actions.

## 1.2 Database Principles

- Each worker owns their private data.
- Every work record belongs to one worker profile.
- Every skill comes from a controlled skill catalogue.
- One work record can connect to multiple skills.
- One skill can connect to multiple work records.
- Evidence must be associated with the correct worker.
- Public profiles must expose only selected information.
- Authentication credentials must remain inside Supabase Auth.
- AI-generated information must remain reviewable.
- AI confidence must never be treated as verification.
- Deleted or disabled sharing links must not expose data.
- Private files must remain in private storage.

---

# 2. DATABASE TECHNOLOGY

| Component | Technology |
|---|---|
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| File Storage | Supabase Storage |
| Database Security | Row Level Security |
| Primary Key | UUID |
| Data Format | JSONB where appropriate |
| Database Queries | Supabase Client |
| Server Access | Supabase Server Client |
| Private Admin Access | Supabase Service Role Client |

---

# 3. ENTITY OVERVIEW

The main database entities are:

1. `worker_profiles`
2. `work_records`
3. `skills`
4. `work_record_skills`
5. `evidence_items`
6. `verification_records`
7. `profile_shares`
8. `profile_share_records`
9. `profile_share_skills`
10. `profile_share_evidence`
11. `audit_logs`

Supabase also maintains its own authentication tables under the `auth` schema. We will use `auth.users` rather than creating a separate password management system.

---

# 4. DATABASE RELATIONSHIPS

## 4.1 Main Relationships

| Relationship | Type | Explanation |
|---|---|---|
| auth.users → worker_profiles | One-to-One | One account has one worker profile |
| worker_profiles → work_records | One-to-Many | A worker can have many work records |
| worker_profiles → evidence_items | One-to-Many | A worker can upload many evidence items |
| work_records → evidence_items | One-to-Many | One work record can have multiple evidence items |
| work_records → skills | Many-to-Many | A work record can connect to multiple skills |
| skills → work_records | Many-to-Many | A skill can appear in multiple work records |
| work_records → work_record_skills | One-to-Many | A record has multiple skill connections |
| skills → work_record_skills | One-to-Many | A skill can have multiple record connections |
| work_records → verification_records | One-to-Many | A record can have multiple verification entries |
| worker_profiles → profile_shares | One-to-Many | A worker can create multiple sharing links |
| profile_shares → profile_share_records | One-to-Many | A share can select multiple work records |
| profile_shares → profile_share_skills | One-to-Many | A share can select multiple skills |
| profile_shares → profile_share_evidence | One-to-Many | A share can select multiple evidence items |

## 4.2 SkillTrace Graph Relationship

The SkillTrace graph does not need a separate database table for every graph node.

It can be generated using the following relationships:

```text
WORKER PROFILE
     |
     |
     v
 WORK RECORDS
     |
     |
     v
WORK_RECORD_SKILLS
     |
     |
     v
    SKILLS
     |
     |
     v
EVIDENCE ITEMS
```

The graph will use:

- Worker profile as the main starting point.
- Work records as activity nodes.
- Skills as skill nodes.
- Evidence items as supporting-material nodes.
- Verification records as source-status information.

This avoids duplicate graph data and keeps the graph connected to the actual database records.

---

# 5. TABLE STRUCTURE

## 5.1 worker_profiles

**Purpose:** Stores the worker's profile information.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| display_name | TEXT | Worker's display name |
| occupation | TEXT | Worker's occupation |
| introduction | TEXT | User-approved introduction |
| general_location | TEXT | Optional general location |
| preferred_language | TEXT | Preferred language |
| profile_photo_path | TEXT | Storage path of profile photo |
| contact_phone | TEXT | Optional private contact number |
| created_at | TIMESTAMPTZ | Creation date |
| updated_at | TIMESTAMPTZ | Last update date |

**Rules:**

- `user_id` must be unique.
- A profile must belong to an authenticated user.
- The initial occupation is Carpenter.
- Contact details remain private unless explicitly selected for sharing.
- Profile information must be editable by its owner.

## 5.2 work_records

**Purpose:** Stores the worker's individual work activities.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| worker_profile_id | UUID | Owner profile reference |
| work_title | TEXT | Title of work |
| description | TEXT | Work description |
| original_transcript | TEXT | Original voice transcript |
| source_type | TEXT | Voice, text or manual |
| occupation | TEXT | Occupation |
| tasks | TEXT[] | Tasks performed |
| tools | TEXT[] | Tools mentioned |
| materials | TEXT[] | Materials mentioned |
| work_context | TEXT | Work context |
| work_date | DATE | Date, if provided |
| duration_text | TEXT | Duration, if provided |
| quantity_text | TEXT | Quantity, if provided |
| record_status | TEXT | Draft, needs_review, confirmed, archived |
| confirmed_at | TIMESTAMPTZ | Confirmation time |
| deleted_at | TIMESTAMPTZ | Optional soft-delete timestamp |
| created_at | TIMESTAMPTZ | Creation date |
| updated_at | TIMESTAMPTZ | Last update date |

**Rules:**

- A work record must belong to one worker.
- Work dates and duration must not be invented.
- AI-generated records must be reviewed before confirmation.
- Original transcripts should be preserved when available.
- Workers can edit or archive their own records.
- A public profile must never expose a private transcript.

## 5.3 skills

**Purpose:** Stores the predefined carpenter skill catalogue.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| slug | TEXT | Unique skill identifier |
| skill_name | TEXT | Skill name |
| category | TEXT | Skill category |
| description | TEXT | Skill description |
| occupation | TEXT | Related occupation |
| is_active | BOOLEAN | Whether skill can be suggested |
| created_at | TIMESTAMPTZ | Creation date |

**Examples:**

- Furniture assembly.
- Furniture repair.
- Table assembly.
- Chair repair.
- Wood cutting.
- Measuring and marking.
- Sanding.
- Wood finishing.
- Furniture installation.
- Wooden shelf creation.

**Rules:**

- Skills are maintained in a controlled catalogue.
- AI can suggest catalogue skills.
- AI cannot create arbitrary skill levels.
- A worker must be able to remove an incorrect skill connection.
- Inactive skills must not be newly suggested.

## 5.4 work_record_skills

**Purpose:** Connects work records to skills.

This table handles the many-to-many relationship between work records and skills.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| worker_profile_id | UUID | Owner profile reference |
| work_record_id | UUID | Work record reference |
| skill_id | UUID | Skill reference |
| connection_source | TEXT | AI suggestion or user-added |
| skill_status | TEXT | Suggested, confirmed or rejected |
| ai_reason | TEXT | Optional reason for suggestion |
| created_at | TIMESTAMPTZ | Creation date |
| updated_at | TIMESTAMPTZ | Last update date |

**Rules:**

- A work record can connect to multiple skills.
- A skill can connect to multiple work records.
- Duplicate connections are not allowed.
- AI-suggested skills must remain suggestions until reviewed.
- Rejected connections must not appear as confirmed skills.

## 5.5 evidence_items

**Purpose:** Stores metadata for supporting evidence uploaded by a worker.

The actual files will be stored in Supabase Storage, not directly inside PostgreSQL.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| worker_profile_id | UUID | Owner profile reference |
| work_record_id | UUID | Optional work record reference |
| storage_bucket | TEXT | Storage bucket name |
| storage_path | TEXT | Private file path |
| file_name | TEXT | Original file name |
| mime_type | TEXT | File MIME type |
| file_size_bytes | BIGINT | File size |
| evidence_type | TEXT | Photo, document, certificate, other |
| description | TEXT | Evidence description |
| source_description | TEXT | Source information |
| created_at | TIMESTAMPTZ | Upload date |

**Rules:**

- Evidence belongs to one worker.
- Evidence may optionally connect to a work record.
- Files are private by default.
- File type and file size must be checked.
- File removal must also handle the corresponding storage object.
- Uploading an image does not automatically verify a skill.

## 5.6 verification_records

**Purpose:** Stores actual external confirmation or formal certification information.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| worker_profile_id | UUID | Worker reference |
| work_record_id | UUID | Work record reference |
| evidence_item_id | UUID | Optional evidence reference |
| verification_type | TEXT | External confirmation or formal certificate |
| source_name | TEXT | Confirming source |
| source_description | TEXT | Explanation of source |
| verification_status | TEXT | Pending, confirmed, rejected, expired |
| verified_at | TIMESTAMPTZ | Actual confirmation time |
| created_at | TIMESTAMPTZ | Creation date |
| updated_at | TIMESTAMPTZ | Last update date |

**Rules:**

- An AI response is never a verification record.
- An uploaded photograph is not automatically a verified record.
- Only authorised backend or review processes may create confirmed verification entries.
- The source must be recorded.
- Formal certification must only be displayed after the certificate source has been appropriately checked.

This table may remain unused in the first demo if no real verification process is implemented.

## 5.7 profile_shares

**Purpose:** Controls public sharing of a worker profile.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| worker_profile_id | UUID | Owner profile reference |
| token_hash | TEXT | Hash of the secret sharing token |
| token_last4 | TEXT | Last four characters for identification |
| is_active | BOOLEAN | Whether sharing is enabled |
| include_introduction | BOOLEAN | Share introduction |
| include_contact | BOOLEAN | Share contact information |
| include_skills | BOOLEAN | Share selected skills |
| include_work_records | BOOLEAN | Share selected records |
| include_evidence | BOOLEAN | Allow selected evidence |
| expires_at | TIMESTAMPTZ | Optional expiry date |
| created_at | TIMESTAMPTZ | Creation date |
| updated_at | TIMESTAMPTZ | Last update date |

**Rules:**

- A worker can create multiple share links.
- A secret raw token must not be stored in the database.
- Only an active and non-expired share can be opened.
- Workers can disable sharing.
- Each share link has its own visibility settings.

## 5.8 profile_share_records

**Purpose:** Stores the work records selected for a particular public profile.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| profile_share_id | UUID | Share reference |
| worker_profile_id | UUID | Owner profile reference |
| work_record_id | UUID | Selected work record |
| created_at | TIMESTAMPTZ | Creation date |

A share cannot include a work record owned by a different worker.

## 5.9 profile_share_skills

**Purpose:** Stores the skills selected for public sharing.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| profile_share_id | UUID | Share reference |
| worker_profile_id | UUID | Owner profile reference |
| skill_id | UUID | Selected skill |
| created_at | TIMESTAMPTZ | Creation date |

## 5.10 profile_share_evidence

**Purpose:** Stores the evidence items selected for public sharing.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| profile_share_id | UUID | Share reference |
| worker_profile_id | UUID | Owner profile reference |
| evidence_item_id | UUID | Selected evidence |
| created_at | TIMESTAMPTZ | Creation date |

Only selected evidence should be accessible through a public profile.

## 5.11 audit_logs

**Purpose:** Stores important system and account actions.

| Field | Type | Description |
|---|---|---|
| id | UUID | Primary key |
| actor_user_id | UUID | User responsible for the action |
| action | TEXT | Action name |
| entity_type | TEXT | Related entity |
| entity_id | UUID | Related record ID |
| details | JSONB | Limited action metadata |
| created_at | TIMESTAMPTZ | Action date |

Examples:

- Work record created.
- Work record updated.
- Work record deleted.
- Evidence uploaded.
- Profile sharing enabled.
- Profile sharing disabled.
- Profile updated.

Do not store passwords, tokens, API keys or full private transcripts in audit logs.

---

# 6. COMPLETE SQL DATABASE MIGRATION

**File location:** `supabase/migrations/001_initial_schema.sql`

This migration creates the core KaushalTrace database structure.

Run it once in a new Supabase project. Later changes should be created as new migration files instead of changing an already applied migration.

```sql
-- =====================================================
-- KAUSHTRACE DATABASE
-- Initial PostgreSQL Migration
-- =====================================================

create extension if not exists pgcrypto;

-- =====================================================
-- 1. COMMON UPDATED_AT FUNCTION
-- =====================================================

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- =====================================================
-- 2. WORKER PROFILES
-- =====================================================

create table public.worker_profiles (
  id uuid primary key default gen_random_uuid(),

  user_id uuid not null unique
    references auth.users(id) on delete cascade,

  display_name text not null,
  occupation text not null default 'Carpenter',

  introduction text,
  general_location text,
  preferred_language text not null default 'en',

  profile_photo_path text,
  contact_phone text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =====================================================
-- 3. SKILLS
-- =====================================================

create table public.skills (
  id uuid primary key default gen_random_uuid(),

  slug text not null unique,
  skill_name text not null,
  category text not null,
  description text,

  occupation text not null default 'Carpenter',
  is_active boolean not null default true,

  created_at timestamptz not null default now()
);

-- =====================================================
-- 4. WORK RECORDS
-- =====================================================

create table public.work_records (
  id uuid primary key default gen_random_uuid(),

  worker_profile_id uuid not null
    references public.worker_profiles(id) on delete cascade,

  work_title text not null,
  description text,

  original_transcript text,

  source_type text not null default 'manual'
    check (source_type in ('voice', 'text', 'manual')),

  occupation text not null default 'Carpenter',

  tasks text[] not null default '{}',
  tools text[] not null default '{}',
  materials text[] not null default '{}',

  work_context text,

  work_date date,
  duration_text text,
  quantity_text text,

  record_status text not null default 'draft'
    check (
      record_status in (
        'draft',
        'needs_review',
        'confirmed',
        'archived'
      )
    ),

  confirmed_at timestamptz,
  deleted_at timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  unique (id, worker_profile_id)
);

-- =====================================================
-- 5. WORK RECORD SKILLS
-- =====================================================

create table public.work_record_skills (
  id uuid primary key default gen_random_uuid(),

  worker_profile_id uuid not null,

  work_record_id uuid not null,
  skill_id uuid not null
    references public.skills(id) on delete restrict,

  connection_source text not null default 'user_added'
    check (
      connection_source in (
        'ai_suggested',
        'user_added',
        'manual'
      )
    ),

  skill_status text not null default 'suggested'
    check (
      skill_status in (
        'suggested',
        'confirmed',
        'rejected'
      )
    ),

  ai_reason text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint fk_work_record_skills_record
    foreign key (work_record_id, worker_profile_id)
    references public.work_records(id, worker_profile_id)
    on delete cascade,

  unique (work_record_id, skill_id)
);

-- =====================================================
-- 6. EVIDENCE ITEMS
-- =====================================================

create table public.evidence_items (
  id uuid primary key default gen_random_uuid(),

  worker_profile_id uuid not null,

  work_record_id uuid,

  storage_bucket text not null default 'worker-evidence',
  storage_path text not null unique,

  file_name text not null,
  mime_type text not null,

  file_size_bytes bigint not null
    check (file_size_bytes > 0),

  evidence_type text not null default 'photo'
    check (
      evidence_type in (
        'photo',
        'document',
        'certificate',
        'external_confirmation',
        'other'
      )
    ),

  description text,
  source_description text,

  created_at timestamptz not null default now(),

  constraint fk_evidence_work_record
    foreign key (work_record_id, worker_profile_id)
    references public.work_records(id, worker_profile_id)
    on delete cascade
);

-- =====================================================
-- 7. VERIFICATION RECORDS
-- =====================================================

create table public.verification_records (
  id uuid primary key default gen_random_uuid(),

  worker_profile_id uuid not null,
  work_record_id uuid not null,

  evidence_item_id uuid
    references public.evidence_items(id) on delete set null,

  verification_type text not null
    check (
      verification_type in (
        'external_confirmation',
        'formal_certificate',
        'other'
      )
    ),

  source_name text not null,
  source_description text,

  verification_status text not null default 'pending'
    check (
      verification_status in (
        'pending',
        'confirmed',
        'rejected',
        'expired'
      )
    ),

  verified_at timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint fk_verification_work_record
    foreign key (work_record_id, worker_profile_id)
    references public.work_records(id, worker_profile_id)
    on delete cascade
);

-- =====================================================
-- 8. PROFILE SHARES
-- =====================================================

create table public.profile_shares (
  id uuid primary key default gen_random_uuid(),

  worker_profile_id uuid not null
    references public.worker_profiles(id) on delete cascade,

  token_hash text not null unique,
  token_last4 text,

  is_active boolean not null default false,

  include_introduction boolean not null default true,
  include_contact boolean not null default false,
  include_skills boolean not null default true,
  include_work_records boolean not null default true,
  include_evidence boolean not null default false,

  expires_at timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  unique (id, worker_profile_id)
);

-- =====================================================
-- 9. PROFILE SHARE RECORDS
-- =====================================================

create table public.profile_share_records (
  id uuid primary key default gen_random_uuid(),

  profile_share_id uuid not null,
  worker_profile_id uuid not null,
  work_record_id uuid not null,

  created_at timestamptz not null default now(),

  constraint fk_share_record_share
    foreign key (profile_share_id, worker_profile_id)
    references public.profile_shares(id, worker_profile_id)
    on delete cascade,

  constraint fk_share_record_work
    foreign key (work_record_id, worker_profile_id)
    references public.work_records(id, worker_profile_id)
    on delete cascade,

  unique (profile_share_id, work_record_id)
);

-- =====================================================
-- 10. PROFILE SHARE SKILLS
-- =====================================================

create table public.profile_share_skills (
  id uuid primary key default gen_random_uuid(),

  profile_share_id uuid not null,
  worker_profile_id uuid not null,

  skill_id uuid not null
    references public.skills(id) on delete restrict,

  created_at timestamptz not null default now(),

  constraint fk_share_skill_share
    foreign key (profile_share_id, worker_profile_id)
    references public.profile_shares(id, worker_profile_id)
    on delete cascade,

  unique (profile_share_id, skill_id)
);

-- =====================================================
-- 11. PROFILE SHARE EVIDENCE
-- =====================================================

create table public.profile_share_evidence (
  id uuid primary key default gen_random_uuid(),

  profile_share_id uuid not null,
  worker_profile_id uuid not null,

  evidence_item_id uuid not null,

  created_at timestamptz not null default now(),

  constraint fk_share_evidence_share
    foreign key (profile_share_id, worker_profile_id)
    references public.profile_shares(id, worker_profile_id)
    on delete cascade,

  constraint fk_share_evidence_item
    foreign key (evidence_item_id, worker_profile_id)
    references public.evidence_items(id, worker_profile_id)
    on delete cascade,

  unique (profile_share_id, evidence_item_id)
);

-- =====================================================
-- 12. AUDIT LOGS
-- =====================================================

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),

  actor_user_id uuid
    references auth.users(id) on delete set null,

  action text not null,
  entity_type text,
  entity_id uuid,

  details jsonb not null default '{}'::jsonb,

  created_at timestamptz not null default now()
);

-- =====================================================
-- 13. INDEXES
-- =====================================================

create index idx_work_records_worker
  on public.work_records(worker_profile_id);

create index idx_work_records_created
  on public.work_records(worker_profile_id, created_at desc);

create index idx_work_records_status
  on public.work_records(worker_profile_id, record_status);

create index idx_work_records_work_date
  on public.work_records(worker_profile_id, work_date desc);

create index idx_work_records_tasks
  on public.work_records using gin(tasks);

create index idx_work_records_tools
  on public.work_records using gin(tools);

create index idx_work_record_skills_worker
  on public.work_record_skills(worker_profile_id);

create index idx_work_record_skills_skill
  on public.work_record_skills(skill_id);

create index idx_evidence_worker
  on public.evidence_items(worker_profile_id, created_at desc);

create index idx_evidence_record
  on public.evidence_items(work_record_id);

create index idx_verification_record
  on public.verification_records(work_record_id);

create index idx_profile_shares_worker
  on public.profile_shares(worker_profile_id);

create index idx_profile_shares_active
  on public.profile_shares(is_active);

create index idx_share_records_share
  on public.profile_share_records(profile_share_id);

create index idx_share_skills_share
  on public.profile_share_skills(profile_share_id);

create index idx_share_evidence_share
  on public.profile_share_evidence(profile_share_id);

create index idx_audit_logs_actor
  on public.audit_logs(actor_user_id, created_at desc);

-- =====================================================
-- 14. UPDATED_AT TRIGGERS
-- =====================================================

create trigger set_worker_profiles_updated_at
before update on public.worker_profiles
for each row execute function public.set_updated_at();

create trigger set_work_records_updated_at
before update on public.work_records
for each row execute function public.set_updated_at();

create trigger set_work_record_skills_updated_at
before update on public.work_record_skills
for each row execute function public.set_updated_at();

create trigger set_verification_records_updated_at
before update on public.verification_records
for each row execute function public.set_updated_at();

create trigger set_profile_shares_updated_at
before update on public.profile_shares
for each row execute function public.set_updated_at();

-- =====================================================
-- 15. ROW LEVEL SECURITY
-- =====================================================

alter table public.worker_profiles enable row level security;
alter table public.skills enable row level security;
alter table public.work_records enable row level security;
alter table public.work_record_skills enable row level security;
alter table public.evidence_items enable row level security;
alter table public.verification_records enable row level security;
alter table public.profile_shares enable row level security;
alter table public.profile_share_records enable row level security;
alter table public.profile_share_skills enable row level security;
alter table public.profile_share_evidence enable row level security;
alter table public.audit_logs enable row level security;

-- =====================================================
-- 16. WORKER PROFILE POLICIES
-- =====================================================

create policy "worker can view own profile"
on public.worker_profiles
for select
to authenticated
using (user_id = (select auth.uid()));

create policy "worker can create own profile"
on public.worker_profiles
for insert
to authenticated
with check (user_id = (select auth.uid()));

create policy "worker can update own profile"
on public.worker_profiles
for update
to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

create policy "worker can delete own profile"
on public.worker_profiles
for delete
to authenticated
using (user_id = (select auth.uid()));

-- =====================================================
-- 17. SKILL CATALOGUE POLICIES
-- =====================================================

create policy "users can view active skills"
on public.skills
for select
to anon, authenticated
using (is_active = true);

-- Skill catalogue changes must be made through
-- an authorised administrative process.

-- =====================================================
-- 18. WORK RECORD POLICIES
-- =====================================================

create policy "worker can view own work records"
on public.work_records
for select
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = work_records.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can create own work records"
on public.work_records
for insert
to authenticated
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = work_records.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can update own work records"
on public.work_records
for update
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = work_records.worker_profile_id
      and p.user_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = work_records.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can delete own work records"
on public.work_records
for delete
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = work_records.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

-- =====================================================
-- 19. WORK RECORD SKILL POLICIES
-- =====================================================

create policy "worker can view own skill connections"
on public.work_record_skills
for select
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = work_record_skills.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can create own skill connections"
on public.work_record_skills
for insert
to authenticated
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = work_record_skills.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can update own skill connections"
on public.work_record_skills
for update
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = work_record_skills.worker_profile_id
      and p.user_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = work_record_skills.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can delete own skill connections"
on public.work_record_skills
for delete
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = work_record_skills.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

-- =====================================================
-- 20. EVIDENCE POLICIES
-- =====================================================

create policy "worker can view own evidence metadata"
on public.evidence_items
for select
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = evidence_items.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can add own evidence metadata"
on public.evidence_items
for insert
to authenticated
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = evidence_items.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can update own evidence metadata"
on public.evidence_items
for update
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = evidence_items.worker_profile_id
      and p.user_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = evidence_items.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can delete own evidence metadata"
on public.evidence_items
for delete
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = evidence_items.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

-- =====================================================
-- 21. VERIFICATION POLICIES
-- =====================================================

create policy "worker can view own verification records"
on public.verification_records
for select
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = verification_records.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

-- No client insert/update/delete policies are provided.
-- Verification changes must use an authorised process.

-- =====================================================
-- 22. PROFILE SHARE POLICIES
-- =====================================================

create policy "worker can view own profile shares"
on public.profile_shares
for select
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_shares.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can create own profile shares"
on public.profile_shares
for insert
to authenticated
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_shares.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can update own profile shares"
on public.profile_shares
for update
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_shares.worker_profile_id
      and p.user_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_shares.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can delete own profile shares"
on public.profile_shares
for delete
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_shares.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

-- =====================================================
-- 23. SHARE SELECTION POLICIES
-- =====================================================

create policy "worker can view own shared records"
on public.profile_share_records
for select
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_share_records.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can manage own shared records"
on public.profile_share_records
for all
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_share_records.worker_profile_id
      and p.user_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_share_records.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can view own shared skills"
on public.profile_share_skills
for select
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_share_skills.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can manage own shared skills"
on public.profile_share_skills
for all
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_share_skills.worker_profile_id
      and p.user_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_share_skills.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can view own shared evidence"
on public.profile_share_evidence
for select
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_share_evidence.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

create policy "worker can manage own shared evidence"
on public.profile_share_evidence
for all
to authenticated
using (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_share_evidence.worker_profile_id
      and p.user_id = (select auth.uid())
  )
)
with check (
  exists (
    select 1
    from public.worker_profiles p
    where p.id = profile_share_evidence.worker_profile_id
      and p.user_id = (select auth.uid())
  )
);

-- =====================================================
-- 24. AUDIT LOG POLICIES
-- =====================================================

-- RLS is enabled, but no user-facing policies are created.
-- Audit writes are handled by trusted server-side processes.
-- Audit data is not publicly readable.

-- =====================================================
-- END OF INITIAL MIGRATION
-- =====================================================
```

---

# 7. CARPENTER SKILL SEED DATA

**File location:** `supabase/seed.sql`

This file adds the initial carpenter skill catalogue.

```sql
insert into public.skills
(slug, skill_name, category, description, occupation)
values

(
  'furniture-assembly',
  'Furniture Assembly',
  'Furniture Assembly',
  'Assembling furniture components.',
  'Carpenter'
),

(
  'table-assembly',
  'Table Assembly',
  'Furniture Assembly',
  'Assembling wooden tables.',
  'Carpenter'
),

(
  'chair-assembly',
  'Chair Assembly',
  'Furniture Assembly',
  'Assembling wooden chairs.',
  'Carpenter'
),

(
  'cupboard-assembly',
  'Cupboard Assembly',
  'Furniture Assembly',
  'Assembling cupboard components.',
  'Carpenter'
),

(
  'furniture-repair',
  'Furniture Repair',
  'Furniture Repair',
  'Repairing damaged furniture.',
  'Carpenter'
),

(
  'chair-repair',
  'Chair Repair',
  'Furniture Repair',
  'Repairing wooden chairs.',
  'Carpenter'
),

(
  'table-repair',
  'Table Repair',
  'Furniture Repair',
  'Repairing wooden tables.',
  'Carpenter'
),

(
  'wood-measuring',
  'Wood Measuring',
  'Measurement and Marking',
  'Measuring wood dimensions.',
  'Carpenter'
),

(
  'wood-marking',
  'Wood Marking',
  'Measurement and Marking',
  'Marking measurements on wood.',
  'Carpenter'
),

(
  'wood-cutting',
  'Wood Cutting',
  'Wood Cutting',
  'Preparing and cutting wood for a project.',
  'Carpenter'
),

(
  'wood-sanding',
  'Wood Sanding',
  'Wood Finishing',
  'Preparing wooden surfaces through sanding.',
  'Carpenter'
),

(
  'wood-finishing',
  'Wood Finishing',
  'Wood Finishing',
  'Applying finishing products to wooden surfaces when reported.',
  'Carpenter'
),

(
  'furniture-installation',
  'Furniture Installation',
  'Installation',
  'Installing furniture and wooden fittings.',
  'Carpenter'
),

(
  'wooden-shelf-creation',
  'Wooden Shelf Creation',
  'Woodworking',
  'Creating wooden shelves.',
  'Carpenter'
),

(
  'wooden-product-creation',
  'Wooden Product Creation',
  'Woodworking',
  'Creating wooden products.',
  'Carpenter'
)

on conflict (slug) do nothing;
```

---

# 8. SUPABASE STORAGE STRUCTURE

The actual files must not be stored directly in database rows.

Use this private Supabase Storage bucket:

```text
worker-evidence/
│
└── USER_ID/
    │
    └── WORKER_PROFILE_ID/
        │
        ├── EVIDENCE_ID_image.jpg
        ├── EVIDENCE_ID_document.pdf
        └── EVIDENCE_ID_photo.png
```

## 8.1 Storage Rules

- Bucket name: `worker-evidence`
- Public bucket: No
- Maximum file size for MVP: 10 MB
- Allowed types:
  - image/jpeg
  - image/png
  - image/webp
  - application/pdf

The maximum file size and allowed types must also be checked by the backend.

## 8.2 Storage Security Policies

Apply these policies to `storage.objects` in Supabase.

```sql
create policy "Users can read their own evidence files"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'worker-evidence'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users can upload their own evidence files"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'worker-evidence'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users can update their own evidence files"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'worker-evidence'
  and (storage.foldername(name))[1] = (select auth.uid())::text
)
with check (
  bucket_id = 'worker-evidence'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Users can delete their own evidence files"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'worker-evidence'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);
```

The bucket must be created as a private bucket in Supabase. Do not create a public bucket for private evidence.

---

# 9. DATABASE SECURITY RULES

## 9.1 Authentication

Supabase Auth manages:

- User accounts.
- Passwords.
- Authentication sessions.
- Password reset.
- Email verification, if enabled.

Do not create your own password table.

## 9.2 Row Level Security

RLS must remain enabled on every private table.

A worker must never be able to access another worker's private:

- Profile.
- Work records.
- Evidence.
- Skill connections.
- Sharing settings.
- Verification records.

## 9.3 Public Profile Access

Public profiles must not receive direct unrestricted access to database tables.

The public profile API must:

1. Receive the sharing token.
2. Hash the token.
3. Find the matching share.
4. Check whether the share is active.
5. Check whether the share has expired.
6. Read only selected records and skills.
7. Read only selected evidence.
8. Remove private fields.
9. Return a safe public response.

The server should use a restricted response object instead of returning complete database rows.

## 9.4 Service Role Key

The Supabase service role key:

- Must only be used on the server.
- Must never appear in a `NEXT_PUBLIC_` variable.
- Must never be imported into client components.
- Must never be committed to GitHub.

## 9.5 Evidence Security

- Evidence files stay private by default.
- Only the owner can access private files.
- Public evidence access requires explicit selection.
- Public access should use short-lived signed URLs.
- The public profile API must never reveal private storage paths.

---

# 10. SKILLTRACE GRAPH DATA MAPPING

The graph should be generated from the database.

Example:

```text
WORKER PROFILE
      |
      |
      v
WORK RECORD: Chair Repair
      |
      +--------------------+
      |                    |
      v                    v
SKILL: Furniture Repair   SKILL: Woodworking
      |                    |
      +----------+---------+
                 |
                 v
          EVIDENCE ITEM
```

## Graph Data Source

| Graph element | Database source |
|---|---|
| Worker | worker_profiles |
| Work record | work_records |
| Skill | skills |
| Work-to-skill link | work_record_skills |
| Evidence | evidence_items |
| Verification label | verification_records |

The graph is a visual representation of database relationships. It is not a separate source of truth.

---

# 11. DATA LIFECYCLE

## 11.1 Creating a Work Record

1. Worker provides voice or text input.
2. AI extracts work information.
3. Backend validates AI output.
4. Worker reviews the information.
5. Worker confirms the record.
6. Backend saves the work record.
7. Skill suggestions are mapped to catalogue entries.
8. Confirmed skill links are saved.
9. Dashboard and graph data refresh.

## 11.2 Uploading Evidence

1. Worker selects a file.
2. Frontend checks file type and size.
3. File uploads to private storage.
4. Backend checks ownership and file reference.
5. Evidence metadata is inserted.
6. Evidence appears in the relevant work record.

## 11.3 Sharing a Profile

1. Worker selects information to share.
2. Backend creates a secure random sharing token.
3. Backend stores only its hash.
4. Worker receives the link and QR code.
5. Viewer opens the public profile.
6. Backend checks the share token.
7. Only selected information is returned.

## 11.4 Deleting a Work Record

1. Worker requests deletion.
2. Backend checks ownership.
3. Backend handles related evidence and verification records.
4. Related skill connections are removed through cascading rules.
5. Record is deleted or archived according to the action selected.
6. Dashboard and graph refresh.

For a permanent deletion, the associated storage files must also be removed through the backend. Database cascades do not automatically remove files from Supabase Storage.

---

# 12. DATABASE VALIDATION CHECKLIST

Before moving to the frontend integration, verify:

- [ ] Supabase project is created.
- [ ] Authentication is enabled.
- [ ] Initial migration runs successfully.
- [ ] All database tables exist.
- [ ] All primary keys exist.
- [ ] All foreign keys exist.
- [ ] Indexes are created.
- [ ] Updated-at triggers work.
- [ ] RLS is enabled on all private tables.
- [ ] Workers cannot read other workers' records.
- [ ] Skill catalogue seed data is inserted.
- [ ] Private evidence bucket exists.
- [ ] Storage policies work.
- [ ] Profile share relationships work.
- [ ] Public access returns only selected information.
- [ ] Service role key remains private.

---

# 13. FUTURE DATABASE EXPANSION

After the first carpenter prototype works properly, the database can be expanded to support:

- Multiple occupations.
- More skill catalogues.
- Additional languages.
- Employer accounts.
- Consent-based external confirmation.
- Formal credential sources.
- Advanced audit history.
- Background AI processing jobs.
- Worker activity analytics.
- Additional evidence types.

Do not add unnecessary tables before the related feature is implemented and tested.

---

# 14. FINAL DATABASE DEFINITION

KaushalTrace uses Supabase PostgreSQL as the central source of truth for worker profiles, work records, skills, evidence, verification information and profile-sharing permissions.

The SkillTrace graph is built from real database relationships. Workers own their private records and control what information is shared publicly. AI suggestions remain separate from user-confirmed information and formal verification.

**Database principle: Every skill connection must lead back to an actual work record, and every shared item must be approved by the worker.**
