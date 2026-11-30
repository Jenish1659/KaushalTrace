<div align="center">

# KaushalTrace

### Your Work Speaks. Your Skills Become Visible.

**Voice-first, AI-assisted skill documentation and evidence platform for skilled workers.**

![KaushalTrace presentation cover](docs/readme/cover.jpg)

![Next.js](https://img.shields.io/badge/Next.js-15-0F3D2E?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-087EA4?style=for-the-badge&logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0891B2?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-1E7A5F?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Status](https://img.shields.io/badge/Status-Hackathon_Prototype-F97316?style=for-the-badge)

**Built by Team VoxForge · Livelihood × AI × Voice Technology × Digital Inclusion**

[Overview](#overview) · [Features](#core-features) · [SkillTrace](#skilltrace--our-core-innovation) · [Architecture](#system-architecture) · [Setup](#getting-started) · [Demo](#demo-walkthrough) · [Roadmap](#roadmap)

[🌐 Live Website](kaushaltrace.vercel.app) ·
[🎬 Demo Video](YOUR_VIDEO_URL) ·
[📂 GitHub Repository](YOUR_REPOSITORY_URL)

</div>

---

## Overview

**KaushalTrace** helps skilled workers turn everyday practical experience into structured, traceable and shareable digital skill profiles. Starting with carpenters, the platform is designed to reduce the need for complicated forms, technical vocabulary and traditional resume preparation.

Workers describe completed work in their preferred supported language using voice or text. The system extracts work details and suggests relevant skills. After reviewing and confirming the information, workers can organize their work history, connect supporting evidence and share selected portfolio information through a digital link or QR code.

> We are not building another job marketplace. We are building an accessible way to communicate the practical experience behind a worker's skills.

## The problem

Skilled workers often develop valuable abilities through practical experience, apprenticeships and self-learning. Yet their work may remain difficult to communicate to potential employers, customers or training organizations.

| Challenge | KaushalTrace approach |
| :--- | :--- |
| Unstructured work experience | Organized, individual work records |
| Language and digital literacy barriers | Multilingual, voice-first interaction with text fallback |
| Difficulty preparing a resume | AI-assisted extraction and guided review |
| Limited context behind skill claims | Work-linked skills and supporting evidence |
| Repeated explanations of experience | Reusable digital portfolio |
| Privacy concerns when sharing | Worker-controlled profile visibility |

**Primary audience:** independent carpenters, furniture makers, repair workers, apprentices and small workshop artisans. Potential employers, contractors and vocational organizations can benefit from viewing information shared by workers.

## Core features

The following describes the prototype's intended capabilities and the modules represented in the project structure. Individual integrations should be validated before presenting them as fully operational.

| Feature | What it does |
| :--- | :--- |
| 🎙️ Voice-first work capture | Records spoken descriptions or accepts typed work details. |
| 🌐 Multilingual interface | Provides language selection and translated interface content. |
| ✨ AI work extraction | Identifies tasks, tools, materials, quantities and other mentioned information. |
| ✅ Human review | Lets workers correct AI suggestions before confirming a record. |
| 📋 Work history | Organizes completed activities into individual records. |
| 🧩 Skill mapping | Connects confirmed activities to a carpentry-specific skill catalogue. |
| 🕸️ SkillTrace graph | Shows relationships between work records, skills and supporting evidence. |
| 🗂️ Evidence vault | Organizes supporting photographs and documents with the relevant work. |
| 👤 Digital portfolio | Presents worker-confirmed experience and connected skills. |
| 🔗 Controlled sharing | Creates a shareable profile link or QR code for selected information. |
| 🛡️ Administration | Supports authorized review, worker management and catalogue maintenance. |
| ✉️ Account services | Covers authentication, onboarding, account settings and transactional emails. |

## Product workflow

```mermaid
flowchart TD
    A[Registration and onboarding] --> B[Choose voice or text]
    B --> C[Capture work description]
    C --> D[AI extraction and skill suggestions]
    D --> E[Review extracted details]
    E --> F{Worker confirms?}
    F -- No --> E
    F -- Yes --> G[Save work record]
    G --> H[Connect catalogue skills]
    G --> I[Attach optional evidence]
    H --> J[SkillTrace and portfolio]
    I --> J
    J --> K[Select shared information]
    K --> L[Generate controlled link or QR]
    L --> M[Public profile viewer]
```

## SkillTrace — our core innovation

A conventional resume usually lists skills as separate statements. SkillTrace is designed to make those statements more informative by connecting each skill to the work behind it.

```mermaid
graph LR
    W[Worker profile] --> R[Wooden chair repair]
    W --> T[Dining table assembly]
    R --> S1[Furniture repair]
    R --> S2[Chair repair]
    T --> S3[Table assembly]
    R --> E1[Optional work photograph]
    T --> E2[Optional work document]
```

Each connection is intended to preserve context about the recorded activity and its information source. As a worker adds more records, the profile becomes an organized history of reported practical experience.

**Important:** A worker-confirmed record is still self-reported information. Supporting evidence adds context but does not automatically prove authenticity, competence or formal certification. Any authorized human review must have its own clearly defined status.

## Product preview

<details open>
<summary><strong>Public website</strong></summary>

![KaushalTrace public website design mockup](docs/readme/home.jpg)

Product introduction, features, onboarding entry points and the voice-to-skill journey.

</details>

<details>
<summary><strong>Carpenter dashboard</strong></summary>

![KaushalTrace carpenter dashboard design mockup](docs/readme/worker-dashboard.jpg)

Work records, skill portfolio, voice entry, evidence and SkillTrace navigation.

</details>

<details>
<summary><strong>Administration dashboard</strong></summary>

![KaushalTrace administration dashboard design mockup](docs/readme/admin-dashboard.jpg)

Conceptual interface for authorized worker management, review and catalogue administration.

</details>

*These are UI design references, not verified live screenshots. Sample names, metrics and extra features shown in the designs are illustrative. Payments, appointments, messaging and job marketplace functionality are outside the core MVP scope.*

## System architecture

KaushalTrace is organized as a modular full-stack Next.js application, with route groups for public, authentication, onboarding and worker pages, an administration portal and server-side API handlers.

```mermaid
flowchart TD
    U[Public, worker and admin interfaces] --> N[Next.js App Router]
    N --> A[Server-side API route handlers]
    A --> V[Authentication, authorization and validation]
    V --> S[Domain services]
    S --> AI[AI extraction and skill mapping]
    S --> DB[(Supabase PostgreSQL)]
    S --> AU[Supabase Auth]
    S --> ST[Evidence storage]
    S --> E[Brevo email service]
    DB --> G[SkillTrace and portfolio data]
    G --> P[Controlled public profile]
```

The diagram describes the logical architecture. Server-side validation, storage rules and authorization must be enforced by the implementation, not merely by the frontend or middleware.

<details>
<summary><strong>Conceptual data relationships</strong></summary>

```mermaid
erDiagram
    USER ||--o| WORKER_PROFILE : has
    WORKER_PROFILE ||--o{ WORK_RECORD : documents
    WORK_RECORD ||--o{ WORK_RECORD_SKILL : maps
    SKILL ||--o{ WORK_RECORD_SKILL : categorizes
    WORK_RECORD ||--o{ EVIDENCE : supports
    WORKER_PROFILE ||--o{ PUBLIC_SHARE : creates
```

This is a conceptual ER diagram, not the exact physical database schema. Refer to the SQL migration for actual table names, keys, constraints and policies.

</details>

## Technology stack

| Layer | Technologies |
| :--- | :--- |
| Frontend | Next.js 15, React, TypeScript |
| Styling | Tailwind CSS v4, modular CSS, responsive design |
| Backend | Next.js Route Handlers, modular domain services |
| Database | Supabase PostgreSQL, SQL migrations and seed data |
| Authentication | Supabase Auth integration, email/password and Google OAuth flows |
| AI and voice | Work extraction service, natural-language processing, browser voice interface |
| Internationalization | Language context, translation dictionary and phrase lookup |
| Email | Brevo transactional email integration |
| Sharing | Public profile tokens and QR-based sharing |
| Development | npm, Git and GitHub |

The translation module lists English, Gujarati, Hindi, Marathi and Bengali. Voice recognition availability and accuracy depend on the browser, device and configured language. Check `package.json` for authoritative dependency versions and `lib/services/ai-extraction.service.ts` for the actual AI implementation.

## Project structure

```text
KaushalTrace/
├── app/
│   ├── (public)/              # Marketing pages
│   ├── (auth)/                # Account and recovery flows
│   ├── (onboarding)/          # Language and occupation setup
│   ├── (worker)/              # Worker portal and voice review
│   ├── admin/                 # Administration portal
│   ├── api/                   # Server-side API routes
│   ├── auth/                  # OAuth and confirmation callbacks
│   └── p/[token]/             # Public shareable profile
├── components/                # Reusable UI and voice components
├── constants/                 # Routes and occupation taxonomy
├── data/demo/                 # Sample records, skills and profiles
├── lib/
│   ├── hooks/                 # Voice interaction hooks
│   ├── i18n/                  # Translation modules
│   ├── services/              # Application business logic
│   ├── supabase/              # Database and auth clients
│   └── utils/                 # Shared utilities
├── public/images/             # Application visual assets
├── scripts/                   # Database and development utilities
├── styles/                    # Theme, layout and animation CSS
├── supabase/
│   ├── migrations/            # PostgreSQL schema migrations
│   └── seed.sql               # Seed data
├── types/                     # TypeScript database definitions
├── docs/readme/               # README visual assets
├── .env.example               # Environment template
├── middleware.ts              # Request/session middleware
├── package.json
├── package-lock.json
└── README.md
```

<details>
<summary><strong>API route overview</strong></summary>

| Route | Responsibility |
| :--- | :--- |
| `/api/auth/register`, `/api/auth/login` | Registration and login |
| `/api/auth/me`, `/api/auth/logout` | Session and profile access |
| `/api/auth/delete-account` | Account deletion workflow |
| `/api/ai/extract-work` | Work description extraction |
| `/api/work-records` | Work record operations |
| `/api/profile` | Worker profile operations |
| `/api/skills` | Skill catalogue data |
| `/api/skilltrace` | Skill relationship graph data |
| `/api/worker/stats` | Worker metrics |
| `/api/admin/auth`, `/api/admin/data` | Admin session and resource access |
| `/api/admin/stats`, `/api/admin/workers` | Admin metrics and worker operations |
| `/api/admin/verification` | Authorized review decisions |
| `/api/health` | Application health endpoint |

HTTP methods, request bodies, response formats and authorization requirements are defined in the corresponding `route.ts` files. The table lists route paths, not a tested API contract.

</details>

## Getting started

### 1. Prerequisites

- Git, Node.js (a version compatible with the installed Next.js release) and npm.
- A Supabase development project.
- Brevo credentials and any AI service credentials required by the existing environment configuration.
- A browser with microphone permission and compatible speech recognition for voice testing.

### 2. Clone and install

git clone https://github.com/Jenish1659/KaushalTrace.git

### 3. Configure environment variables

Create a local environment file from the supplied template.

**Windows PowerShell**

```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux / Git Bash**

```bash
cp .env.example .env.local
```

Fill the exact variables defined in `.env.example` and `lib/env.ts` for your local environment.

| Configuration | Purpose |
| :--- | :--- |
| Supabase project URL and public client key | Client connection and authentication |
| Supabase privileged server key | Authorized server-side administration only |
| Brevo configuration | Transactional emails, if enabled |
| AI provider configuration | Work extraction, if an external provider is used |
| Application URLs | Authentication redirects and public sharing, as required |

Never put private credentials in `NEXT_PUBLIC_*` variables, client code or the Git repository. Use development credentials and avoid production worker data.

### 4. Set up the database

Create a fresh Supabase development project, review `supabase/migrations/001_initial_schema.sql` and apply the migration to that project. Apply `supabase/seed.sql` only if appropriate for a development/demo environment. The repository also contains `scripts/supabase_schema.sql`; compare it with the migration before use and avoid applying duplicate schema definitions.

Configure the authentication providers, permitted redirect URLs, required storage buckets and access policies according to the actual implementation. Google OAuth and email confirmation require additional provider settings. Do not use a public evidence bucket for private worker files.

### 5. Start the application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If the project uses a different port or script, follow `package.json` and terminal output.

### 6. Build and quality checks

```bash
npm run build
npx tsc --noEmit
npm run
```

Use `npm run` to inspect the available lint and test scripts. Run those configured in the repository before submission. No automated test or build success is claimed by this README.

## Demo walkthrough

Use a synthetic carpenter account and fictional work details for the demo.

**Example input:** “I repaired two wooden chairs and assembled a dining table last week.”

| Expected extracted field | Example value |
| :--- | :--- |
| Work title | Chair repair and dining table assembly |
| Activities | Chair repair, table assembly |
| Quantity | Two chairs |
| Mentioned material | Wood (chairs) |
| Suggested skills | Furniture repair, chair repair, table assembly |
| Unknown tools | Not specified; do not invent |

1. Sign in and complete carpenter onboarding.
2. Open the voice input screen and speak the example, or enter it as text.
3. Review the extracted fields and confirm the corrected record.
4. Open the work history and SkillTrace views.
5. Attach an optional synthetic work photograph or document if supported.
6. Preview the digital portfolio, select shareable information and generate a link or QR code.
7. Open the shared link in a separate browser session and check that private data is not exposed.

This example illustrates the expected workflow; it is not a recorded test result.

## Responsible AI, security and privacy

KaushalTrace handles personal information and work evidence. Its design requires the following safeguards:

- AI suggestions must be reviewed and confirmed by the worker before saving; missing facts must not be invented.
- Skills must be mapped to an approved catalogue rather than arbitrary AI-generated qualifications.
- Authentication and ownership checks must protect private worker records; administrative actions require separate authorization.
- Database Row Level Security and storage policies must restrict access to authorized users.
- Microphone access requires user permission. Explain any external speech or AI processing before collecting data.
- Public links must expose only selected information and support appropriate expiration or revocation where implemented.
- Validate uploaded file types, sizes and access permissions; keep privileged keys server-side.
- Avoid sharing personal contact details, private evidence or genuine worker data in public demos and logs.

These are security requirements and design goals, not a security audit or a guarantee of production readiness. Do not deploy with real worker data until the controls have been tested.

## Roadmap

| Phase | Focus |
| :--- | :--- |
| 01 — Foundation | Carpenter-first voice documentation, work review, skill mapping, SkillTrace and controlled sharing |
| 02 — Accessibility | Improve speech reliability, regional language support, mobile usability and manual fallbacks |
| 03 — Trust | Strengthen access controls, evidence review, testing and consent-based external confirmation |
| 04 — Expansion | Add occupation-specific catalogues for more skilled trades |
| 05 — Ecosystem | Explore integrations with training institutions, livelihood organizations and recognized credential providers |

The current focus is a working, focused prototype rather than a full employment marketplace. Future partnerships and social impact are goals, not achieved outcomes.

## Contributing

Team members should work on feature branches and open pull requests for review. Keep changes small, document new environment requirements, validate AI outputs, and test affected user flows. Never commit `.env.local`, API keys, real worker evidence or generated build files. Use the repository's Issues section for reproducible bug reports and feature proposals.

```bash
git switch -c feature/your-feature-name
# Make and test your changes
git add path/to/changed-file
git commit -m "feat: describe your change"
git push -u origin feature/your-feature-name
```

## Project documentation

The repository contains planning documents for the PRD, architecture, backend, database and technology stack. Consult those documents alongside the actual source files and SQL migrations. Rename any `.md.txt` planning files to `.md` if they have not yet been corrected, and update documentation when implementation changes.

## Team & contact

**Team VoxForge** — Turning Voices into Innovation.

VoxForge builds voice-first, AI-assisted solutions focused on real-world challenges and accessible digital experiences.

**Project:** KaushalTrace  
**Domain:** Livelihood, artificial intelligence and digital inclusion  
**Contact:** [kaushaltrace@gmail.com](mailto:kaushaltrace@gmail.com)

### Meet Our Team

| Team Member | Role | GitHub |
| :--- | :--- | :--- |
| Bheda Jenish S. | Full-Stack Developer | [GitHub](https://github.com/Jenish1659) |
| Joshi Rushi V. | UI UX Design | [GitHub](https://github.com/joshirushi4L) |
| Chandra Dhairya D.| Video Editor & Presntation creator | [GitHub](https://github.com/dhairyachandra679) |

**Team VoxForge — Turning Voices into Innovation.**

## License

A license has not been specified in the supplied project structure. The repository owner should select and add a `LICENSE` file before claiming the project is open source or allowing third-party reuse.

---

<div align="center">

### Every skill has a story. KaushalTrace helps the world hear it.

**Made by Team VoxForge**

</div>
