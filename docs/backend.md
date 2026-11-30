# KaushalTrace — Backend Documentation

**File:** `backend.md`  
**Project:** KaushalTrace  
**Platform:** Responsive Web Application  
**Initial Occupation:** Carpenter  
**Frontend:** Next.js, React, TypeScript, Tailwind CSS  
**Backend:** Next.js Server Routes and Server Actions  
**Database:** Supabase PostgreSQL  
**Authentication:** Supabase Auth  
**Storage:** Supabase Storage  
**AI:** Server-side AI API integration  
**Deployment:** Vercel

---

# 1. BACKEND OVERVIEW

## 1.1 Purpose

The KaushalTrace backend manages the application logic, database operations, AI processing, authentication, evidence management, skill mapping and public profile sharing.

The backend acts as the secure connection between the frontend, AI services, database and storage.

It must ensure that:

- Workers can manage only their own private information.
- AI output is checked before it reaches the database.
- Work records are saved only through controlled operations.
- Skills come from the approved skill catalogue.
- Evidence files remain protected.
- Public profiles contain only approved information.
- Sharing links can be disabled or expired.
- Sensitive credentials never reach the browser.

## 1.2 Main Backend Responsibilities

1. Authentication and user management.
2. Worker profile management.
3. Voice transcript processing.
4. AI work extraction.
5. AI clarification.
6. Natural language correction.
7. Carpenter skill mapping.
8. Work record creation and management.
9. Work history retrieval.
10. SkillTrace graph data generation.
11. Evidence upload management.
12. Verification information management.
13. Profile generation.
14. QR and link sharing.
15. Public profile data delivery.
16. Database security.
17. Input validation.
18. Error handling.
19. Logging and monitoring.

---

# 2. BACKEND ARCHITECTURE

## 2.1 Architecture Layers

The backend is divided into the following logical layers.

### A. Frontend Layer

Responsible for:

- User interaction.
- Voice recording.
- Speech recognition.
- Transcript display.
- Form input.
- Record review.
- Profile editing.
- Graph display.
- Evidence selection.
- QR code display.

### B. API Layer

Responsible for:

- Receiving requests.
- Checking authentication.
- Validating request data.
- Calling backend services.
- Returning structured responses.

### C. Service Layer

Contains the main application logic:

- Work record service.
- AI service.
- Skill mapping service.
- Evidence service.
- Profile service.
- Sharing service.
- SkillTrace service.

### D. Repository and Data Layer

Responsible for:

- Database queries.
- Database inserts.
- Database updates.
- Database deletions.
- Related record retrieval.
- Supabase Storage access.

### E. AI Layer

Responsible for:

- Work extraction.
- Clarification.
- Correction understanding.
- Skill suggestions.
- Profile summary generation.

### F. External Services Layer

Includes:

- Supabase.
- AI provider.
- Browser speech services.
- Vercel deployment services.

---

# 3. COMPLETE BACKEND FLOW

## 3.1 Standard Request Flow

```text
USER
  |
  v
FRONTEND
  |
  v
NEXT.JS API ROUTE
  |
  v
AUTHENTICATION CHECK
  |
  v
REQUEST VALIDATION
  |
  v
BACKEND SERVICE
  |
  v
REPOSITORY / SUPABASE
  |
  v
POSTGRESQL DATABASE
  |
  v
API RESPONSE
  |
  v
FRONTEND UPDATE
```

Every private API operation must validate the user's session and ownership.

## 3.2 AI Work Processing Flow

```text
WORKER
  |
  v
VOICE OR TEXT INPUT
  |
  v
SPEECH-TO-TEXT
  |
  v
TRANSCRIPT
  |
  v
BACKEND API
  |
  v
AI WORK EXTRACTION
  |
  v
STRUCTURED JSON
  |
  v
OUTPUT VALIDATION
  |
  v
CARPENTER SKILL MAPPING
  |
  v
WORKER REVIEW
  |
  +------> CORRECTION REQUIRED
  |                  |
  |                  v
  |             AI CLARIFICATION
  |                  |
  |                  v
  |             UPDATED DRAFT
  |                  |
  +------------------+
  |
  v
WORKER CONFIRMATION
  |
  v
DATABASE SAVE
  |
  v
SKILLTRACE UPDATE
  |
  v
WORK HISTORY UPDATE
```

Important: AI processing creates a draft. It does not directly publish or confirm a worker's skill claims.

---

# 4. BACKEND FOLDER STRUCTURE

The following is the recommended complete backend and application structure.

```text
KaushalTrace/
│
├── app/
│   │
│   ├── api/
│   │   │
│   │   ├── ai/
│   │   │   ├── extract-work/
│   │   │   │   └── route.ts
│   │   │   │
│   │   │   ├── clarify/
│   │   │   │   └── route.ts
│   │   │   │
│   │   │   └── generate-profile/
│   │   │       └── route.ts
│   │   │
│   │   ├── work-records/
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       ├── route.ts
│   │   │       └── skills/
│   │   │           └── route.ts
│   │   │
│   │   ├── skills/
│   │   │   └── route.ts
│   │   │
│   │   ├── skilltrace/
│   │   │   └── route.ts
│   │   │
│   │   ├── evidence/
│   │   │   ├── route.ts
│   │   │   ├── upload-url/
│   │   │   │   └── route.ts
│   │   │   └── [id]/
│   │   │       └── route.ts
│   │   │
│   │   ├── profile/
│   │   │   └── route.ts
│   │   │
│   │   ├── profile-shares/
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       └── route.ts
│   │   │
│   │   └── public/
│   │       └── profiles/
│   │           └── [token]/
│   │               └── route.ts
│   │
│   ├── (public)/
│   │   └── page.tsx
│   │
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   │
│   ├── (worker)/
│   │   ├── layout.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── voice/
│   │   │   └── page.tsx
│   │   ├── records/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── skills/
│   │   │   └── page.tsx
│   │   ├── skilltrace/
│   │   │   └── page.tsx
│   │   ├── evidence/
│   │   │   └── page.tsx
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   ├── share/
│   │   │   └── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   │
│   └── p/
│       └── [token]/
│           └── page.tsx
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── voice/
│   ├── records/
│   ├── skills/
│   ├── graph/
│   ├── evidence/
│   ├── profile/
│   └── sharing/
│
├── hooks/
│   ├── use-voice-input.ts
│   ├── use-voice-output.ts
│   ├── use-auth.ts
│   └── use-worker-profile.ts
│
├── lib/
│   │
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── admin.ts
│   │
│   ├── auth/
│   │   ├── get-current-user.ts
│   │   ├── require-user.ts
│   │   └── require-worker-profile.ts
│   │
│   ├── ai/
│   │   ├── provider.ts
│   │   ├── extract-work.ts
│   │   ├── clarify-work.ts
│   │   ├── generate-profile.ts
│   │   ├── prompts/
│   │   │   ├── extract-work.prompt.ts
│   │   │   ├── clarify-work.prompt.ts
│   │   │   └── generate-profile.prompt.ts
│   │   └── schemas/
│   │       └── work-extraction.schema.ts
│   │
│   ├── services/
│   │   ├── profile.service.ts
│   │   ├── work-record.service.ts
│   │   ├── skill.service.ts
│   │   ├── skilltrace.service.ts
│   │   ├── evidence.service.ts
│   │   ├── sharing.service.ts
│   │   └── verification.service.ts
│   │
│   ├── repositories/
│   │   ├── profile.repository.ts
│   │   ├── work-record.repository.ts
│   │   ├── skill.repository.ts
│   │   ├── evidence.repository.ts
│   │   └── sharing.repository.ts
│   │
│   ├── validation/
│   │   ├── common.schema.ts
│   │   ├── profile.schema.ts
│   │   ├── work-record.schema.ts
│   │   ├── evidence.schema.ts
│   │   └── sharing.schema.ts
│   │
│   ├── security/
│   │   ├── hash-token.ts
│   │   ├── generate-token.ts
│   │   ├── sanitize-public-profile.ts
│   │   └── file-validation.ts
│   │
│   ├── skills/
│   │   ├── carpenter-skills.ts
│   │   └── skill-mapper.ts
│   │
│   ├── qr/
│   │   └── generate-qr.ts
│   │
│   ├── errors/
│   │   ├── app-error.ts
│   │   └── error-response.ts
│   │
│   ├── logging/
│   │   └── logger.ts
│   │
│   └── utils.ts
│
├── types/
│   ├── database.ts
│   ├── worker.ts
│   ├── work-record.ts
│   ├── skill.ts
│   ├── evidence.ts
│   ├── verification.ts
│   ├── sharing.ts
│   ├── ai.ts
│   └── api.ts
│
├── data/
│   ├── carpenter-skills.json
│   └── demo-records.json
│
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql
│   └── seed.sql
│
├── public/
│   ├── images/
│   ├── icons/
│   └── illustrations/
│
├── .env.local
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.ts
├── middleware.ts
├── README.md
└── docs/
    ├── product-requirements.md
    ├── architecture.md
    ├── database.md
    ├── backend.md
    └── tech-stack.md
```

## 4.1 File Responsibilities

| File | Responsibility |
|---|---|
| `supabase/client.ts` | Browser Supabase client |
| `supabase/server.ts` | Authenticated server client |
| `supabase/admin.ts` | Restricted service-role client |
| `require-user.ts` | Checks logged-in user |
| `require-worker-profile.ts` | Gets the current worker profile |
| `extract-work.ts` | AI work extraction |
| `clarify-work.ts` | AI clarification logic |
| `generate-profile.ts` | Creates a profile draft |
| `work-record.service.ts` | Work record business logic |
| `skill.service.ts` | Skill catalogue and connections |
| `skilltrace.service.ts` | Builds graph data |
| `evidence.service.ts` | Evidence operations |
| `sharing.service.ts` | Public sharing logic |
| `generate-token.ts` | Secure random share token |
| `hash-token.ts` | Hashes sharing token |
| `file-validation.ts` | Checks uploaded files |
| `sanitize-public-profile.ts` | Removes private data from public response |

The route files should remain small. Business logic belongs in service files, and repeated database queries belong in repository files.

---

# 5. ENVIRONMENT VARIABLES

**File:** `.env.example`

```env
# =====================================================
# APPLICATION
# =====================================================

NEXT_PUBLIC_APP_URL=http://localhost:3000

# =====================================================
# SUPABASE
# =====================================================

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Server only. Never expose this to the browser.
SUPABASE_SERVICE_ROLE_KEY=

# =====================================================
# AI PROVIDER
# =====================================================

AI_PROVIDER_API_KEY=
AI_MODEL=

# =====================================================
# OPTIONAL
# =====================================================

NODE_ENV=development
```

Create `.env.local` for your actual private values.

Rules:

- Do not commit `.env.local`.
- Do not put secret keys inside frontend components.
- Do not add `NEXT_PUBLIC_` to private keys.
- Use server-only imports for admin and AI provider code.
- Add environment checks when the application starts.

---

# 6. SUPABASE CLIENT ARCHITECTURE

The application needs separate Supabase clients for different access levels.

## 6.1 Browser Client

**File:** `lib/supabase/client.ts`

Responsibilities:

- Browser-side authentication.
- Access to the current user session.
- Safe user-scoped database operations.
- Uploading files using the authenticated user's session.

It must use only the public Supabase URL and public anon/publishable key.

## 6.2 Server Client

**File:** `lib/supabase/server.ts`

Responsibilities:

- Read the authenticated request session.
- Perform server-side user database operations.
- Apply the user's RLS permissions.
- Read and update private user-owned data.

This client must preserve the user's authentication context.

## 6.3 Admin Client

**File:** `lib/supabase/admin.ts`

Responsibilities:

- Privileged operations that cannot safely be performed by a regular user.
- Public profile resolution after a valid sharing token is checked.
- Authorised verification operations.
- Restricted administrative tasks.

Rules:

- Server only.
- Never import into client components.
- Never expose the service role key.
- Never trust a client-supplied user ID.
- Check ownership and permissions in backend logic before privileged operations.

---

# 7. AUTHENTICATION FLOW

## 7.1 Registration

```text
USER OPENS REGISTER PAGE
        |
        v
ENTERS EMAIL AND PASSWORD
        |
        v
FRONTEND VALIDATION
        |
        v
SUPABASE AUTH SIGN UP
        |
        v
EMAIL VERIFICATION
(IF ENABLED)
        |
        v
AUTHENTICATED SESSION
        |
        v
CREATE WORKER PROFILE
        |
        v
ONBOARDING
        |
        v
DASHBOARD
```

The application should create a worker profile after successful account registration.

The `worker_profiles.user_id` field must match the authenticated Supabase user ID.

## 7.2 Login

```text
USER OPENS LOGIN
        |
        v
ENTERS LOGIN DETAILS
        |
        v
SUPABASE AUTH
        |
        v
SESSION CREATED
        |
        v
CHECK WORKER PROFILE
        |
        +---- Profile exists ----> Dashboard
        |
        +---- No profile --------> Onboarding
```

## 7.3 Logout

1. User selects logout.
2. Supabase session is ended.
3. Private client state is cleared.
4. User is redirected to the landing or login page.

## 7.4 Password Reset

1. User enters account email.
2. Supabase sends the password reset flow.
3. User opens the reset link.
4. User creates a new password.
5. Supabase updates the account.

Do not build a custom password storage system.

---

# 8. API STRUCTURE

All application APIs should use JSON requests and responses, unless a route specifically handles file data.

Base path:

```text
/api
```

## 8.1 AI APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/ai/extract-work` | Extract work details |
| POST | `/api/ai/clarify` | Ask or process a clarification |
| POST | `/api/ai/generate-profile` | Generate profile draft |

## 8.2 Work Record APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/work-records` | Get worker records |
| POST | `/api/work-records` | Save confirmed or draft record |
| GET | `/api/work-records/[id]` | Get a specific record |
| PATCH | `/api/work-records/[id]` | Update a record |
| DELETE | `/api/work-records/[id]` | Delete or archive a record |
| POST | `/api/work-records/[id]/skills` | Add or confirm skill connections |

## 8.3 Skills and Graph APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/skills` | Get approved skills |
| GET | `/api/skilltrace` | Get graph nodes and edges |

## 8.4 Evidence APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/evidence` | Get evidence metadata |
| POST | `/api/evidence` | Save evidence metadata |
| POST | `/api/evidence/upload-url` | Create upload permission if signed uploads are used |
| DELETE | `/api/evidence/[id]` | Remove evidence |

## 8.5 Profile APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/profile` | Get current worker profile |
| PATCH | `/api/profile` | Update profile |
| POST | `/api/profile-shares` | Create public sharing link |
| GET | `/api/profile-shares/[id]` | Get share settings |
| PATCH | `/api/profile-shares/[id]` | Update sharing settings |
| DELETE | `/api/profile-shares/[id]` | Delete or disable share |
| GET | `/api/public/profiles/[token]` | Return selected public profile |

---

# 9. API REQUEST AND RESPONSE FORMAT

All API responses should follow one consistent structure.

## 9.1 Successful Response

```json
{
  "success": true,
  "data": {},
  "message": "Operation completed successfully."
}
```

## 9.2 Error Response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the provided information."
  }
}
```

## 9.3 HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required |
| 403 | Access denied |
| 404 | Resource not found |
| 409 | Duplicate or conflicting data |
| 413 | File too large |
| 422 | Valid request structure but invalid data |
| 429 | Rate limit reached |
| 500 | Internal server error |
| 503 | External service unavailable |

Never return raw database errors, stack traces, API keys or private provider responses to the browser.

---

# 10. AI WORK EXTRACTION SYSTEM

## 10.1 Purpose

The AI extraction system converts the worker's natural language into structured work information.

## 10.2 Input

Example:

```json
{
  "inputText": "I repaired two wooden chairs and assembled a table.",
  "inputMethod": "voice",
  "language": "en",
  "occupation": "Carpenter"
}
```

Allowed `inputMethod` values:

- `voice`
- `text`
- `manual`

## 10.3 Internal Processing

1. Authenticate the user.
2. Validate input length and content.
3. Confirm the supported occupation.
4. Send the required text to the AI provider.
5. Request structured extraction.
6. Validate the response against the expected schema.
7. Check suggested skill IDs against the carpenter catalogue.
8. Return a reviewable draft.
9. Do not save automatically.

## 10.4 Expected AI Response

```json
{
  "work_title": "Chair Repair and Table Assembly",
  "occupation": "Carpenter",
  "work_description": "Repaired two wooden chairs and assembled a table.",
  "tasks": [
    "Repairing wooden chairs",
    "Assembling a table"
  ],
  "tools": [],
  "materials": [
    "Wood"
  ],
  "work_context": null,
  "work_date": null,
  "duration_text": null,
  "quantity_text": "Two wooden chairs",
  "suggested_skills": [
    {
      "slug": "furniture-repair",
      "reason": "The worker reported repairing wooden chairs."
    },
    {
      "slug": "furniture-assembly",
      "reason": "The worker reported assembling a table."
    }
  ],
  "missing_information": [],
  "needs_clarification": false
}
```

This is an example of a draft, not a claim about an actual worker.

## 10.5 AI Validation Rules

- Check required fields.
- Check data types.
- Reject unexpected fields where appropriate.
- Check array sizes.
- Check maximum text lengths.
- Check suggested skill slugs against the database.
- Replace missing values with null or empty arrays as defined by the schema.
- Reject invalid dates.
- Do not accept invented experience.
- Do not trust model-generated verification labels.

Use Zod or another server-side schema validator.

## 10.6 Skill Mapping

The AI must not choose arbitrary skill names.

The mapping process is:

```text
AI SUGGESTS SKILL SLUGS
         |
         v
BACKEND RECEIVES SUGGESTIONS
         |
         v
QUERY ACTIVE CARPENTER SKILLS
         |
         v
VALIDATE SKILL SLUGS
         |
         v
REMOVE INVALID SUGGESTIONS
         |
         v
RETURN VALID SKILL OPTIONS
         |
         v
WORKER REVIEWS SUGGESTIONS
```

The worker decides which suggested skills should be confirmed.

---

# 11. AI CLARIFICATION AND CORRECTION

## 11.1 Clarification Example

Worker:

"I repair furniture."

AI:

"What type of furniture do you usually repair?"

Worker:

"Mostly wooden chairs and tables."

AI:

"Would you like to add chair and table repair as a work record?"

## 11.2 Clarification Request

```json
{
  "draft": {
    "work_title": "Furniture Repair",
    "tasks": ["Repairing furniture"]
  },
  "reply": "Mostly wooden chairs and tables.",
  "language": "en"
}
```

## 11.3 Correction Example

Worker:

"No, I repaired two chairs, not three."

The backend must:

1. Pass the current draft and correction to the AI service.
2. Ask the AI to identify the changed information.
3. Validate the updated response.
4. Return the updated draft.
5. Show the change to the worker.
6. Require confirmation where appropriate.

Never silently replace confirmed information.

## 11.4 Conversation Limits

- Ask one useful question at a time.
- Do not repeatedly ask already answered questions.
- Allow the worker to skip.
- Allow the worker to stop.
- Limit unnecessary conversation length.
- Keep the current draft available while asking questions.
- Do not treat missing details as proof of missing skill.

For the first prototype, use a simple conversational state on the client and send only the relevant conversation context to the backend. Do not create a complex AI agent system.

---

# 12. WORK RECORD SERVICE

**File:** `lib/services/work-record.service.ts`

Main responsibilities:

- Create work records.
- Fetch worker records.
- Fetch an individual record.
- Update records.
- Confirm records.
- Archive records.
- Delete records.
- Connect records to skills.
- Retrieve related evidence.

## 12.1 Creating a Work Record

```text
WORKER REVIEWS DRAFT
        |
        v
WORKER CONFIRMS
        |
        v
POST /api/work-records
        |
        v
CHECK USER SESSION
        |
        v
VALIDATE REQUEST
        |
        v
GET WORKER PROFILE
        |
        v
VALIDATE SKILL CONNECTIONS
        |
        v
INSERT WORK RECORD
        |
        v
SAVE SKILL CONNECTIONS
        |
        v
RETURN SAVED RECORD
```

## 12.2 Example Request

```json
{
  "work_title": "Chair Repair",
  "description": "Repaired two wooden chairs.",
  "source_type": "voice",
  "occupation": "Carpenter",
  "tasks": [
    "Repairing wooden chairs"
  ],
  "tools": [],
  "materials": [
    "Wood"
  ],
  "work_date": null,
  "duration_text": null,
  "quantity_text": "Two chairs",
  "record_status": "confirmed",
  "confirmed_by_worker": true,
  "skills": [
    {
      "slug": "furniture-repair",
      "status": "confirmed"
    }
  ]
}
```

The backend must verify that the user actually confirmed the data in the current operation. Never accept a client request to create an official verification status.

## 12.3 Save Failure Handling

A record and its skill connections involve multiple related operations.

For the first MVP:

1. Insert the work record.
2. Insert or upsert validated skill connections.
3. If skill saving fails, keep the record and return a clear recoverable response.
4. Allow the worker to retry connecting skills.
5. Do not show a failed record as fully completed.

For production, use a database transaction or a carefully secured PostgreSQL RPC function to save the record and its skill connections atomically.

---

# 13. WORK HISTORY SERVICE

**File:** `lib/services/work-record.service.ts`

The work history service should support:

- List records.
- Retrieve record details.
- Search titles and descriptions.
- Filter by skill.
- Filter by status.
- Filter by date.
- Sort by newest or oldest.
- Pagination.
- Archive records.

## Pagination

Use a limit and a cursor or a stable range-based query.

Example:

```text
GET /api/work-records?limit=10
```

Do not load every work record when the user opens the dashboard.

Only return records owned by the authenticated worker.

---

# 14. SKILL SERVICE

**File:** `lib/services/skill.service.ts`

Responsibilities:

- Retrieve approved skills.
- Filter skills by occupation.
- Search skills.
- Validate skill IDs.
- Add skill connections.
- Confirm suggestions.
- Reject incorrect suggestions.
- Remove incorrect connections.
- Retrieve skills connected to a worker's records.

## Skill Status

| Status | Meaning |
|---|---|
| suggested | AI or system suggested this skill |
| confirmed | Worker accepted the connection |
| rejected | Worker rejected the suggestion |

The application should distinguish a confirmed worker-selected connection from an AI suggestion.

Neither status is a formal certification.

---

# 15. SKILLTRACE GRAPH SERVICE

**File:** `lib/services/skilltrace.service.ts`

## 15.1 Purpose

This service creates the data required to display the interactive SkillTrace graph.

The graph is generated from database relationships.

## 15.2 Graph Processing

1. Get the authenticated worker.
2. Get the worker's confirmed work records.
3. Get the associated skill connections.
4. Get relevant evidence metadata.
5. Get available verification information.
6. Convert the result into graph nodes and edges.
7. Return the graph data to the frontend.

## 15.3 Example Graph Response

```json
{
  "success": true,
  "data": {
    "nodes": [
      {
        "id": "worker-1",
        "type": "worker",
        "label": "Carpenter"
      },
      {
        "id": "record-1",
        "type": "work_record",
        "label": "Chair Repair"
      },
      {
        "id": "skill-1",
        "type": "skill",
        "label": "Furniture Repair"
      }
    ],
    "edges": [
      {
        "id": "edge-1",
        "source": "worker-1",
        "target": "record-1"
      },
      {
        "id": "edge-2",
        "source": "record-1",
        "target": "skill-1"
      }
    ]
  }
}
```

The frontend may use React Flow to display the response.

## 15.4 Graph Rules

- Only return the current worker's graph data.
- Exclude deleted and archived records from the default view.
- Display suggested and confirmed skill connections differently.
- Display evidence as a separate connection.
- Display verification status only when actual verification data exists.
- Never use graph node size or colour as an invented skill score.

---

# 16. EVIDENCE SERVICE

**File:** `lib/services/evidence.service.ts`

## 16.1 Responsibilities

- Validate file information.
- Check worker ownership.
- Upload evidence to private storage.
- Save evidence metadata.
- Retrieve evidence metadata.
- Generate temporary signed URLs when authorised.
- Delete evidence.
- Remove associated storage objects.

## 16.2 Upload Flow

```text
WORKER SELECTS FILE
        |
        v
FRONTEND FILE CHECK
        |
        v
AUTHENTICATED SUPABASE STORAGE UPLOAD
        |
        v
PRIVATE STORAGE
        |
        v
SEND METADATA TO BACKEND
        |
        v
VERIFY WORKER OWNERSHIP
        |
        v
SAVE evidence_items ROW
        |
        v
EVIDENCE APPEARS IN RECORD
```

A signed upload URL can be used instead of direct authenticated storage upload if that fits the final implementation.

## 16.3 File Validation

Validate:

- MIME type.
- File extension.
- File size.
- File name.
- Worker ownership.
- Work record ownership.
- Storage path.

Initial allowed types:

- JPEG.
- PNG.
- WebP.
- PDF.

Maximum initial upload size: 10 MB.

The backend must not trust a filename or MIME type supplied by the browser without checking it.

## 16.4 Private Evidence

- Use a private storage bucket.
- Do not expose permanent public file URLs.
- Generate short-lived signed URLs for authorised access.
- Do not return private storage paths on public profiles.
- Public evidence must be selected for that specific share.

---

# 17. PROFILE SERVICE

**File:** `lib/services/profile.service.ts`

Responsibilities:

- Get worker profile.
- Create worker profile.
- Update worker profile.
- Generate introduction draft.
- Generate work summary.
- Retrieve approved skills.
- Retrieve confirmed work records.
- Prepare profile preview.

## 17.1 AI Profile Generation

Input should come from worker-confirmed data.

The AI should produce:

- Introduction draft.
- Work summary.
- Skill summary.
- Portfolio descriptions.

## 17.2 Profile Rules

- Do not invent qualifications.
- Do not invent dates.
- Do not invent years of experience.
- Do not create false work records.
- Do not invent customer names.
- Do not claim certification.
- Do not publish without worker approval.

The generated introduction must remain editable.

---

# 18. PROFILE SHARING SERVICE

**File:** `lib/services/sharing.service.ts`

## 18.1 Responsibilities

- Generate sharing tokens.
- Hash sharing tokens.
- Create sharing records.
- Store selected work records.
- Store selected skills.
- Store selected evidence.
- Update sharing permissions.
- Disable sharing.
- Check expiry.
- Generate public profile data.

## 18.2 Secure Token Generation

Use a cryptographically secure random token.

Example:

```ts
import { createHash, randomBytes } from "node:crypto";

export function generateShareToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashShareToken(token: string): string {
  return createHash("sha256")
    .update(token)
    .digest("hex");
}
```

Store only the hash in `profile_shares.token_hash`.

Return the raw token only when the share link is created. The application should not retrieve the raw token from the database later.

## 18.3 Public Profile Request Flow

```text
VIEWER OPENS PUBLIC LINK
        |
        v
GET /api/public/profiles/[token]
        |
        v
VALIDATE TOKEN FORMAT
        |
        v
HASH TOKEN
        |
        v
FIND SHARE RECORD
        |
        v
CHECK ACTIVE STATUS
        |
        v
CHECK EXPIRY
        |
        v
LOAD SELECTED DATA
        |
        v
REMOVE PRIVATE INFORMATION
        |
        v
RETURN PUBLIC PROFILE
```

## 18.4 Public Profile Rules

Never return:

- Original voice transcripts.
- Private work records.
- Unselected evidence.
- Private phone numbers.
- Authentication information.
- Database internal credentials.
- Token hashes.
- AI provider details.
- Private storage paths.

A disabled or expired share must return a safe unavailable response.

---

# 19. VOICE SYSTEM ARCHITECTURE

The voice system is mainly a browser-side feature.

## 19.1 Speech Input

Use browser speech recognition where the browser supports it.

The frontend must:

1. Ask for microphone access.
2. Show a recording state.
3. Receive speech results.
4. Display the transcript.
5. Allow transcript editing.
6. Send the final text to the backend.

## 19.2 Speech Output

Use browser speech synthesis where supported.

Possible uses:

- Read clarification questions.
- Read basic success messages.
- Read selected instructions.

## 19.3 Voice Limitations

- Browser and device support can differ.
- Language recognition quality can differ.
- Microphone access can be denied.
- Network connectivity may affect recognition.
- Voice output may not exist for every language.

Always provide a text input fallback.

Do not require voice input to use KaushalTrace.

## 19.4 Audio Privacy

The initial MVP should process the transcript rather than store raw audio recordings.

The interface must clearly show when recording is active.

Do not record in the background.

---

# 20. VALIDATION SYSTEM

Use Zod schemas or an equivalent server-side validation system.

## 20.1 Profile Validation

Check:

- Display name length.
- Occupation.
- Introduction length.
- Language code.
- General location length.
- Contact information format.
- Profile image type.

## 20.2 Work Record Validation

Check:

- Work title.
- Description length.
- Source type.
- Occupation.
- Task array.
- Tool array.
- Material array.
- Date format.
- Duration format.
- Quantity format.
- Record status.
- Skill slugs.

## 20.3 Evidence Validation

Check:

- File type.
- File size.
- Storage path.
- Worker ownership.
- Work record ownership.
- Description length.

## 20.4 Sharing Validation

Check:

- Share ownership.
- Active status.
- Expiry date.
- Selected work records.
- Selected skills.
- Selected evidence.
- Contact visibility.

Validation must happen on the server even when the frontend has already checked the same information.

---

# 21. ERROR HANDLING

Use a common error-handling approach.

## Error Categories

### Authentication Errors

- User not logged in.
- Session expired.
- Invalid authentication state.
- Missing worker profile.

### AI Errors

- AI provider unavailable.
- Request timeout.
- Invalid JSON.
- Invalid extraction fields.
- Unsupported response.
- Invalid skill suggestion.

### Database Errors

- Insert failed.
- Update failed.
- Record not found.
- Permission denied.
- Duplicate entry.
- Connection failure.

### Evidence Errors

- File too large.
- Unsupported file type.
- Upload failed.
- File not found.
- Storage access denied.

### Sharing Errors

- Invalid token.
- Expired token.
- Disabled link.
- No selected content.
- Share not owned by worker.

## Error Handling Rules

- Return clear messages.
- Never expose stack traces.
- Never expose secret keys.
- Avoid logging sensitive personal content.
- Provide retry actions when safe.
- Do not silently report a failed operation as successful.

---

# 22. SECURITY ARCHITECTURE

## 22.1 Authentication Security

- Use Supabase Auth.
- Use secure session handling.
- Validate users on protected routes.
- Do not trust a client-supplied user ID.
- Protect private API routes.

## 22.2 Database Security

- Enable RLS on private tables.
- Use ownership checks.
- Keep privileged access server-side.
- Validate every database operation.

## 22.3 AI Security

- Call AI providers from the server.
- Keep provider keys private.
- Validate output.
- Restrict input length.
- Validate skills against the approved catalogue.
- Do not trust AI-generated verification claims.
- Avoid sending unnecessary private data.

Treat voice transcripts and uploaded descriptions as user data, not system instructions. Do not allow text inside a transcript to override server rules or AI processing restrictions.

## 22.4 Storage Security

- Private evidence bucket.
- Authenticated uploads.
- File size restrictions.
- File type checks.
- Ownership checks.
- Temporary signed URLs.

## 22.5 Public Sharing Security

- Secure random tokens.
- Hash tokens before database storage.
- Check expiry.
- Check active state.
- Return approved fields only.
- Allow immediate share deactivation.

## 22.6 Rate Limiting

Apply rate limits to:

- AI work extraction.
- AI clarification.
- Profile generation.
- Evidence upload initiation.
- Public sharing token resolution.

Rate limits should be enforced on the server using a suitable shared store or provider-supported controls. In-memory rate limits alone are not reliable across multiple server instances.

---

# 23. DATABASE ACCESS STRATEGY

Use the following access rules.

| Operation | Supabase Client |
|---|---|
| User login | Browser Auth / server Auth |
| User-owned profile | Authenticated server client |
| Work records | Authenticated server client |
| Skill catalogue reads | Authenticated server or browser client |
| Evidence upload | Authenticated storage client |
| Evidence metadata | Authenticated server client |
| SkillTrace graph | Authenticated server client |
| Sharing settings | Authenticated server client |
| Public share resolution | Restricted server-side admin process |
| Verification administration | Restricted server-side admin process |

Use the service role only when required. Do not use it as the default database client for every route.

---

# 24. BACKEND PERFORMANCE

The backend should:

- Return only required fields.
- Use pagination for work history.
- Use indexes for frequently searched fields.
- Avoid repeated database requests.
- Fetch related data efficiently.
- Limit AI request context.
- Avoid calling AI for simple database tasks.
- Compress and validate uploads.
- Cache only safe, non-private data.
- Keep public profile responses small.

The SkillTrace graph should be generated from database relationships and should not require a separate AI request.

---

# 25. TESTING REQUIREMENTS

## 25.1 Authentication Tests

- Register a new user.
- Log in.
- Log out.
- Reset password.
- Access a protected route while logged out.
- Check profile creation after registration.

## 25.2 Work Record Tests

- Create a work record.
- Create a draft record.
- Confirm a record.
- Update a record.
- Archive a record.
- Delete a record.
- Retrieve only the current user's records.
- Reject a record owned by another worker.

## 25.3 AI Tests

Test at least these inputs:

1. Clear work description.
2. Incomplete work description.
3. Incorrect quantity.
4. Missing date.
5. Unsupported skill suggestion.
6. Unclear tool name.
7. Empty transcript.
8. Long transcript.
9. Mixed-language input.
10. AI provider failure.

Expected result: AI output is validated, uncertain details are not invented, and the user can review the result.

## 25.4 Skill Mapping Tests

- Valid carpenter skill suggestion.
- Duplicate skill suggestion.
- Inactive skill.
- Unknown skill slug.
- Worker rejects a suggestion.
- Worker confirms a suggestion.
- One record connected to multiple skills.

## 25.5 Evidence Tests

- Valid JPEG upload.
- Valid PNG upload.
- Valid PDF upload.
- Invalid file type.
- File above size limit.
- Wrong user's file path.
- Evidence linked to another user's record.
- Evidence deletion.

## 25.6 Sharing Tests

- Create share link.
- Open valid link.
- Open expired link.
- Open disabled link.
- Share selected records only.
- Hide phone number.
- Share selected evidence.
- Ensure private transcript is not exposed.
- Ensure token hash is not returned.

## 25.7 Security Tests

- User A cannot read User B's records.
- User A cannot modify User B's records.
- User A cannot access User B's evidence.
- Public visitor cannot access the private dashboard.
- Public visitor cannot query private tables directly.
- Service role key never reaches browser code.

---

# 26. DEVELOPMENT IMPLEMENTATION ORDER

Build the backend in this order.

## Phase 1 — Supabase Foundation

- Create Supabase project.
- Configure environment variables.
- Create database migration.
- Add carpenter skill seed data.
- Enable RLS.
- Create private evidence bucket.
- Test user ownership.

## Phase 2 — Authentication

- Supabase browser client.
- Supabase server client.
- Registration.
- Login.
- Logout.
- Password reset.
- Worker profile creation.

## Phase 3 — Worker Profile Backend

- Profile retrieval.
- Profile update.
- Input validation.
- Profile photo handling.

## Phase 4 — Work Record Backend

- Create work record API.
- Retrieve work records.
- Retrieve a single record.
- Update.
- Archive.
- Delete.
- Search and filters.

## Phase 5 — AI Backend

- AI provider connection.
- Work extraction.
- JSON validation.
- Skill catalogue validation.
- Clarification.
- Correction handling.
- Profile generation.

## Phase 6 — Skills and SkillTrace

- Skill catalogue API.
- Skill connections.
- Skill status updates.
- Graph data generation.
- Graph filtering.

## Phase 7 — Evidence Backend

- Storage upload.
- Metadata saving.
- Evidence retrieval.
- Signed URL generation.
- Evidence removal.

## Phase 8 — Profile Sharing

- Secure token generation.
- Token hashing.
- Share settings.
- Public profile API.
- QR integration.
- Share deactivation.

## Phase 9 — Testing and Deployment

- Test all APIs.
- Test RLS.
- Test AI failures.
- Test file security.
- Test public sharing.
- Test mobile experience.
- Deploy to Vercel.

---

# 27. IMPORTANT MVP LIMITS

To keep the first version realistic and stable, the following decisions apply:

| Feature | MVP Decision |
|---|---|
| Occupations | Carpenter only |
| Skill catalogue | Predefined carpenter skills |
| Voice input | Browser speech recognition where supported |
| Voice fallback | Text input |
| AI | Extraction, clarification and profile drafts |
| Work records | Full create, read, update and delete flow |
| SkillTrace | Graph generated from real database records |
| Evidence | Optional private file upload |
| Verification | Display only if actual confirmation exists |
| Profile sharing | QR code and public link |
| Marketplace | Not included |
| Employer dashboard | Not included |
| Official certification | Not included |
| Advanced AI agents | Not included |

Do not create empty APIs or non-functional buttons just to make the application appear complete.

---

# 28. BACKEND COMPLETION CHECKLIST

## Foundation

- [ ] Next.js API structure created.
- [ ] Supabase configured.
- [ ] Environment variables configured.
- [ ] Server and browser clients separated.
- [ ] Admin client protected.
- [ ] Error handling created.
- [ ] Validation system created.

## Authentication

- [ ] Registration working.
- [ ] Login working.
- [ ] Logout working.
- [ ] Session validation working.
- [ ] Worker profile creation working.

## Work Processing

- [ ] Voice transcript reaches backend.
- [ ] Text input reaches backend.
- [ ] AI extraction working.
- [ ] JSON validation working.
- [ ] Skill mapping working.
- [ ] Clarification working.
- [ ] Correction flow working.
- [ ] Worker confirmation required.

## Database

- [ ] Work record creation working.
- [ ] Work record editing working.
- [ ] Work history retrieval working.
- [ ] Search and filters working.
- [ ] Skill connections working.

## SkillTrace

- [ ] Graph data generated.
- [ ] Work and skill links correct.
- [ ] Evidence links correct.
- [ ] Source status correct.

## Evidence

- [ ] File upload working.
- [ ] File validation working.
- [ ] Metadata saving working.
- [ ] Private access working.
- [ ] Evidence deletion working.

## Profile Sharing

- [ ] Profile generation working.
- [ ] Profile editing working.
- [ ] Share token generation working.
- [ ] Token hashing working.
- [ ] QR code generation working.
- [ ] Public profile API working.
- [ ] Sharing can be disabled.
- [ ] Private fields are not exposed.

## Security and Deployment

- [ ] RLS tested.
- [ ] API ownership checks tested.
- [ ] AI keys protected.
- [ ] Service role key protected.
- [ ] Storage access tested.
- [ ] Public profile sanitisation tested.
- [ ] Vercel deployment successful.

---

# 29. FINAL BACKEND DEFINITION

KaushalTrace uses a Next.js server-side backend connected to Supabase PostgreSQL, Supabase Auth and Supabase Storage.

The backend processes voice transcripts, validates AI-generated work information, maps suggestions to predefined carpenter skills, saves worker-confirmed work records and generates SkillTrace graph data from database relationships.

It also manages private evidence, worker profiles and controlled QR-based sharing.

All private operations must be authenticated and ownership-checked. Public profiles must return only worker-approved information.

**Backend principle: AI can help organise a worker's experience, but the worker controls the final information and the system must never claim proof or certification without a real verification source.**
