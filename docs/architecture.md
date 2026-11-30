# KaushalTrace
# System Architecture & Application Flow

**Document Name:** `architecture.md`  
**Project:** KaushalTrace  
**Version:** 1.0  
**Platform:** Responsive Web Application  
**Initial Occupation:** Carpenter  
**Architecture Type:** Modular Monolith  
**Frontend:** Next.js, React, TypeScript, Tailwind CSS  
**Backend:** Next.js Server-side API  
**Database:** Supabase PostgreSQL  
**Storage:** Supabase Storage  
**AI:** Server-side AI API Integration  
**Voice:** Browser Speech APIs (where supported)  
**Deployment:** Vercel  

---

# 1. PURPOSE OF THIS DOCUMENT

This document defines the complete architecture, application flow, technical structure, modules, folder organisation, backend responsibilities, database interactions, AI processing pipeline, security rules and integration flow of KaushalTrace.

It serves as the technical blueprint for development.

Every feature must be implemented according to its defined module and responsibility. The project must avoid duplicated logic, unnecessary files, disconnected components, uncontrolled AI behaviour and inconsistent data handling.

This document defines:

- Complete user flow.
- Application navigation.
- Frontend architecture.
- Backend architecture.
- AI architecture.
- Voice architecture.
- Skill mapping architecture.
- SkillTrace graph architecture.
- Evidence management.
- Profile generation.
- QR sharing.
- Database architecture.
- API architecture.
- Security.
- Error handling.
- Responsive design.
- Folder structure.
- File responsibilities.
- Development rules.

---

# 2. PROJECT ARCHITECTURE OVERVIEW

KaushalTrace will use a modular monolith architecture.

The frontend, server-side API, business logic, AI processing, validation and database operations will exist within one Next.js application, but will be separated into well-defined modules.

Supabase will provide database services, authentication and storage.

AI requests will be handled through secure server-side functions. The frontend must not directly expose AI API keys.

The application will use reusable components and shared services to prevent duplication.

## 2.1 Architecture Principles

1. Modular structure.
2. Reusable components.
3. Separation of frontend and backend responsibilities.
4. Centralised validation.
5. Centralised AI processing.
6. Controlled database access.
7. Secure authentication.
8. User-controlled data sharing.
9. Responsive design.
10. Clear source and verification status.
11. Maintainable code.
12. No unnecessary services.
13. No duplicate logic.
14. No fake functionality.
15. No AI-generated data saved without appropriate validation and user review.

---

# 3. HIGH-LEVEL SYSTEM ARCHITECTURE

```mermaid
flowchart TD
    A[Worker / Profile Viewer] --> B[Next.js Web Application]

    B --> C[Frontend UI Layer]
    C --> D[Application Services]

    D --> E[Next.js Server API]

    E --> F[Authentication]
    E --> G[Validation Layer]
    E --> H[Business Logic Layer]

    H --> I[AI Processing Module]
    H --> J[Skill Mapping Module]
    H --> K[Work Record Module]
    H --> L[Evidence Module]
    H --> M[Profile Module]
    H --> N[Sharing Module]

    I --> O[AI Provider]
    J --> P[Skill Catalogue]

    K --> Q[Supabase Database]
    L --> R[Supabase Storage]
    M --> Q
    N --> Q

    F --> S[Supabase Auth]

    Q --> T[SkillTrace Graph Data]

    T --> C
```

## 3.1 System Components

### Frontend

Responsible for:

- Rendering pages.
- Navigation.
- Forms.
- Voice controls.
- Work record review.
- Dashboard.
- Skill graph.
- Profile preview.
- Evidence upload UI.
- QR interface.
- Responsive design.
- User interaction.

### Application Services

Responsible for coordinating frontend operations with backend functions.

Examples:

- Creating work records.
- Processing transcripts.
- Saving profile information.
- Uploading evidence.
- Updating skills.
- Creating profile shares.

### Server API

Responsible for:

- Request validation.
- Authentication checks.
- Authorisation checks.
- AI API communication.
- Database operations.
- File access validation.
- Business rules.
- Response handling.

### AI Processing

Responsible for:

- Work description understanding.
- Structured extraction.
- Clarification.
- Correction interpretation.
- Profile drafting.

### Database

Responsible for:

- User profiles.
- Work records.
- Skills.
- Skill connections.
- Evidence metadata.
- Profile sharing.
- Verification records.

### Storage

Responsible for:

- Evidence files.
- Profile photographs where implemented.
- Controlled file access.

---

# 4. COMPLETE APPLICATION FLOW

## 4.1 Main Application Flow

```mermaid
flowchart TD
    A[Open KaushalTrace] --> B[Landing Page]

    B --> C{User Action}

    C -->|Create Profile| D[Registration]
    C -->|Login| E[Login]
    C -->|Explore Demo| F[Demo Experience]

    D --> G[Language Selection]
    E --> H[Authenticated Dashboard]

    G --> I[Worker Onboarding]
    I --> J[Occupation Selection]

    J --> K[Carpenter Onboarding]
    K --> L[Voice or Text Input]

    L --> M[AI Work Extraction]
    M --> N[Skill Mapping]

    N --> O[Review Work Record]
    O --> P{Worker Confirms?}

    P -->|Edit| Q[Correction and Editing]
    Q --> O

    P -->|Confirm| R[Save Work Record]

    R --> S[Update Work History]
    S --> T[Update Skill Connections]
    T --> U[Update SkillTrace Graph]

    U --> V[Update Worker Profile]
    V --> W[Dashboard]

    W --> X[Add More Work]
    W --> Y[View SkillTrace]
    W --> Z[Manage Evidence]
    W --> AA[Profile Sharing]
```

---

# 5. USER FLOW DETAILS

## 5.1 Landing Page Flow

Route:

`/`

The landing page introduces KaushalTrace.

### Flow

1. User opens the website.
2. Landing page loads.
3. User sees the platform introduction.
4. User sees how the platform works.
5. User sees the SkillTrace concept.
6. User sees the benefits of voice-first documentation.
7. User chooses Get Started.
8. User enters the registration or onboarding flow.

### Landing Page Actions

- Get Started.
- Login.
- Explore Demo.
- Learn How It Works.

### Requirements

- Responsive layout.
- Clear content.
- Fast loading.
- Accessible navigation.
- No unnecessary animations.
- No fake statistics.
- No misleading claims.

---

## 5.2 Authentication Flow

Routes:

- `/login`
- `/register`
- `/forgot-password`

### Registration

1. User opens registration.
2. User enters required information.
3. Input validation occurs.
4. Account is created using Supabase Auth.
5. Session is established.
6. User is redirected to onboarding.

### Login

1. User enters login information.
2. Authentication is performed.
3. Session is established.
4. User is redirected to the dashboard or unfinished onboarding.

### Authentication Rules

- Private pages require authentication.
- Session must be checked on protected routes.
- Logout must clear the active session.
- Password reset must use the authentication provider.
- Authentication errors must be clearly displayed.
- API endpoints must independently verify authentication.
- Frontend route protection alone is not sufficient.

---

## 5.3 Onboarding Flow

Routes:

- `/onboarding`
- `/onboarding/language`
- `/onboarding/profile`

Onboarding should be simple and should not force users to complete unnecessary information.

### Step 1: Welcome

Explain:

- What KaushalTrace does.
- Why work records are useful.
- How voice interaction works.
- That AI suggestions can be reviewed and corrected.

### Step 2: Language Selection

User selects a supported language.

### Step 3: Profile Information

User may provide:

- Display name.
- Occupation.
- General location.
- Preferred language.
- Optional profile image.

### Step 4: Work Introduction

User describes their work.

### Step 5: AI Processing

AI extracts work information.

### Step 6: Review

User reviews extracted information.

### Step 7: Save

User confirms the record and profile information.

### Step 8: Dashboard

User enters the dashboard.

### Onboarding Rules

- Save progress where appropriate.
- Allow users to return.
- Do not force unnecessary fields.
- Do not invent profile details.
- Show clear progress.
- Allow skipping optional information.

---

# 6. VOICE-FIRST WORK ENTRY FLOW

Route:

`/voice`

This is the core input interface of KaushalTrace.

## 6.1 Voice Entry

```mermaid
flowchart TD
    A[Open Voice Work Entry] --> B[Select Language]

    B --> C[Microphone Interface]

    C --> D{Voice Available?}

    D -->|Yes| E[Start Recording]
    D -->|No| F[Text Input]

    E --> G[Speech Recognition]
    G --> H[Transcript]

    F --> H

    H --> I[Review Transcript]

    I --> J{Transcript Correct?}

    J -->|No| K[Edit Transcript]
    K --> I

    J -->|Yes| L[Send for AI Processing]

    L --> M[AI Extraction]

    M --> N[Structured Work Data]

    N --> O[Skill Mapping]

    O --> P[Record Review]

    P --> Q[Confirm and Save]
```

## 6.2 Voice Interface Components

- Language selector.
- Microphone button.
- Recording status.
- Recording duration display where implemented.
- Stop recording button.
- Cancel recording button.
- Transcript display.
- Edit transcript.
- Retry.
- Submit transcript.
- Processing indicator.
- Error messages.
- Text input fallback.

## 6.3 Voice States

The interface must handle:

- Idle.
- Ready.
- Recording.
- Listening.
- Processing transcript.
- Transcript ready.
- AI processing.
- Review.
- Completed.
- Failed.
- Cancelled.

## 6.4 Speech Recognition

Browser speech recognition will be used where supported.

The system must:

- Request microphone permission when needed.
- Handle permission denial.
- Handle unsupported browsers.
- Handle empty transcripts.
- Handle recognition interruptions.
- Handle recognition errors.
- Allow text input.
- Avoid automatically recording without user action.

## 6.5 Transcript Handling

The transcript must be displayed before AI processing where appropriate.

The user must be able to:

- Read the transcript.
- Edit the transcript.
- Remove incorrect text.
- Add missing information.
- Submit the transcript.
- Cancel the operation.

The original transcript must be preserved as the source of the extraction where practical.

---

# 7. AI WORK PROCESSING ARCHITECTURE

## 7.1 AI Pipeline

```mermaid
flowchart TD
    A[Transcript] --> B[Input Validation]

    B --> C[AI Extraction]

    C --> D[Structured JSON]

    D --> E[Schema Validation]

    E --> F{Valid Output?}

    F -->|No| G[Retry or Error Handling]

    G --> C

    F -->|Yes| H[Skill Mapping]

    H --> I[Skill Catalogue Matching]

    I --> J[Suggested Skills]

    J --> K[Clarification Check]

    K --> L{Missing Information?}

    L -->|Yes| M[Clarification Question]

    M --> N[User Response]

    N --> C

    L -->|No| O[Review Record]

    O --> P[User Confirmation]

    P --> Q[Save]
```

## 7.2 AI Module Responsibilities

The AI module must be responsible for:

- Understanding the transcript.
- Extracting work activities.
- Extracting tools.
- Extracting materials.
- Extracting quantities where stated.
- Extracting dates where stated.
- Extracting context.
- Suggesting skill categories.
- Detecting unclear information.
- Suggesting clarification questions.
- Interpreting corrections.
- Generating professional summaries.

## 7.3 AI Processing Rules

- Use server-side AI calls.
- Validate input.
- Validate output.
- Use structured output where supported.
- Avoid unsupported claims.
- Do not invent missing information.
- Do not automatically save unreviewed AI data as confirmed.
- Preserve original transcript.
- Limit AI input to necessary information.
- Handle API errors.
- Avoid sending private evidence unless specifically needed and permitted.

## 7.4 Extraction Schema

The extraction module should return structured information.

```json
{
  "work_title": "Wooden Chair Repair",
  "occupation": "Carpenter",
  "work_description": "Repairing wooden chairs",
  "tasks": [
    "Repairing chairs"
  ],
  "tools": [],
  "materials": [],
  "work_context": "",
  "date": null,
  "duration": null,
  "quantity": null,
  "suggested_skills": [
    "Furniture Repair"
  ],
  "missing_information": [],
  "needs_clarification": false,
  "original_transcript": "",
  "status": "needs_review"
}
```

The JSON above is a structural example. The actual system must use validation schemas and types.

## 7.5 Clarification Logic

Clarification should occur only when necessary.

Examples of possible clarification:

- What type of furniture did you work on?
- Would you like to describe the work you completed?
- Do you remember when this work was completed?
- Would you like to add any tools or materials you used?

### Clarification Rules

- One question at a time.
- Simple language.
- No unnecessary questions.
- Do not request private information unnecessarily.
- Allow skipping.
- Do not invent answers.
- Maintain conversation context.
- Avoid repeating questions.

## 7.6 Correction Processing

When a worker corrects a field:

1. Identify the correction.
2. Identify the field being changed.
3. Validate the new value.
4. Update the draft.
5. Display the updated value.
6. Ask for confirmation if ambiguous.
7. Save after user approval.

Corrections must not silently modify confirmed records.

---

# 8. SKILL MAPPING ARCHITECTURE

## 8.1 Skill Mapping Flow

```mermaid
flowchart TD
    A[Work Record] --> B[Extract Work Tasks]

    B --> C[Skill Catalogue]

    C --> D[Matching Rules]

    D --> E[AI Skill Suggestions]

    E --> F[Validation]

    F --> G[Review Interface]

    G --> H{Worker Approval}

    H -->|Approved| I[Create Skill Connections]

    H -->|Rejected| J[Remove Suggestion]

    I --> K[Update SkillTrace Graph]
```

## 8.2 Skill Catalogue

The skill catalogue will initially contain carpenter-related categories.

The catalogue must be maintained separately from the UI and AI prompt logic.

### Initial Categories

- Furniture assembly.
- Measurement and marking.
- Wood cutting.
- Furniture repair.
- Wood finishing.
- Furniture installation.
- Woodworking.
- Tool familiarity.

## 8.3 Skill Mapping Rules

- AI must match skills against the predefined catalogue.
- Unknown skills should not automatically become official catalogue entries.
- Suggestions must be reviewable.
- Skill connections must reference valid skill IDs.
- Skills must connect to work records.
- Workers can remove incorrect connections.
- Skills must not receive unsupported ratings.
- Skills must not be presented as formally assessed.

## 8.4 Skill Connection Data

Each connection should contain:

- Work record ID.
- Skill ID.
- Connection source.
- Confirmation status.
- Creation date.

Connection sources may include:

- AI suggestion.
- User selection.
- System catalogue matching.

---

# 9. SKILLTRACE GRAPH ARCHITECTURE

## 9.1 Graph Purpose

The SkillTrace graph is the visual representation of the relationship between work records, skills and supporting evidence.

It is not a skill scoring system.

It is not a certification system.

It is a traceability system.

## 9.2 Graph Data

The graph will be generated from database relationships.

It must not use hardcoded connections when actual records exist.

### Node Types

- Worker.
- Skill.
- Work record.
- Evidence.

### Connection Types

- Worker to skill.
- Skill to work record.
- Work record to evidence.

## 9.3 Graph Flow

```mermaid
flowchart TD
    A[Worker Profile] --> B[Skill Node]

    B --> C[Work Record 1]
    B --> D[Work Record 2]

    C --> E[Evidence 1]
    D --> F[Evidence 2]

    B --> G[Source Status]
```

## 9.4 Graph API Data

The backend must provide graph data in a structured format.

Example:

```json
{
  "nodes": [
    {
      "id": "skill-1",
      "type": "skill",
      "label": "Furniture Repair"
    },
    {
      "id": "record-1",
      "type": "workRecord",
      "label": "Chair Repair"
    }
  ],
  "edges": [
    {
      "id": "edge-1",
      "source": "skill-1",
      "target": "record-1"
    }
  ]
}
```

## 9.5 Graph UI

The graph must support:

- Zoom.
- Pan.
- Node selection.
- Expand.
- Collapse.
- Detail panel.
- Graph legend.
- Reset.
- Responsive display.
- Empty state.
- Loading state.
- Error state.

## 9.6 Graph Detail Panels

### Skill Panel

- Skill name.
- Description.
- Connected records.
- Evidence indicators.
- Source status.

### Work Record Panel

- Title.
- Description.
- Tasks.
- Connected skills.
- Evidence.
- Record status.
- Edit action.

### Evidence Panel

- Evidence type.
- Description.
- Linked record.
- Source information.
- Visibility.

---

# 10. WORK RECORD ARCHITECTURE

## 10.1 Work Record Lifecycle

```mermaid
flowchart TD
    A[Work Input] --> B[AI Processing]

    B --> C[Draft Record]

    C --> D[Review]

    D --> E[Edit]

    E --> D

    D --> F[Confirm]

    F --> G[Save Record]

    G --> H[Connect Skills]

    H --> I[Update Timeline]

    I --> J[Update Graph]

    J --> K[Update Profile]
```

## 10.2 Record Actions

- Create.
- View.
- Edit.
- Confirm.
- Delete.
- Archive.
- Attach evidence.
- Connect skills.
- Change visibility.

## 10.3 Record Rules

- Record IDs must be unique.
- Records must belong to authorised users.
- Records must be validated.
- Drafts must be distinguishable from confirmed records.
- Deletion must be handled properly.
- Confirmed records must not be silently overwritten.
- Graph connections must update when records change.
- Profile data must update when appropriate.

---

# 11. EVIDENCE ARCHITECTURE

## 11.1 Evidence Upload Flow

```mermaid
flowchart TD
    A[Select Work Record] --> B[Add Evidence]

    B --> C[Select File]

    C --> D[Validate File]

    D --> E{Valid?}

    E -->|No| F[Show Error]

    E -->|Yes| G[Upload to Storage]

    G --> H[Save Metadata]

    H --> I[Link to Work Record]

    I --> J[Update Graph]

    J --> K[Update Evidence Display]
```

## 11.2 Evidence Storage

Evidence files will be stored in Supabase Storage.

Evidence metadata will be stored in PostgreSQL.

The database must not store large binary files directly.

## 11.3 Evidence Rules

- Validate file size.
- Validate file type.
- Restrict private files.
- Require user action before upload.
- Display upload progress.
- Handle upload failure.
- Allow removal.
- Allow visibility control.
- Use appropriate storage permissions.
- Do not claim images prove skills.
- Do not expose private storage paths.

## 11.4 Evidence Status

Evidence status should describe the source or support associated with a work record, not automatically establish competence.

---

# 12. WORK HISTORY ARCHITECTURE

## 12.1 Timeline

The timeline must display work records in an organised chronological layout.

### Data

- Record title.
- Work description.
- Date or time period, if available.
- Skills.
- Evidence.
- Status.

### Features

- Search.
- Filters.
- Sorting.
- Record preview.
- Record editing.
- Record deletion.
- Record archiving.
- Empty state.
- Loading state.
- Error state.

## 12.2 Filtering

Users may filter records by:

- Skill.
- Record status.
- Evidence status.
- Date range, where available.

Filtering must be based on actual database data.

---

# 13. DASHBOARD ARCHITECTURE

Route:

`/dashboard`

## 13.1 Dashboard Structure

```text
Dashboard
│
├── Welcome Header
│
├── Profile Summary
│
├── Overview Statistics
│   ├── Work Records
│   ├── Connected Skills
│   ├── Evidence Items
│   └── Confirmed Records
│
├── Quick Actions
│   ├── Add Work
│   ├── Voice Entry
│   └── View Profile
│
├── Recent Work
│
├── Skill Overview
│
├── SkillTrace Preview
│
├── Evidence Overview
│
└── Share Profile
```

## 13.2 Dashboard Requirements

- Responsive.
- Data-driven.
- Reusable cards.
- Empty states.
- Loading states.
- Error states.
- Quick navigation.
- Clear actions.
- No fake statistics.
- No fake progress.

## 13.3 Profile Completion

Profile completion may be calculated from available information.

It must not be presented as a measure of worker ability.

---

# 14. PROFILE ARCHITECTURE

## 14.1 Profile Generation Flow

```mermaid
flowchart TD
    A[Confirmed Work Records] --> B[Confirmed Skill Connections]

    B --> C[Profile Generation]

    C --> D[AI Draft]

    D --> E[User Review]

    E --> F{Approved?}

    F -->|No| G[Edit]

    G --> E

    F -->|Yes| H[Save Profile]
```

## 14.2 Profile Generation Rules

The profile generator may create:

- Introduction.
- Work summary.
- Skills summary.
- Portfolio descriptions.

It must:

- Use confirmed records.
- Avoid invented details.
- Avoid unsupported experience claims.
- Avoid unsupported skill levels.
- Avoid invented certification.
- Allow editing.
- Require approval before publishing.

## 14.3 Profile Sections

- Profile header.
- Display name.
- Occupation.
- Introduction.
- Skills.
- Work portfolio.
- Work history.
- Evidence indicators.
- Contact information, if enabled.
- Sharing information.

---

# 15. PROFILE SHARING ARCHITECTURE

## 15.1 Sharing Flow

```mermaid
flowchart TD
    A[Worker Profile] --> B[Sharing Settings]

    B --> C[Select Skills]

    C --> D[Select Work Records]

    D --> E[Select Evidence]

    E --> F[Contact Visibility]

    F --> G[Preview Public Profile]

    G --> H[Confirm Sharing]

    H --> I[Generate Public Link]

    I --> J[Generate QR Code]
```

## 15.2 Public Profile

Route:

`/worker/[publicId]`

The public profile must be generated using approved sharing data.

## 15.3 Sharing Controls

- Enable sharing.
- Disable sharing.
- Select work records.
- Select skills.
- Select evidence.
- Contact visibility.
- Profile preview.
- QR generation.
- Copy link.

## 15.4 Public Access Rules

Public visitors must not access:

- Private records.
- Private evidence.
- Original transcripts unless explicitly intended and approved.
- Internal database IDs.
- Authentication data.
- AI prompts.
- Private profile settings.

The public profile must use a public identifier that does not expose internal database identity.

---

# 16. FRONTEND ARCHITECTURE

The frontend will be built using Next.js App Router.

## 16.1 Frontend Layers

### A. Pages Layer

Responsible for route-level pages and layout.

### B. Components Layer

Responsible for reusable UI components.

### C. Feature Layer

Responsible for feature-specific components.

### D. Service Layer

Responsible for calling backend APIs.

### E. State Layer

Responsible for temporary UI state and feature state.

### F. Types Layer

Responsible for shared TypeScript types.

## 16.2 Frontend Rules

- Pages must not contain excessive business logic.
- Reusable UI must be placed in components.
- API calls must be centralised.
- Types must be reusable.
- Validation must be centralised.
- UI states must be consistent.
- Components must not be unnecessarily duplicated.
- Server-side and client-side responsibilities must be clear.
- Private data must not be loaded through public APIs.

---

# 17. BACKEND ARCHITECTURE

The backend will use Next.js server routes and server-side modules.

## 17.1 Backend Layers

### API Layer

Handles:

- Requests.
- Responses.
- Authentication.
- Validation.
- Error handling.

### Service Layer

Handles:

- Business logic.
- AI orchestration.
- Work record operations.
- Skill mapping.
- Profile generation.
- Sharing operations.

### Data Layer

Handles:

- Database access.
- Storage access.
- Queries.
- Updates.
- Relationships.

### Validation Layer

Handles:

- Request schemas.
- AI response schemas.
- Database input validation.
- File validation.

## 17.2 Backend Rules

- API routes must validate inputs.
- API routes must verify authentication where required.
- Database operations must be authorised.
- Private data must not be returned unnecessarily.
- AI requests must be server-side.
- AI outputs must be validated.
- Errors must be handled consistently.
- Database operations must not be duplicated.
- Secrets must not be exposed.

---

# 18. API ARCHITECTURE

All API routes will be placed inside:

`app/api/`

## 18.1 API Structure

```text
app/api/
│
├── ai/
│   ├── extract/
│   │   └── route.ts
│   │
│   ├── clarify/
│   │   └── route.ts
│   │
│   ├── correct/
│   │   └── route.ts
│   │
│   └── generate-profile/
│       └── route.ts
│
├── work-records/
│   ├── route.ts
│   │
│   ├── [id]/
│   │   └── route.ts
│   │
│   └── [id]/
│       └── skills/
│           └── route.ts
│
├── skills/
│   └── route.ts
│
├── skilltrace/
│   └── route.ts
│
├── evidence/
│   ├── route.ts
│   │
│   └── [id]/
│       └── route.ts
│
├── profile/
│   └── route.ts
│
├── sharing/
│   ├── route.ts
│   │
│   └── [id]/
│       └── route.ts
│
└── dashboard/
    └── route.ts
```

## 18.2 API Responsibilities

### POST `/api/ai/extract`

Purpose:

Extract structured work information from a transcript.

Input:

- Transcript.
- Language.
- Optional context.

Output:

- Structured work information.
- Suggested skills.
- Missing information.
- Clarification status.

### POST `/api/ai/clarify`

Purpose:

Generate a relevant clarification question or process a clarification response within the current draft context.

Input:

- Current work draft.
- Conversation context.
- User response, if applicable.

Output:

- Updated draft.
- Clarification question, if required.
- Processing status.

### POST `/api/ai/correct`

Purpose:

Interpret a correction to a work record draft.

Input:

- Current draft.
- Correction text.

Output:

- Updated draft.
- Changed fields.
- Confirmation status.

### POST `/api/ai/generate-profile`

Purpose:

Generate a profile summary from confirmed records.

Input:

- Approved work records.
- Confirmed skill connections.
- User-provided profile information.

Output:

- Profile draft.

### GET `/api/work-records`

Purpose:

Retrieve the authenticated user's work records.

### POST `/api/work-records`

Purpose:

Create a work record.

### GET `/api/work-records/[id]`

Purpose:

Retrieve a specific authorised record.

### PATCH `/api/work-records/[id]`

Purpose:

Update a record.

### DELETE `/api/work-records/[id]`

Purpose:

Delete or appropriately remove a record.

### GET `/api/work-records/[id]/skills`

Purpose:

Retrieve skill connections for a work record.

### POST `/api/work-records/[id]/skills`

Purpose:

Create or update skill connections.

### GET `/api/skills`

Purpose:

Retrieve skill catalogue data.

### GET `/api/skilltrace`

Purpose:

Retrieve graph data for the authenticated worker.

### POST `/api/evidence`

Purpose:

Create evidence metadata and manage evidence upload operations through controlled server-side validation.

### GET `/api/evidence/[id]`

Purpose:

Retrieve authorised evidence metadata.

### DELETE `/api/evidence/[id]`

Purpose:

Remove an authorised evidence item and handle associated storage cleanup.

### GET `/api/profile`

Purpose:

Retrieve the authenticated user's profile.

### PATCH `/api/profile`

Purpose:

Update the authenticated user's profile.

### POST `/api/sharing`

Purpose:

Create or update profile sharing configuration.

### GET `/api/sharing/[id]`

Purpose:

Retrieve sharing configuration for its authorised owner.

### GET `/api/dashboard`

Purpose:

Retrieve dashboard data.

## 18.3 API Response Structure

Responses should follow a consistent structure.

Success:

```json
{
  "success": true,
  "data": {},
  "message": "Operation completed successfully"
}
```

Failure:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the submitted information."
  }
}
```

The actual implementation may use different response schemas where necessary, but it must remain consistent.

---

# 19. DATABASE ARCHITECTURE

## 19.1 Database Relationship Overview

```mermaid
erDiagram
    USERS ||--o| WORKER_PROFILES : owns

    WORKER_PROFILES ||--o{ WORK_RECORDS : contains

    SKILLS ||--o{ WORK_RECORD_SKILLS : contains

    WORK_RECORDS ||--o{ WORK_RECORD_SKILLS : connects

    WORK_RECORDS ||--o{ EVIDENCE_ITEMS : supports

    WORK_RECORDS ||--o{ VERIFICATION_RECORDS : tracks

    WORKER_PROFILES ||--o{ PROFILE_SHARES : creates
```

## 19.2 Database Tables

### `worker_profiles`

Stores worker profile information.

### `work_records`

Stores individual work activities.

### `skills`

Stores predefined skill catalogue.

### `work_record_skills`

Connects work records with skill categories.

### `evidence_items`

Stores evidence metadata.

### `verification_records`

Stores confirmation and verification records.

### `profile_shares`

Stores public sharing configuration.

Authentication data will be managed by Supabase Auth.

## 19.3 Data Relationships

- One authenticated user may own one worker profile.
- One worker profile may contain multiple work records.
- One work record may connect to multiple skills.
- One skill may connect to multiple work records.
- One work record may contain multiple evidence items.
- One work record may contain multiple verification records.
- One worker profile may have one or more sharing configurations, depending on the implementation.

## 19.4 Database Rules

- Use UUID identifiers.
- Use foreign keys.
- Use appropriate indexes.
- Use timestamps.
- Use database constraints.
- Use Row Level Security.
- Restrict private records.
- Validate ownership.
- Avoid unnecessary duplicated data.
- Use appropriate deletion rules.
- Keep public profile data controlled.

---

# 20. DATA FLOW

## 20.1 Work Record Data Flow

```mermaid
flowchart TD
    A[Worker Input] --> B[Transcript]

    B --> C[Frontend Validation]

    C --> D[Server API]

    D --> E[AI Service]

    E --> F[Structured Extraction]

    F --> G[Schema Validation]

    G --> H[Skill Mapping]

    H --> I[Review UI]

    I --> J[User Confirmation]

    J --> K[Database]

    K --> L[Work History]

    K --> M[Skill Connections]

    M --> N[SkillTrace Graph]

    K --> O[Profile]
```

## 20.2 Evidence Data Flow

```mermaid
flowchart TD
    A[User Selects Evidence] --> B[File Validation]

    B --> C[Storage Upload]

    C --> D[Metadata Save]

    D --> E[Work Record Connection]

    E --> F[Graph Connection]

    F --> G[Profile Visibility Check]
```

## 20.3 Profile Data Flow

```mermaid
flowchart TD
    A[Confirmed Records] --> B[Confirmed Skill Connections]

    B --> C[Profile Generator]

    C --> D[Profile Draft]

    D --> E[Worker Review]

    E --> F[Profile Save]

    F --> G[Sharing Selection]

    G --> H[Public Profile]

    H --> I[QR Code]
```

---

# 21. COMPLETE FOLDER STRUCTURE

This is the recommended folder structure for the actual KaushalTrace project.

```text
KaushalTrace/
│
├── app/
│   │
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── favicon.ico
│   │
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── register/
│   │   │   └── page.tsx
│   │   └── forgot-password/
│   │       └── page.tsx
│   │
│   ├── (onboarding)/
│   │   ├── onboarding/
│   │   │   ├── page.tsx
│   │   │   ├── language/
│   │   │   │   └── page.tsx
│   │   │   └── profile/
│   │   │       └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   │
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   │
│   │   ├── voice/
│   │   │   └── page.tsx
│   │   │
│   │   ├── records/
│   │   │   ├── page.tsx
│   │   │   ├── new/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── skills/
│   │   │   └── page.tsx
│   │   │
│   │   ├── skilltrace/
│   │   │   └── page.tsx
│   │   │
│   │   ├── evidence/
│   │   │   └── page.tsx
│   │   │
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   │
│   │   ├── share/
│   │   │   └── page.tsx
│   │   │
│   │   └── settings/
│   │       └── page.tsx
│   │
│   ├── worker/
│   │   └── [publicId]/
│   │       └── page.tsx
│   │
│   └── api/
│       │
│       ├── ai/
│       │   ├── extract/
│       │   │   └── route.ts
│       │   ├── clarify/
│       │   │   └── route.ts
│       │   ├── correct/
│       │   │   └── route.ts
│       │   └── generate-profile/
│       │       └── route.ts
│       │
│       ├── work-records/
│       │   ├── route.ts
│       │   └── [id]/
│       │       ├── route.ts
│       │       └── skills/
│       │           └── route.ts
│       │
│       ├── skills/
│       │   └── route.ts
│       │
│       ├── skilltrace/
│       │   └── route.ts
│       │
│       ├── evidence/
│       │   ├── route.ts
│       │   └── [id]/
│       │       └── route.ts
│       │
│       ├── profile/
│       │   └── route.ts
│       │
│       ├── sharing/
│       │   ├── route.ts
│       │   └── [id]/
│       │       └── route.ts
│       │
│       └── dashboard/
│           └── route.ts
│
├── components/
│   │
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── select.tsx
│   │   ├── dialog.tsx
│   │   ├── modal.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── tooltip.tsx
│   │   ├── skeleton.tsx
│   │   ├── empty-state.tsx
│   │   ├── error-state.tsx
│   │   ├── loading-state.tsx
│   │   └── confirmation-dialog.tsx
│   │
│   ├── layout/
│   │   ├── dashboard-layout.tsx
│   │   ├── sidebar.tsx
│   │   ├── mobile-navigation.tsx
│   │   ├── header.tsx
│   │   ├── page-header.tsx
│   │   └── footer.tsx
│   │
│   ├── landing/
│   │   ├── hero-section.tsx
│   │   ├── how-it-works.tsx
│   │   ├── skilltrace-preview.tsx
│   │   ├── feature-section.tsx
│   │   └── cta-section.tsx
│   │
│   ├── onboarding/
│   │   ├── onboarding-step.tsx
│   │   ├── language-selector.tsx
│   │   ├── profile-form.tsx
│   │   └── onboarding-progress.tsx
│   │
│   ├── voice/
│   │   ├── microphone-button.tsx
│   │   ├── recording-indicator.tsx
│   │   ├── transcript-editor.tsx
│   │   ├── voice-input-panel.tsx
│   │   ├── voice-status.tsx
│   │   ├── language-selector.tsx
│   │   ├── text-fallback.tsx
│   │   └── voice-error.tsx
│   │
│   ├── records/
│   │   ├── record-card.tsx
│   │   ├── record-list.tsx
│   │   ├── record-form.tsx
│   │   ├── record-review.tsx
│   │   ├── record-detail.tsx
│   │   ├── record-filters.tsx
│   │   ├── record-search.tsx
│   │   ├── record-status.tsx
│   │   └── record-delete-dialog.tsx
│   │
│   ├── skills/
│   │   ├── skill-card.tsx
│   │   ├── skill-list.tsx
│   │   ├── skill-selector.tsx
│   │   ├── skill-category.tsx
│   │   ├── skill-details.tsx
│   │   └── skill-source-label.tsx
│   │
│   ├── graph/
│   │   ├── skilltrace-graph.tsx
│   │   ├── graph-node.tsx
│   │   ├── graph-edge.tsx
│   │   ├── graph-controls.tsx
│   │   ├── graph-legend.tsx
│   │   ├── graph-detail-panel.tsx
│   │   └── graph-empty-state.tsx
│   │
│   ├── evidence/
│   │   ├── evidence-upload.tsx
│   │   ├── evidence-card.tsx
│   │   ├── evidence-preview.tsx
│   │   ├── evidence-list.tsx
│   │   ├── evidence-status.tsx
│   │   └── evidence-delete-dialog.tsx
│   │
│   ├── profile/
│   │   ├── profile-header.tsx
│   │   ├── profile-summary.tsx
│   │   ├── profile-form.tsx
│   │   ├── profile-preview.tsx
│   │   ├── profile-skills.tsx
│   │   ├── profile-portfolio.tsx
│   │   ├── profile-visibility.tsx
│   │   └── public-profile.tsx
│   │
│   ├── sharing/
│   │   ├── qr-generator.tsx
│   │   ├── share-link.tsx
│   │   ├── share-settings.tsx
│   │   ├── share-preview.tsx
│   │   └── share-controls.tsx
│   │
│   ├── dashboard/
│   │   ├── dashboard-overview.tsx
│   │   ├── dashboard-stat-card.tsx
│   │   ├── recent-records.tsx
│   │   ├── skills-overview.tsx
│   │   ├── evidence-overview.tsx
│   │   └── profile-progress.tsx
│   │
│   └── settings/
│       ├── account-settings.tsx
│       ├── language-settings.tsx
│       ├── sharing-settings.tsx
│       └── privacy-settings.tsx
│
├── lib/
│   │
│   ├── ai/
│   │   ├── client.ts
│   │   ├── extract-work.ts
│   │   ├── clarify-work.ts
│   │   ├── correct-work.ts
│   │   ├── generate-profile.ts
│   │   ├── prompts.ts
│   │   ├── output-schema.ts
│   │   └── ai-errors.ts
│   │
│   ├── voice/
│   │   ├── speech-recognition.ts
│   │   ├── speech-synthesis.ts
│   │   ├── voice-support.ts
│   │   └── voice-config.ts
│   │
│   ├── services/
│   │   ├── work-record-service.ts
│   │   ├── skill-service.ts
│   │   ├── evidence-service.ts
│   │   ├── profile-service.ts
│   │   ├── sharing-service.ts
│   │   ├── dashboard-service.ts
│   │   └── graph-service.ts
│   │
│   ├── skills/
│   │   ├── skill-mapping.ts
│   │   ├── skill-matching.ts
│   │   └── skill-catalogue.ts
│   │
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   ├── middleware.ts
│   │   └── database-types.ts
│   │
│   ├── validation/
│   │   ├── work-record-schema.ts
│   │   ├── profile-schema.ts
│   │   ├── evidence-schema.ts
│   │   ├── sharing-schema.ts
│   │   ├── ai-schema.ts
│   │   └── common-schema.ts
│   │
│   ├── auth/
│   │   ├── auth-helpers.ts
│   │   ├── session.ts
│   │   └── permissions.ts
│   │
│   ├── storage/
│   │   ├── upload.ts
│   │   ├── file-validation.ts
│   │   ├── storage-paths.ts
│   │   └── delete-file.ts
│   │
│   ├── sharing/
│   │   ├── public-profile-data.ts
│   │   ├── share-token.ts
│   │   └── sharing-validation.ts
│   │
│   ├── constants/
│   │   ├── routes.ts
│   │   ├── languages.ts
│   │   ├── occupations.ts
│   │   ├── record-status.ts
│   │   └── evidence-status.ts
│   │
│   └── utils/
│       ├── errors.ts
│       ├── format-date.ts
│       ├── file-utils.ts
│       ├── response.ts
│       └── utils.ts
│
├── hooks/
│   ├── use-voice-input.ts
│   ├── use-work-records.ts
│   ├── use-skills.ts
│   ├── use-evidence.ts
│   ├── use-profile.ts
│   └── use-dashboard.ts
│
├── types/
│   ├── worker.ts
│   ├── work-record.ts
│   ├── skill.ts
│   ├── evidence.ts
│   ├── profile.ts
│   ├── graph.ts
│   ├── sharing.ts
│   ├── api.ts
│   └── ai.ts
│
├── data/
│   ├── skills/
│   │   └── carpenter-skills.json
│   │
│   ├── demo/
│   │   ├── demo-worker.json
│   │   ├── demo-records.json
│   │   └── demo-graph.json
│   │
│   └── languages/
│       └── supported-languages.json
│
├── supabase/
│   │
│   ├── migrations/
│   │   ├── 001_create_worker_profiles.sql
│   │   ├── 002_create_work_records.sql
│   │   ├── 003_create_skills.sql
│   │   ├── 004_create_work_record_skills.sql
│   │   ├── 005_create_evidence_items.sql
│   │   ├── 006_create_verification_records.sql
│   │   ├── 007_create_profile_shares.sql
│   │   └── 008_enable_rls_and_policies.sql
│   │
│   └── seed/
│       └── carpenter-skills.sql
│
├── public/
│   │
│   ├── images/
│   │   ├── logo/
│   │   ├── landing/
│   │   └── illustrations/
│   │
│   ├── icons/
│   │
│   └── fonts/
│
├── docs/
│   ├── product-requirements.md
│   ├── architecture.md
│   ├── UI-UX.md
│   ├── backend.md
│   ├── database.md
│   ├── tech-stack.md
│   ├── AI-System.md
│   ├── Security.md
│   ├── Rules.md
│   ├── Development-Phases.md
│   └── Testing.md
│
├── tests/
│   │
│   ├── unit/
│   │   ├── skill-mapping.test.ts
│   │   ├── work-record-validation.test.ts
│   │   └── file-validation.test.ts
│   │
│   ├── integration/
│   │   ├── work-record-api.test.ts
│   │   ├── ai-extraction.test.ts
│   │   └── profile-api.test.ts
│   │
│   └── e2e/
│       ├── onboarding.spec.ts
│       ├── work-record.spec.ts
│       ├── skilltrace.spec.ts
│       └── sharing.spec.ts
│
├── .env.local
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── README.md
└── package-lock.json
```

---

# 22. FILE RESPONSIBILITIES

## 22.1 App Folder

### `app/layout.tsx`

Responsible for:

- Root layout.
- Fonts.
- Metadata.
- Global providers where required.
- Global application structure.

### `app/page.tsx`

Responsible for the landing page route.

### `app/globals.css`

Responsible for:

- Global CSS.
- CSS variables.
- Theme styles.
- Base styles.
- Global animations.
- Responsive foundations.

### Dashboard Layout

`app/(dashboard)/layout.tsx`

Responsible for:

- Protected dashboard layout.
- Navigation.
- Sidebar.
- Header.
- Main content area.

It must not contain all dashboard feature logic.

### Dashboard Page

`app/(dashboard)/dashboard/page.tsx`

Responsible for rendering the dashboard page using dashboard components and data services.

### Voice Page

`app/(dashboard)/voice/page.tsx`

Responsible for the voice work entry experience.

### Work Record Pages

`app/(dashboard)/records/page.tsx`

Responsible for the work history.

`app/(dashboard)/records/new/page.tsx`

Responsible for creating a new work record.

`app/(dashboard)/records/[id]/page.tsx`

Responsible for displaying an individual record.

### Skill Page

`app/(dashboard)/skills/page.tsx`

Responsible for displaying skills and connected work records.

### SkillTrace Page

`app/(dashboard)/skilltrace/page.tsx`

Responsible for rendering the interactive SkillTrace graph.

### Evidence Page

`app/(dashboard)/evidence/page.tsx`

Responsible for managing evidence items.

### Profile Page

`app/(dashboard)/profile/page.tsx`

Responsible for profile editing and preview.

### Share Page

`app/(dashboard)/share/page.tsx`

Responsible for sharing settings and QR generation.

### Public Profile Page

`app/worker/[publicId]/page.tsx`

Responsible for rendering approved public profile information.

---

## 22.2 Components Folder

The components folder contains reusable UI elements.

Components should not contain duplicated business logic.

### `components/ui/`

Reusable UI elements.

### `components/layout/`

Reusable application layout elements.

### `components/voice/`

Voice-specific UI.

### `components/records/`

Work record UI.

### `components/skills/`

Skill-related UI.

### `components/graph/`

SkillTrace graph UI.

### `components/evidence/`

Evidence UI.

### `components/profile/`

Profile UI.

### `components/sharing/`

Sharing UI.

### `components/dashboard/`

Dashboard UI.

### `components/settings/`

Settings UI.

---

## 22.3 AI Folder

`lib/ai/`

### `client.ts`

Responsible for securely communicating with the AI provider on the server side.

### `extract-work.ts`

Responsible for work extraction.

### `clarify-work.ts`

Responsible for clarification processing.

### `correct-work.ts`

Responsible for correction processing.

### `generate-profile.ts`

Responsible for profile generation.

### `prompts.ts`

Responsible for storing and organising AI prompts.

### `output-schema.ts`

Responsible for validating AI output structure.

### `ai-errors.ts`

Responsible for handling AI-related errors.

---

## 22.4 Services Folder

`lib/services/`

Services will contain reusable business logic.

### `work-record-service.ts`

Responsible for:

- Creating work records.
- Updating work records.
- Retrieving records.
- Deleting records.
- Validating ownership.

### `skill-service.ts`

Responsible for:

- Retrieving skills.
- Creating skill connections.
- Removing skill connections.
- Validating catalogue references.

### `evidence-service.ts`

Responsible for:

- Evidence metadata.
- Upload coordination.
- Evidence retrieval.
- Evidence deletion.

### `profile-service.ts`

Responsible for:

- Profile retrieval.
- Profile updates.
- Profile generation coordination.

### `sharing-service.ts`

Responsible for:

- Sharing configuration.
- Public identifiers.
- Share selection.
- Public profile data.

### `dashboard-service.ts`

Responsible for:

- Dashboard data.
- Statistics.
- Recent records.
- Overview information.

### `graph-service.ts`

Responsible for:

- Retrieving graph relationships.
- Converting database relationships into graph nodes.
- Converting database relationships into graph edges.
- Preparing graph data.

---

## 22.5 Validation Folder

`lib/validation/`

Responsible for all shared input schemas.

Validation must be reused across appropriate API routes and services.

The frontend may use validation for user experience, but server-side validation is mandatory.

---

## 22.6 Supabase Folder

`lib/supabase/`

### `client.ts`

Responsible for browser-side Supabase client setup.

### `server.ts`

Responsible for server-side Supabase client setup.

### `middleware.ts`

Responsible for authentication/session helper logic where required.

### `database-types.ts`

Responsible for generated database types.

---

## 22.7 Voice Folder

`lib/voice/`

### `speech-recognition.ts`

Responsible for speech recognition functionality.

### `speech-synthesis.ts`

Responsible for text-to-speech functionality where supported.

### `voice-support.ts`

Responsible for checking browser voice support.

### `voice-config.ts`

Responsible for supported voice configuration.

---

## 22.8 Storage Folder

`lib/storage/`

### `upload.ts`

Responsible for controlled evidence upload operations.

### `file-validation.ts`

Responsible for file validation.

### `storage-paths.ts`

Responsible for consistent storage path generation.

### `delete-file.ts`

Responsible for storage cleanup.

---

## 22.9 Hooks Folder

`hooks/`

Hooks must contain reusable client-side logic.

### `use-voice-input.ts`

Manages voice input state.

### `use-work-records.ts`

Manages work record fetching and UI interactions.

### `use-skills.ts`

Manages skill-related state.

### `use-evidence.ts`

Manages evidence-related UI state.

### `use-profile.ts`

Manages profile-related UI state.

### `use-dashboard.ts`

Manages dashboard data and UI state.

Hooks must not duplicate backend business logic.

---

# 23. ENVIRONMENT VARIABLES

The project must use environment variables for sensitive configuration.

Example:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

SUPABASE_SERVICE_ROLE_KEY=

AI_API_KEY=

NEXT_PUBLIC_APP_URL=
```

## Environment Rules

- Never commit `.env.local`.
- Never expose AI API keys.
- Never expose service role keys.
- Never use secret keys in frontend components.
- Use server-side environment variables.
- Keep `.env.example` without actual secrets.
- Validate environment variables at startup or during server initialisation where appropriate.

The exact AI provider configuration will be decided during implementation.

---

# 24. SECURITY ARCHITECTURE

## 24.1 Authentication

- Supabase Auth.
- Protected dashboard.
- Session validation.
- API authentication.
- Logout.
- Password reset.

## 24.2 Authorisation

- Verify ownership of records.
- Verify ownership of evidence.
- Verify profile ownership.
- Verify sharing configuration.
- Protect private records.
- Protect storage.

## 24.3 Row Level Security

RLS must be enabled on private tables.

Policies must restrict access to authorised users.

## 24.4 API Security

- Validate inputs.
- Verify authentication.
- Verify ownership.
- Avoid exposing private data.
- Handle errors.
- Use server-side AI.
- Protect secrets.

## 24.5 File Security

- File validation.
- Storage access control.
- Private file handling.
- File removal.
- File size limits.
- File type restrictions.

## 24.6 Public Profile Security

- Public profile data must be selected.
- Public access must be controlled.
- Public identifiers must not expose internal IDs.
- Sharing must be opt-in.
- Sharing must be disableable.
- Public endpoints must return only approved information.

---

# 25. ERROR HANDLING ARCHITECTURE

The application must use consistent error handling.

## 25.1 Error Categories

- Authentication errors.
- Permission errors.
- Validation errors.
- AI errors.
- Database errors.
- Storage errors.
- Network errors.
- Voice errors.
- Public profile errors.

## 25.2 Error Flow

```mermaid
flowchart TD
    A[Operation] --> B{Success?}

    B -->|Yes| C[Return Data]

    B -->|No| D[Identify Error]

    D --> E[Log Appropriate Details]

    E --> F[Safe Error Response]

    F --> G[Display User Message]

    G --> H{Retry Available?}

    H -->|Yes| I[Retry]

    H -->|No| J[Alternative Action]
```

## 25.3 Error Rules

- Do not expose internal stack traces.
- Do not expose secrets.
- Do not expose database internals.
- Use simple user messages.
- Provide retry where appropriate.
- Provide alternative actions where possible.
- Handle errors consistently.

---

# 26. UI STATES

Every important page and component must support appropriate states.

## Loading

- Page loading.
- Data loading.
- Graph loading.
- AI processing.
- Upload processing.

## Empty

- No work records.
- No skills.
- No evidence.
- No graph connections.
- No profile data.

## Error

- Data unavailable.
- API failure.
- AI failure.
- Upload failure.
- Authentication failure.

## Success

- Record saved.
- Profile updated.
- Evidence uploaded.
- Sharing enabled.
- QR generated.

## Disabled

- Unsupported voice.
- Invalid form.
- Unavailable action.
- Missing required information.

The application must not leave the user with a blank screen when an operation fails.

---

# 27. RESPONSIVE ARCHITECTURE

## 27.1 Desktop

- Sidebar navigation.
- Dashboard cards.
- Main content area.
- Graph area.
- Detail panel.

## 27.2 Tablet

- Reduced navigation.
- Responsive cards.
- Flexible graph layout.
- Simplified content.

## 27.3 Mobile

- Mobile navigation.
- Large touch targets.
- Full-width voice interface.
- Responsive cards.
- Graph controls.
- Simplified detail panels.
- No horizontal overflow.

## 27.4 Responsive Rules

- Use reusable responsive components.
- Avoid fixed page widths.
- Avoid unnecessary fixed heights.
- Use appropriate spacing.
- Use responsive typography.
- Keep touch controls accessible.
- Test graph interactions on mobile.

---

# 28. PERFORMANCE ARCHITECTURE

- Use efficient queries.
- Use appropriate indexes.
- Avoid loading unnecessary records.
- Use pagination where required.
- Optimise images.
- Use lazy loading where appropriate.
- Avoid unnecessary graph rendering.
- Use efficient graph data structures.
- Keep client bundles manageable.
- Avoid unnecessary dependencies.
- Show loading states.
- Avoid repeated AI requests.
- Avoid duplicate database operations.

---

# 29. TESTING ARCHITECTURE

## 29.1 Unit Testing

Test:

- Skill matching.
- Work record validation.
- AI response validation.
- File validation.
- Graph data transformation.
- Profile data selection.

## 29.2 Integration Testing

Test:

- Work record APIs.
- AI extraction.
- Skill connections.
- Evidence metadata.
- Profile APIs.
- Sharing APIs.

## 29.3 End-to-End Testing

Test:

- Registration.
- Onboarding.
- Voice input where supported.
- Text fallback.
- Work record creation.
- Record correction.
- Work record saving.
- Skill connections.
- Graph.
- Profile generation.
- Sharing.
- Public profile.

## 29.4 Security Testing

Test:

- Private record access.
- User ownership.
- API permissions.
- Storage permissions.
- Public profile data.
- Sharing disabled.
- Authentication failures.

## 29.5 Responsive Testing

Test:

- Mobile.
- Tablet.
- Desktop.

---

# 30. DEVELOPMENT RULES

The following rules must be followed throughout the project.

## Code Rules

- TypeScript must be used.
- Avoid unnecessary `any`.
- Reuse components.
- Reuse services.
- Reuse validation.
- Avoid duplicated logic.
- Keep files organised.
- Use clear names.
- Avoid unnecessary dependencies.
- Keep code readable.
- Handle errors.

## UI Rules

- Responsive.
- Accessible.
- Consistent.
- Modern.
- Clear.
- Mobile-first.
- No unnecessary animations.
- No fake functionality.

## AI Rules

- Server-side processing.
- Structured output.
- Validation.
- User review.
- No invented information.
- No certification claims.

## Database Rules

- Secure.
- Validated.
- RLS enabled.
- Proper relationships.
- Appropriate indexes.
- User ownership.

## File Rules

- Every file must have a clear purpose.
- Do not create duplicate files.
- Do not place unrelated logic in one file.
- Do not create unnecessary abstractions.
- Do not delete existing files without checking their usage.
- Do not create multiple versions of the same component without a reason.

## Development Rules

- Complete one phase before moving to the next.
- Test each phase.
- Check existing files before creating new ones.
- Keep the architecture consistent.
- Do not randomly change the architecture.
- Do not create fake backend functionality.
- Do not leave important buttons inactive.

---

# 31. DEVELOPMENT PHASE FLOW

## Phase 1 — Foundation

- Next.js setup.
- TypeScript.
- Tailwind CSS.
- Project structure.
- Design system.
- Supabase setup.
- Environment setup.

## Phase 2 — Frontend

- Landing page.
- Authentication pages.
- Dashboard.
- Navigation.
- Layout.

## Phase 3 — Onboarding

- Language.
- Profile information.
- Voice introduction.
- Onboarding flow.

## Phase 4 — Voice

- Speech recognition.
- Transcript.
- Text fallback.
- Voice UI states.

## Phase 5 — AI

- AI integration.
- Extraction.
- Validation.
- Clarification.
- Correction.
- Skill mapping.

## Phase 6 — Work Records

- Record review.
- Editing.
- Confirmation.
- Database saving.
- Timeline.
- Search.

## Phase 7 — SkillTrace

- Skill catalogue.
- Skill connections.
- Graph data.
- Graph UI.
- Detail panels.

## Phase 8 — Evidence

- Upload.
- Storage.
- Metadata.
- Evidence status.
- Record connections.

## Phase 9 — Profile

- Profile generation.
- Editing.
- Preview.
- Public profile.

## Phase 10 — Sharing

- Sharing selection.
- QR.
- Public identifier.
- Sharing controls.

## Phase 11 — Testing

- Functional.
- AI.
- Voice.
- Database.
- Security.
- Responsive.

## Phase 12 — Deployment

- Vercel.
- Environment configuration.
- Production testing.
- Demo preparation.

---

# 32. FINAL ARCHITECTURE DECISION

KaushalTrace will use a modular monolith architecture built with Next.js, TypeScript and Tailwind CSS, with Supabase providing authentication, PostgreSQL database services and storage.

AI processing will be handled securely on the server side through dedicated AI modules. Work records, skill connections, evidence metadata and sharing information will be stored in structured database tables.

The frontend will use reusable components, organised feature modules, centralised services and shared validation schemas.

The SkillTrace graph will be generated from actual database relationships between work records, skill categories and evidence.

The public profile will be generated from worker-approved sharing information, while private information remains protected.

The project will initially support the carpenter occupation and will be developed in phases to ensure the prototype is functional, testable, maintainable and suitable for future expansion.

**KaushalTrace — Your work speaks. Your skills become visible.**
