-- =========================================================================
-- KaushalTrace - Master Supabase / PostgreSQL Schema Migration
-- Matches Official ER Diagram & Architecture: Zero-State Production Ready
-- =========================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Users & Artisan Accounts Table (Authentication & Sequential ID Verification)
CREATE SEQUENCE IF NOT EXISTS artisan_id_seq START WITH 1 INCREMENT BY 1;

CREATE TABLE IF NOT EXISTS public.artisan_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    artisan_id VARCHAR(50) UNIQUE NOT NULL DEFAULT ('KT-ART-' || LPAD(nextval('artisan_id_seq')::text, 7, '0')),
    artisan_num_id VARCHAR(50) UNIQUE NOT NULL DEFAULT LPAD(currval('artisan_id_seq')::text, 7, '0'),
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    occupation VARCHAR(100) NOT NULL DEFAULT 'Carpenter',
    experience_years VARCHAR(50) DEFAULT '3 Years',
    city VARCHAR(100) DEFAULT 'Jaipur',
    state VARCHAR(100) DEFAULT 'Rajasthan',
    service_skills TEXT[] DEFAULT '{}',
    bio TEXT,
    role VARCHAR(20) DEFAULT 'worker',
    is_verified BOOLEAN DEFAULT false,
    profile_status VARCHAR(20) DEFAULT 'Private',
    avatar_url VARCHAR(500),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_artisan_lookup ON public.artisan_accounts(email, artisan_id, artisan_num_id);

CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    auth_provider VARCHAR(50) DEFAULT 'email',
    role VARCHAR(50) DEFAULT 'worker', -- 'worker', 'admin', 'verifier'
    email_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Worker Profiles (Artisan Personal & Professional Credentials)
CREATE TABLE IF NOT EXISTS public.worker_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    worker_id VARCHAR(50) UNIQUE NOT NULL, -- e.g. WR-10001
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    whatsapp VARCHAR(50),
    profile_photo_url VARCHAR(500),
    bio TEXT,
    occupation VARCHAR(100) DEFAULT 'Carpenter',
    preferred_language VARCHAR(50) DEFAULT 'hi',
    city VARCHAR(100) DEFAULT 'Jaipur',
    state VARCHAR(100) DEFAULT 'Rajasthan',
    experience_years VARCHAR(50) DEFAULT '3 Years',
    profile_completion INT DEFAULT 75,
    is_verified BOOLEAN DEFAULT false,
    is_public BOOLEAN DEFAULT true,
    profile_views INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Worker Settings
CREATE TABLE IF NOT EXISTS public.worker_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    worker_profile_id UUID REFERENCES public.worker_profiles(id) ON DELETE CASCADE,
    voice_language VARCHAR(50) DEFAULT 'hi',
    notification_preferences JSONB DEFAULT '{"in_app": true, "sms": true, "email": true}'::jsonb,
    privacy_preferences JSONB DEFAULT '{"show_phone": true, "show_location": true}'::jsonb,
    share_defaults JSONB DEFAULT '{"include_skills": true, "include_records": true, "include_evidence": true}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Skill Categories & Skills
CREATE TABLE IF NOT EXISTS public.skill_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES public.skill_categories(id) ON DELETE SET NULL,
    name VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Work Records (Core Artisan Work Portfolio)
CREATE TABLE IF NOT EXISTS public.work_records (
    id VARCHAR(50) PRIMARY KEY, -- e.g. WR-0001
    worker_profile_id UUID REFERENCES public.worker_profiles(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    input_type VARCHAR(20) DEFAULT 'voice', -- 'voice' or 'manual'
    source_transcript TEXT,
    work_date DATE DEFAULT CURRENT_DATE,
    location VARCHAR(255),
    customer_name VARCHAR(255),
    work_type VARCHAR(100) DEFAULT 'Table Assembly',
    earnings NUMERIC(10, 2) DEFAULT 0.00,
    status VARCHAR(50) DEFAULT 'needs_review', -- 'draft', 'needs_review', 'verified', 'rejected'
    ai_processed BOOLEAN DEFAULT true,
    risk_flag VARCHAR(20) DEFAULT 'Low', -- 'Low', 'Medium', 'High'
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Work Tasks, Tools, Materials (Normalized AI Extractions)
CREATE TABLE IF NOT EXISTS public.work_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    work_record_id VARCHAR(50) REFERENCES public.work_records(id) ON DELETE CASCADE,
    task_name VARCHAR(255) NOT NULL,
    task_order INT DEFAULT 1
);

CREATE TABLE IF NOT EXISTS public.work_tools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    work_record_id VARCHAR(50) REFERENCES public.work_records(id) ON DELETE CASCADE,
    tool_name VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.work_materials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    work_record_id VARCHAR(50) REFERENCES public.work_records(id) ON DELETE CASCADE,
    material_name VARCHAR(255) NOT NULL
);

-- 7. Work Record Skills (Junction Table)
CREATE TABLE IF NOT EXISTS public.work_record_skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    work_record_id VARCHAR(50) REFERENCES public.work_records(id) ON DELETE CASCADE,
    skill_id UUID REFERENCES public.skills(id) ON DELETE CASCADE,
    source_type VARCHAR(50) DEFAULT 'AI_EXTRACTION', -- 'AI_EXTRACTION', 'MANUAL_CLAIM'
    confidence_score NUMERIC(5, 2) DEFAULT 0.95,
    confirmed_by_worker BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Evidence Files (Photos, Videos, PDFs, Audio)
CREATE TABLE IF NOT EXISTS public.evidence_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    worker_profile_id UUID REFERENCES public.worker_profiles(id) ON DELETE CASCADE,
    work_record_id VARCHAR(50) REFERENCES public.work_records(id) ON DELETE SET NULL,
    file_type VARCHAR(20) DEFAULT 'image', -- 'image', 'video', 'document', 'audio'
    file_url VARCHAR(500) NOT NULL,
    thumbnail_url VARCHAR(500),
    caption TEXT,
    visibility VARCHAR(50) DEFAULT 'Public', -- 'Public', 'Verified Users', 'Private'
    uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Verification Requests & Decisions (Admin Verification Pipeline)
CREATE TABLE IF NOT EXISTS public.verification_requests (
    id VARCHAR(50) PRIMARY KEY, -- e.g. VR-2025-0001
    worker_profile_id UUID REFERENCES public.worker_profiles(id) ON DELETE CASCADE,
    work_record_id VARCHAR(50) REFERENCES public.work_records(id) ON DELETE SET NULL,
    evidence_file_id UUID REFERENCES public.evidence_files(id) ON DELETE SET NULL,
    type VARCHAR(50) DEFAULT 'profile_skills', -- 'profile_skills' or 'work_record'
    claimed_skills JSONB DEFAULT '[]'::jsonb,
    status VARCHAR(50) DEFAULT 'Pending Review', -- 'Pending Review', 'Approved', 'Flagged', 'Rejected'
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    reviewed_at TIMESTAMPTZ,
    assigned_admin_id UUID REFERENCES public.users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS public.verification_decisions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    verification_request_id VARCHAR(50) REFERENCES public.verification_requests(id) ON DELETE CASCADE,
    admin_user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    decision VARCHAR(50) NOT NULL, -- 'Approved', 'Rejected', 'Requested Changes'
    notes TEXT,
    decided_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Public Shares & Share Items (kaushaltrace.vercel.app/p/{token})
CREATE TABLE IF NOT EXISTS public.public_shares (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    worker_profile_id UUID REFERENCES public.worker_profiles(id) ON DELETE CASCADE,
    share_token VARCHAR(100) UNIQUE NOT NULL, -- e.g. KT-7F3D2B
    share_type VARCHAR(50) DEFAULT 'portfolio',
    views INT DEFAULT 0,
    expires_at TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.public_share_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    public_share_id UUID REFERENCES public.public_shares(id) ON DELETE CASCADE,
    work_record_id VARCHAR(50) REFERENCES public.work_records(id) ON DELETE SET NULL,
    skill_id UUID REFERENCES public.skills(id) ON DELETE SET NULL,
    evidence_file_id UUID REFERENCES public.evidence_files(id) ON DELETE SET NULL
);

-- 11. System Logs (Notifications, Audits, AI Logs)
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    type VARCHAR(50) DEFAULT 'verification',
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id VARCHAR(100) NOT NULL,
    action VARCHAR(50) NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed Initial Master Woodworking Skills
INSERT INTO public.skill_categories (name, description) VALUES
('Furniture Making', 'Construction, repair, and assembly of home and office furniture')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.skills (name, description) VALUES
('Table Assembly', 'Assembling dining, study, and coffee tables with joinery alignment'),
('Furniture Repair', 'Fixing loose joints, cracked wood, broken legs, and dowels'),
('Wood Cutting', 'Hand saw, circular saw, and precision dimensioning of lumber'),
('Installation', 'Mounting cabinets, wall shelves, architectural fittings'),
('Wood Finishing', 'Sandpaper sanding, staining, polyurethane coating, and polishing'),
('Custom Woodwork', 'Bespoke cabinetry, wood carving, and specialized joinery')
ON CONFLICT (name) DO NOTHING;

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.worker_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.work_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.verification_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.evidence_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.public_shares ENABLE ROW LEVEL SECURITY;

-- Allow public read access to active public shares & public profiles
CREATE POLICY "Public profiles are viewable by everyone" ON public.worker_profiles
FOR SELECT USING (is_public = true);

CREATE POLICY "Public shares are viewable by everyone" ON public.public_shares
FOR SELECT USING (is_active = true);
