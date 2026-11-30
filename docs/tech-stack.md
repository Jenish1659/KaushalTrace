# KaushalTrace — Technology Stack Documentation

**File Name:** `tech-stack.md`  
**Project Name:** KaushalTrace  
**Tagline:** Your work speaks. Your skills become visible.  
**Product Type:** Voice-First AI Skill Documentation Platform  
**Initial Occupation:** Carpenter  
**Platform:** Responsive Web Application  
**Architecture:** Modular Full-Stack Architecture  
**Development Approach:** Mobile-First, API-Driven and Secure  
**Initial Development Target:** 48-Hour Hackathon Prototype

---

# 1. TECHNOLOGY STACK OVERVIEW

KaushalTrace will use a modern full-stack architecture that supports responsive user interfaces, voice interaction, artificial intelligence, structured work records, interactive skill graphs, evidence management and controlled profile sharing.

The technology stack must focus on:

- Fast development.
- Maintainable source code.
- Responsive user interfaces.
- Secure authentication.
- Reliable database operations.
- Multilingual voice interaction.
- AI-based information extraction.
- Proper error handling.
- Future scalability.
- Low initial development cost.

The initial version will use a single Next.js application containing both frontend and backend functionality.

A separate Express.js, Django or FastAPI backend is not required for the initial prototype.

---

# 2. FINAL TECHNOLOGY STACK

| Layer | Technology | Purpose |
|---|---|---|
| Frontend Framework | Next.js 16 | Full-stack web application |
| UI Framework | React 19 | Interactive user interfaces |
| Programming Language | TypeScript | Type-safe development |
| Styling | Tailwind CSS 4 | Responsive styling |
| Custom Styling | CSS3 | Glassmorphism and design effects |
| UI Components | shadcn/ui | Accessible reusable components |
| Icons | Lucide React | Consistent interface icons |
| Animation | Motion | Smooth transitions |
| Forms | React Hook Form | Form management |
| Validation | Zod | Input and AI output validation |
| Client State | Zustand | Shared interaction state |
| Server State | TanStack Query | API data and cache management |
| Backend | Next.js Route Handlers | REST API endpoints |
| Runtime | Node.js 22 LTS | JavaScript server runtime |
| Database | PostgreSQL | Relational data storage |
| Database Platform | Supabase | Managed database services |
| Authentication | Supabase Auth | User and admin authentication |
| Session Management | Supabase SSR | Cookie-based authentication |
| File Storage | Supabase Storage | Evidence and profile images |
| Artificial Intelligence | Configurable LLM API | Work extraction and generation |
| Speech Recognition | Web Speech API | Speech-to-text |
| Speech Output | Speech Synthesis API | Text-to-speech |
| Graph Visualisation | React Flow | Interactive SkillTrace graph |
| Graph Layout | Dagre | Automatic graph arrangement |
| Analytics Charts | Recharts | Dashboard charts |
| QR Generation | qrcode.react | Profile QR codes |
| Notifications | Sonner | Toast notifications |
| Date Management | date-fns | Date formatting |
| Internationalisation | next-intl | Multilingual interface |
| Security | RLS, RBAC, HTTPS | Data and access protection |
| Unit Testing | Vitest | Logic testing |
| Component Testing | React Testing Library | UI testing |
| End-to-End Testing | Playwright | Complete workflow testing |
| Code Quality | ESLint | Static code analysis |
| Formatting | Prettier | Consistent code formatting |
| Version Control | Git and GitHub | Source code management |
| Deployment | Vercel | Website hosting |
| Development Editor | Visual Studio Code | Code development |
| Package Manager | npm | Dependency management |

Exact dependency versions must be locked after compatibility testing.

---

# 3. COMPLETE SYSTEM ARCHITECTURE

```text
                    KAUSHTRACE
                         |
        +----------------+----------------+
        |                |                |
     VISITOR          CARPENTER         ADMIN
        |                |                |
        +----------------+----------------+
                         |
                NEXT.JS FRONTEND
                         |
           React + TypeScript + Tailwind
                         |
        +----------------+----------------+
        |                |                |
    PUBLIC UI        WORKER UI         ADMIN UI
        |                |                |
        +----------------+----------------+
                         |
                NEXT.JS BACKEND
                         |
        Authentication + Authorisation
                         |
                  Input Validation
                         |
                  Service Layer
                         |
      +----------+-------+--------+----------+
      |          |                |          |
   AI API    PostgreSQL       Storage     Auth
      |          |                |          |
      |          +----------------+----------+
      |                       SUPABASE
      |
   Work Extraction
   Skill Mapping
   Clarification
   Corrections
   Profile Generation
```

Browser speech recognition connects to the carpenter frontend. Only the required transcript is sent to the application backend.

AI services must never receive unrestricted access to the database.

---

# 4. FRONTEND TECHNOLOGY

## 4.1 Next.js

Next.js will act as the main application framework.

### Responsibilities

- Website routing.
- Public pages.
- Authentication pages.
- Carpenter dashboard.
- Admin dashboard.
- Public worker profiles.
- Server-rendered pages.
- API Route Handlers.
- Image optimisation.
- Font optimisation.
- SEO metadata.
- Error pages.
- Loading states.

### Configuration

- App Router.
- TypeScript enabled.
- Tailwind CSS enabled.
- ESLint enabled.
- Import alias: `@/*`.
- Root-level `app/` folder.
- Server Components by default.
- Client Components only when required.

Do not create separate frontend and backend projects for the first version.

## 4.2 React

React will handle interactive interface components.

### Main Uses

- Navigation sidebar.
- Forms.
- Voice recording interface.
- Live transcript.
- AI review cards.
- Search and filtering.
- Modal windows.
- Evidence upload.
- Interactive skill graph.
- QR sharing.
- Settings.
- Admin tables.
- Dashboard analytics.

Use reusable components instead of writing the same interface code on multiple pages.

## 4.3 TypeScript

TypeScript will be used throughout the application.

### Responsibilities

- Define worker profile types.
- Define work record types.
- Define skill types.
- Define evidence types.
- Define API response types.
- Define graph types.
- Define AI extraction schemas.
- Prevent incorrect data handling.

Avoid unnecessary use of the `any` type.

Enable strict TypeScript checking.

---

# 5. COMPLETE UI DESIGN SYSTEM

## 5.1 Design Direction

The entire website must follow the approved KaushalTrace home page, login page and signup page designs.

The visual identity must combine:

- Warm cream backgrounds.
- Deep forest green.
- Lime-green highlights.
- Warm orange accents.
- Natural workshop photography.
- Frosted glass cards.
- Soft rounded corners.
- Subtle shadows.
- Clean spacing.
- Professional typography.

The website must feel designed for real workers, not like a generic AI chatbot or a standard administration template.

## 5.2 Final Colour Palette

| Colour Name | HEX Code | Usage |
|---|---|---|
| Deep Forest Green | #103B24 | Sidebar and primary buttons |
| Dark Forest | #092B1B | Main dark surfaces |
| Emerald Green | #21643D | Active controls and hover |
| Lime Accent | #CDE447 | Highlights and selected navigation |
| Olive Green | #819337 | Secondary accents |
| Warm Orange | #C56317 | Secondary buttons and emphasis |
| Terracotta | #AD481F | Decorative accents |
| Ivory Cream | #F8F1E7 | Main website background |
| Warm Beige | #EEE3D3 | Secondary background |
| Pale Sage | #E3EAD2 | Soft green cards |
| Soft Orange | #F8E1C6 | Information cards |
| Off White | #FFFCF7 | Content surfaces |
| Primary Text | #172D20 | Main text |
| Secondary Text | #646A60 | Descriptions |
| Border | #DED8CB | Card and input borders |
| Success | #287D46 | Successful actions |
| Warning | #A65D10 | Review or warning states |
| Error | #B93C32 | Errors and destructive actions |

These are proposed implementation colour values based on the approved visual references.

## 5.3 Typography

### Marketing Headings

Use Playfair Display or a similar elegant serif font for selected public-page headings.

### Application Typography

Use Plus Jakarta Sans for:

- Navigation.
- Dashboard headings.
- Buttons.
- Forms.
- Tables.
- Cards.
- Dialogs.

### Regional Language Fonts

Use:

- Noto Sans Devanagari for Hindi.
- Noto Sans Gujarati for Gujarati.

Fonts should be loaded through `next/font` or suitable locally hosted font assets.

## 5.4 Typography Scale

| Element | Desktop Size |
|---|---|
| Hero Heading | 56–64px |
| Page Heading | 32–40px |
| Section Heading | 24–32px |
| Card Heading | 18–20px |
| Body Text | 16px |
| Form Label | 14–16px |
| Supporting Text | 13–14px |
| Button Text | 15–16px |

Use responsive font sizes on smaller screens.

## 5.5 Glassmorphism

Glassmorphism will be implemented using CSS.

```css
.glass-card {
  background: rgba(255, 252, 247, 0.76);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 20px;
  box-shadow: 0 8px 28px rgba(35, 48, 29, 0.08);
}

.glass-sidebar {
  background: rgba(248, 241, 231, 0.88);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-right: 1px solid rgba(255, 255, 255, 0.8);
}

.primary-button {
  background: linear-gradient(
    135deg,
    #21643d,
    #103b24
  );
  color: #ffffff;
  border-radius: 12px;
}
```

### Glassmorphism Rules

- Use glass effects only where they improve visual quality.
- Do not place difficult-to-read text directly over images.
- Avoid excessive blur.
- Use solid backgrounds for important forms and tables when needed.
- Provide opaque fallback backgrounds.
- Maintain accessible text contrast.
- Avoid excessive transparency on mobile devices.
- Do not sacrifice performance for visual effects.

## 5.6 Border Radius

| Component | Radius |
|---|---|
| Main Cards | 20px |
| Buttons | 12px |
| Input Fields | 12px |
| Modal Windows | 24px |
| Sidebar Items | 12px |
| Status Labels | 20px or pill |
| Profile Images | 50% |
| Microphone Button | 50% |

## 5.7 Layout Breakpoints

| Device | Screen Width |
|---|---|
| Small Mobile | 320–479px |
| Mobile | 480–767px |
| Tablet | 768–1023px |
| Laptop | 1024–1439px |
| Desktop | 1440px and above |

The UI must remain responsive between all screen sizes.

## 5.8 Icons

Use `lucide-react`.

Recommended icons:

- House.
- LayoutDashboard.
- Mic.
- MicOff.
- ClipboardList.
- Hammer.
- Network.
- Images.
- UserRound.
- QrCode.
- Share2.
- ShieldCheck.
- Lock.
- Settings.
- Globe.
- Search.
- Bell.
- CircleHelp.
- LogOut.

Use consistent stroke widths and icon sizes.

Do not mix multiple unrelated icon libraries.

---

# 6. UI COMPONENT LIBRARIES

## 6.1 Tailwind CSS

Tailwind CSS will provide the main styling system.

### Responsibilities

- Layout.
- Flexbox.
- Grid.
- Responsive design.
- Spacing.
- Colours.
- Typography.
- Hover effects.
- Borders.
- Shadows.
- Transitions.

Tailwind CSS 4 should use the appropriate CSS-based theme configuration.

Do not follow older Tailwind configuration tutorials without checking compatibility.

## 6.2 shadcn/ui

Use selected shadcn/ui components instead of installing every available component.

### Required Components

- Button.
- Input.
- Label.
- Card.
- Dialog.
- Sheet.
- Dropdown Menu.
- Select.
- Checkbox.
- Switch.
- Tabs.
- Tooltip.
- Alert Dialog.
- Table.
- Avatar.
- Skeleton.
- Separator.
- Progress.

The components must be customised to match the KaushalTrace theme.

Progress indicators may represent profile completion or upload progress, but must not represent invented skill ratings.

## 6.3 Motion

Use the `motion` package for controlled animation.

### Animation Areas

- Landing page transitions.
- Sidebar open and close.
- Modal appearance.
- Card hover.
- Microphone activity indicator.
- AI processing state.
- Graph panel transitions.
- Success confirmations.
- Mobile navigation.

### Animation Rules

- Keep most transitions between 150 and 300 milliseconds.
- Avoid unnecessary continuous animation.
- Respect reduced-motion preferences.
- Do not delay important worker actions with long animations.

---

# 7. CARPENTER EXPERIENCE AFTER LOGIN

## 7.1 Login Decision Flow

```text
LOGIN SUCCESSFUL
       |
       v
CHECK AUTHENTICATED ACCOUNT
       |
       v
CHECK USER ROLE
       |
       +---- Admin ----> Admin Dashboard
       |
       +---- Worker
                |
                v
        CHECK WORKER PROFILE
                |
                +---- Missing ----> Onboarding
                |
                +---- Exists -----> Worker Dashboard
```

Role checks must occur on the server.

A worker must never be able to access administration pages by manually changing the URL.

## 7.2 Language Selection

Route:

```text
/onboarding/language
```

### UI

- KaushalTrace logo.
- Cream glass card.
- Large language selection buttons.
- English.
- Hindi.
- Gujarati.
- Continue button.
- Simple voice guidance where supported.

The selected language must be stored in the worker profile.

A user can change the language later.

## 7.3 Worker Onboarding

Route:

```text
/onboarding
```

### UI

- Step indicator.
- Basic information card.
- Display name input.
- Occupation: Carpenter.
- Optional introduction.
- Optional general location.
- Optional profile image.
- Voice introduction button.
- Skip optional information.
- Continue to dashboard.

Do not force workers to provide unnecessary personal information.

## 7.4 Carpenter Dashboard

Route:

```text
/dashboard
```

### Desktop Layout

- Frosted header.
- Forest-green sidebar.
- Warm cream content background.
- Welcome section.
- Large Add Work voice action.
- Work record statistics.
- Connected skill statistics.
- Evidence statistics.
- Profile completion.
- Recent work history.
- SkillTrace preview.
- Profile-sharing shortcut.

### Sidebar Navigation

1. Dashboard.
2. Add Work.
3. My Work.
4. My Skills.
5. SkillTrace.
6. My Evidence.
7. My Profile.
8. Share Profile.
9. Settings.
10. Help.
11. Logout.

### Top Navigation

- Current page.
- Language selector.
- Notifications where implemented.
- Profile menu.
- Help button.

### Mobile Navigation

Use a simplified bottom navigation:

- Home.
- My Work.
- Voice.
- Skills.
- Profile.

Additional pages should be available through a More menu or profile menu.

## 7.5 Add Work — Voice Interface

Route:

```text
/voice
```

This is the most important page in KaushalTrace.

### UI Components

- Large central microphone button.
- Language selector.
- Start speaking instruction.
- Live transcript panel.
- Listening status.
- Recording duration.
- Audio waveform or listening animation.
- Stop recording button.
- Cancel button.
- Edit transcript.
- Type instead option.
- Process with AI button.

### Example Instruction

"Tell us about the work you completed."

### Example Worker Input

"I repaired two wooden chairs and assembled a dining table."

### UI States

- Ready.
- Listening.
- Processing.
- Transcript available.
- Clarification required.
- Microphone permission denied.
- Voice unavailable.
- Error.
- Completed.

The microphone animation must reflect the actual listening state.

Do not show a fake recording indicator.

## 7.6 AI Extraction and Review

Route:

```text
/voice/review
```

### UI

- Original transcript preview.
- AI-generated work title.
- Extracted tasks.
- Tools mentioned.
- Materials mentioned.
- Quantity where provided.
- Work date where provided.
- Suggested skills.
- Missing information.
- Edit buttons.
- Voice correction button.
- Save draft button.
- Confirm and save button.

### Example Extracted Information

Work Title: Chair Repair and Table Assembly

Tasks:

- Repaired wooden chairs.
- Assembled a dining table.

Materials:

- Wood.

Suggested Skills:

- Furniture repair.
- Chair repair.
- Table assembly.

Source Status:

- Self-reported.

The user must be able to reject unrelated skill suggestions.

## 7.7 AI Clarification

Display AI clarification as a small conversation panel within the work review experience.

Example:

AI: "How many chairs did you repair?"

Worker: "Two chairs."

The updated quantity appears in the review card.

### Controls

- Speak answer.
- Type answer.
- Skip question.
- Edit information manually.
- Continue.

The AI must ask only relevant questions.

## 7.8 My Work

Route:

```text
/records
```

### UI

- Page heading.
- Add Work button.
- Search bar.
- Category filter.
- Record status filter.
- Evidence filter.
- Date filter.
- Grid view.
- List view.
- Work history timeline.

### Record Card

Each record card contains:

- Work title.
- Optional evidence thumbnail.
- Work description.
- Work date if provided.
- Connected skills.
- Evidence status.
- Record status.
- View button.
- Edit menu.

### Record Actions

- View.
- Edit.
- Archive.
- Delete.
- Add evidence.
- Manage connected skills.

## 7.9 Work Record Details

Route:

```text
/records/[id]
```

### Sections

- Work title and description.
- Work information.
- Tasks.
- Tools and materials.
- Connected skills.
- Evidence gallery.
- Source status.
- Original transcript, private to the worker.
- Edit record.
- Archive record.
- Delete record.

Deleting a record must require confirmation.

## 7.10 My Skills

Route:

```text
/skills
```

### UI

- Total connected skills.
- Skill category filters.
- Search bar.
- Skill cards.
- Related work record counts.
- Evidence availability.
- Skill detail panel.

Each skill must be connected to actual work records.

Do not display fabricated proficiency percentages, advanced levels or official rankings.

## 7.11 SkillTrace Graph

Route:

```text
/skilltrace
```

### UI

- Interactive graph canvas.
- Worker profile node.
- Skill nodes.
- Work record nodes.
- Evidence nodes.
- Connection lines.
- Node legend.
- Search.
- Zoom in.
- Zoom out.
- Fit view.
- Reset view.
- Node details panel.

### Graph Colours

| Node | Colour |
|---|---|
| Worker Profile | Forest Green |
| Work Record | Warm Orange |
| Skill | Olive Green |
| Evidence | Warm Beige |
| Suggested Connection | Dashed Grey |
| Confirmed Connection | Solid Green |

### Example Graph

```text
               CARPENTER PROFILE
                       |
             +---------+---------+
             |                   |
        Chair Repair        Table Assembly
             |                   |
      Furniture Repair      Furniture Assembly
             |                   |
        Photo Evidence      Self-reported Work
```

Evidence nodes must connect directly to the appropriate work records.

The graph visualises relationships rather than measuring skill quality.

## 7.12 My Evidence

Route:

```text
/evidence
```

### UI

- Upload Evidence button.
- Drag-and-drop upload area.
- File type filters.
- Image gallery.
- Document list.
- Preview panel.
- Upload progress.
- Evidence description.
- Related work record.
- Privacy information.
- Delete button.

All evidence remains private by default.

Uploading a photo does not automatically verify a worker.

## 7.13 My Profile

Route:

```text
/profile
```

### UI

- Profile photograph or avatar.
- Display name.
- Occupation.
- General location, optional.
- About section.
- Connected skills.
- Work portfolio.
- Selected evidence.
- AI-generated introduction draft.
- Edit Profile.
- Preview Profile.
- Share Profile.

AI-generated profile content must be reviewed and approved before sharing.

## 7.14 Profile Sharing

Route:

```text
/share
```

### UI

- QR code preview.
- Create share link button.
- Copy link button when available.
- Download QR code.
- Public profile preview.
- Share status.
- Expiry settings.
- Selected work records.
- Selected skills.
- Selected evidence.
- Optional contact visibility.
- Disable sharing button.

Contact information must remain hidden by default.

Admin users must not be able to expand a worker's sharing permissions without the worker's consent.

## 7.15 Public Worker Profile

Route:

```text
/p/[token]
```

### UI

- KaushalTrace branding.
- Worker-approved display name.
- Occupation.
- Approved introduction.
- Selected skills.
- Selected work portfolio.
- Selected evidence.
- Source labels.
- Optional approved contact details.

Do not show:

- Private transcripts.
- Private records.
- Internal identifiers.
- Unselected evidence.
- Account settings.
- Private contact details.

Expired or disabled links must display an unavailable page.

## 7.16 Settings

Route:

```text
/settings
```

### Sections

- Account settings.
- Language preferences.
- Voice preferences.
- Password management.
- Privacy.
- Sharing management.
- Account deletion.
- Logout.

## 7.17 Help and Support

Route:

```text
/help
```

### Features

- How to record work.
- How to correct AI mistakes.
- How to manage evidence.
- How to share a profile.
- Microphone troubleshooting.
- Privacy explanations.
- Frequently asked questions.

---

# 8. ADMIN PANEL TECHNOLOGY AND FEATURES

The admin panel will use the same design system as the carpenter dashboard, with additional administration tables, search controls and operational charts.

## 8.1 Admin Pages

| Route | Purpose |
|---|---|
| /admin | Platform overview |
| /admin/workers | Account management |
| /admin/records | Authorised record review |
| /admin/verification | External confirmation review |
| /admin/evidence | Authorised evidence management |
| /admin/skills | Skill catalogue management |
| /admin/shares | Sharing status management |
| /admin/analytics | Aggregated platform analytics |
| /admin/audit-logs | Administrative action history |
| /admin/settings | Administration settings |

## 8.2 Admin Dashboard UI

- Cream glassmorphism sidebar.
- Forest-green active navigation.
- Orange and olive icons.
- Frosted statistics cards.
- Accessible tables.
- Search and filters.
- Review queue.
- Date range selector.
- Recharts analytics graphs.
- Right-side details panel.
- Confirmation dialogs.

Natural workshop photography may be used in small header areas. It must not interfere with data readability.

## 8.3 Role-Based Access Control

Proposed roles:

- Worker.
- Admin.
- Reviewer.

### Worker

Can manage their own profile, work records, skills, evidence and sharing links.

### Admin

Can perform authorised platform management, account support, catalogue management and security operations.

### Reviewer

Can access specifically assigned submissions when a legitimate review process has been implemented.

Admin permissions must not automatically expose all private worker data.

## 8.4 Admin Security

- Server-side role checks.
- Separate administrative routes.
- Protected administrative APIs.
- Least-privilege access.
- Multi-factor authentication for privileged accounts where supported.
- Important action logging.
- Reason required for sensitive moderation actions.
- No automatic skill certification.
- No public role assignment.
- No exposure of API credentials.
- No controls that disable essential AI safety restrictions.

The earlier PRD focused on the worker application. A full admin panel is an expanded requirement and needs additional database tables, RLS policies and backend APIs before implementation.

---

# 9. BACKEND TECHNOLOGY

## 9.1 Next.js Route Handlers

Next.js Route Handlers will provide the backend APIs.

### Responsibilities

- Request handling.
- Authentication.
- Role checking.
- Ownership checking.
- Input validation.
- AI processing.
- Database operations.
- Storage operations.
- Profile sharing.
- Error responses.

### API Flow

```text
Frontend Request
       |
       v
API Route Handler
       |
       v
Authentication
       |
       v
Authorisation
       |
       v
Zod Validation
       |
       v
Service Layer
       |
       v
Repository Layer
       |
       v
Supabase / AI Provider
       |
       v
Validated Response
```

Business logic must remain in service files instead of being repeated across API routes.

## 9.2 Node.js

Use Node.js 22 LTS as the selected project runtime.

Node.js will handle:

- Backend JavaScript execution.
- API requests.
- AI provider communication.
- Cryptographic token generation.
- Data processing.
- Server-side libraries.
- Build and development tools.

Use the Node.js runtime for routes that require Node-specific modules.

## 9.3 Zod

Zod will be used to validate:

- Registration inputs.
- Profile updates.
- Work records.
- AI responses.
- Evidence metadata.
- Share settings.
- Admin requests.
- Environment variables.

Validation must happen on the server.

## 9.4 React Hook Form

React Hook Form will manage:

- Login forms.
- Signup forms.
- Profile editing.
- Work record editing.
- Evidence descriptions.
- Settings forms.
- Admin forms.

Combine it with Zod through `@hookform/resolvers`.

---

# 10. DATABASE TECHNOLOGY

## 10.1 PostgreSQL

PostgreSQL will be the primary relational database.

### Responsibilities

- Worker profiles.
- Work records.
- Skill catalogue.
- Work-to-skill connections.
- Evidence metadata.
- Verification records.
- Profile-sharing settings.
- Audit logs.
- Administration data when implemented.

### Main Features Used

- UUID primary keys.
- Foreign keys.
- Unique constraints.
- Check constraints.
- Indexes.
- JSONB.
- Database transactions.
- Row Level Security.
- Updated-at triggers.

## 10.2 Supabase

Supabase will provide the managed backend infrastructure.

### Supabase Services

1. PostgreSQL Database.
2. Supabase Auth.
3. Supabase Storage.
4. Database APIs.
5. Row Level Security.
6. SQL migrations.
7. Project dashboard.

A separate MongoDB or Firebase database is not required.

## 10.3 Database Tables

Core tables defined in [database.md](database.md):

- worker_profiles
- work_records
- skills
- work_record_skills
- evidence_items
- verification_records
- profile_shares
- profile_share_records
- profile_share_skills
- profile_share_evidence
- audit_logs

Additional admin tables proposed for a later migration:

- user_roles
- review_assignments
- moderation_actions
- platform_settings

Optional future tables:

- notifications
- analytics_events

Do not create unused tables simply to make the project appear larger.

## 10.4 Database Access

Use:

```text
@supabase/supabase-js
@supabase/ssr
```

The application will maintain:

- Browser client.
- Authenticated server client.
- Restricted privileged server client.

Do not expose privileged database keys in frontend code.

---

# 11. AUTHENTICATION TECHNOLOGY

Use Supabase Auth.

## 11.1 Authentication Features

- Email and password registration.
- Email and password login.
- Logout.
- Email verification where enabled.
- Password reset.
- Session refresh.
- Protected routes.
- Optional Google OAuth after configuration.
- Role-based access.

## 11.2 Authentication Rules

- Never store custom passwords in application tables.
- Use secure cookie-based sessions.
- Validate authenticated accounts on protected routes.
- Store roles in protected database records or trusted claims.
- Do not trust role values supplied by frontend forms.
- Prevent workers from accessing admin routes.

## 11.3 Authentication Routes

```text
/login
/register
/forgot-password
/reset-password
/auth/callback
```

For Next.js 16, use `proxy.ts` where required for session refresh and routing.

Proxy checks alone are not sufficient for access control. Sensitive operations must also enforce authorisation inside their server routes and database policies.

---

# 12. ARTIFICIAL INTELLIGENCE TECHNOLOGY

## 12.1 AI Architecture

Use a provider-independent AI service.

The application should communicate with an AI provider through a dedicated provider adapter.

This makes it possible to change the model without rewriting the entire application.

```text
Worker Transcript
       |
       v
AI Service
       |
       v
Provider Adapter
       |
       v
Selected LLM API
       |
       v
Structured JSON Output
       |
       v
Zod Validation
       |
       v
Skill Catalogue Validation
       |
       v
Worker Review
```

## 12.2 AI Responsibilities

- Understand natural language.
- Extract work descriptions.
- Extract mentioned tasks.
- Extract mentioned tools and materials.
- Suggest catalogue skills.
- Identify missing information.
- Ask clarification questions.
- Understand corrections.
- Generate profile summaries.

## 12.3 AI Provider Selection

The selected provider must support:

- Structured JSON output.
- English.
- Hindi.
- Gujarati, subject to testing.
- Reasonable response speed.
- Suitable data privacy terms.
- Affordable API usage.
- Server-side integration.

The exact AI provider and model are not locked yet.

Select one provider that the project team is eligible to use under its account and age requirements.

For testing without an available AI account, use a clearly labelled mock extraction adapter with synthetic data.

## 12.4 AI Rules

AI must never:

- Invent work experience.
- Invent tools or materials.
- Invent dates.
- Invent qualifications.
- Issue certificates.
- Assign unsupported skill ratings.
- Automatically publish a profile.
- Access another worker's data.
- Execute arbitrary commands.
- Directly modify database records.
- Make hiring decisions.

## 12.5 AI Request Limits

Recommended starting limits:

- Transcript length: 4,000 characters.
- Maximum suggested skills: 10.
- Maximum clarification rounds: 3.
- Request timeout: 30 seconds where deployment limits permit.
- Controlled retry after a temporary provider failure.
- Server-enforced usage limits.

These are initial engineering settings and may be adjusted after testing.

---

# 13. VOICE TECHNOLOGY

## 13.1 Speech-to-Text

Use the browser Web Speech API where supported.

### Language Codes

| Language | Code |
|---|---|
| English (India) | en-IN |
| Hindi | hi-IN |
| Gujarati | gu-IN |

### Features

- Start listening.
- Stop listening.
- Interim transcript.
- Final transcript.
- Language selection.
- Error detection.
- Recording state.
- Manual transcript correction.

Browser support and regional language accuracy must be tested on real devices.

Speech recognition may use browser-provider servers. Do not claim that it always works offline or that speech never leaves the device.

## 13.2 Text-to-Speech

Use browser speech synthesis.

### Responsibilities

- Read onboarding instructions.
- Read clarification questions.
- Provide optional voice feedback.
- Read simple confirmation messages.

Availability of voices depends on the browser and operating system.

## 13.3 Voice Privacy

- Request microphone access only when needed.
- Clearly indicate active listening.
- Do not record continuously in the background.
- Stop recognition when the user leaves the page.
- Do not store raw audio in the MVP.
- Explain any external speech processing before recording.
- Always provide text input as an alternative.

## 13.4 Voice Fallback

If voice recognition is not supported:

1. Display a clear message.
2. Open the text input option.
3. Preserve any existing transcript.
4. Continue the same AI extraction workflow.

Voice failure must not prevent workers from using the application.

---

# 14. SKILLTRACE GRAPH TECHNOLOGY

## 14.1 React Flow

Package:

```text
@xyflow/react
```

React Flow will be used to create the interactive SkillTrace graph.

### Features

- Custom nodes.
- Custom edges.
- Zoom.
- Pan.
- Node selection.
- Graph controls.
- Mini map, optional.
- Fit view.
- Responsive canvas.

## 14.2 Dagre

Package:

```text
@dagrejs/dagre
```

Dagre may be used to automatically arrange graph nodes.

### Responsibilities

- Organise graph levels.
- Reduce overlapping nodes.
- Position connected records.
- Arrange evidence and skills.
- Improve readability.

## 14.3 Graph Source of Truth

The graph must be generated from:

- worker_profiles
- work_records
- skills
- work_record_skills
- evidence_items
- verification_records

Do not maintain separate duplicate graph records unless a future feature genuinely requires stored graph layouts.

---

# 15. FILE STORAGE TECHNOLOGY

Use Supabase Storage.

## 15.1 Storage Buckets

```text
worker-evidence/
worker-avatars/
```

Both buckets should be private by default.

## 15.2 Supported Evidence Types

- JPEG.
- PNG.
- WebP.
- PDF.

Maximum initial file size:

- Evidence: 10 MB.
- Profile photograph: 2 MB.

## 15.3 Upload Flow

```text
Worker Selects File
        |
        v
Frontend Validation
        |
        v
Authenticated Direct Storage Upload
        |
        v
Server Checks Ownership and File Metadata
        |
        v
Evidence Record Created
        |
        v
Private Preview Available
```

Use direct authenticated uploads or properly authorised signed uploads to Supabase Storage.

Avoid sending large evidence files through Next.js serverless route bodies because hosting request limits may be smaller than the supported evidence upload size.

## 15.4 Storage Security

- Private buckets.
- Ownership policies.
- Random storage filenames.
- Allowed MIME types.
- File size checks.
- Actual file content validation.
- Temporary access URLs.
- Removal of unnecessary image metadata where possible.
- No public exposure without approval.
- Cleanup of orphaned uploads.

---

# 16. QR CODE TECHNOLOGY

Package:

```text
qrcode.react
```

### Responsibilities

- Generate QR codes.
- Render QR codes as SVG or Canvas.
- Provide downloadable QR images.
- Update previews after a new sharing link is created.

### Sharing URL Format

```text
https://your-domain.com/p/SECURE_TOKEN
```

Use Node.js cryptography for secure sharing token creation.

Store only token hashes in the database.

If an existing raw token is no longer available, allow the worker to create a replacement link rather than trying to recover it from its hash.

---

# 17. STATE MANAGEMENT

## 17.1 Zustand

Use Zustand only for shared client-side interaction state.

### Possible Stores

- Voice session.
- Work review draft.
- Graph selection.
- Navigation state.
- Temporary onboarding state.

Do not use Zustand as the permanent database.

Do not persist sensitive transcripts to local storage by default.

## 17.2 TanStack Query

Use TanStack Query for interactive server data where needed.

### Responsibilities

- Fetch work records.
- Fetch worker skills.
- Fetch evidence.
- Refetch dashboard data.
- Manage loading and failure states.
- Invalidate data after updates.

Private cached data must be cleared when the user logs out or changes accounts.

Simple server-rendered pages can fetch data directly without adding unnecessary client query logic.

---

# 18. MULTILINGUAL TECHNOLOGY

Use `next-intl`.

## 18.1 Language Files

```text
messages/
├── en.json
├── hi.json
└── gu.json
```

## 18.2 Translatable Content

- Navigation.
- Buttons.
- Form labels.
- Instructions.
- Error messages.
- Empty states.
- Confirmation messages.
- Help content.

Keep stored work descriptions in their original language unless the worker requests translation.

For the initial implementation, use the stored language preference with non-prefixed application routes to remain consistent with the architecture.

---

# 19. ANALYTICS AND CHARTS

Use Recharts for numerical dashboard information.

## 19.1 Carpenter Dashboard

Display:

- Number of saved records.
- Number of connected skills.
- Number of evidence files.
- Work records created over time.
- Profile completion.

## 19.2 Admin Dashboard

Display real aggregated data where available:

- Registered workers.
- New work records.
- Active sharing links.
- Skill catalogue usage.
- Language distribution.
- AI request success and failure counts.

Do not display fictional platform statistics as real analytics.

Advanced analytics events should only be collected after privacy requirements have been defined.

## 19.3 Chart Types

- Line charts.
- Bar charts.
- Donut charts.
- Area charts.

Do not use skill proficiency radar charts unless a legitimate assessment system exists.

---

# 20. SECURITY TECHNOLOGY

## 20.1 Security Layers

```text
HTTPS
  |
Authentication
  |
Role Verification
  |
Ownership Verification
  |
Input Validation
  |
Rate Limiting
  |
Database RLS
  |
Private Storage
  |
Audit Logging
```

## 20.2 Security Requirements

- HTTPS in production.
- Row Level Security.
- Role-based permissions.
- Server-side input validation.
- Output sanitisation.
- Secure cookie configuration.
- Same-origin and CSRF protection for relevant mutations.
- Private evidence storage.
- Cryptographically secure sharing tokens.
- Rate limiting.
- Restricted administrative access.
- Secure environment variables.
- Safe error messages.
- Dependency vulnerability checks.

## 20.3 AI Security

- Treat transcripts as untrusted input.
- Treat model output as untrusted data.
- Validate all model output.
- Prevent prompt injection from changing application permissions.
- Never give the AI unrestricted database access.
- Never send credentials to AI services.
- Avoid unnecessary personal information in prompts.

## 20.4 Security Logging

Log important security events without storing:

- Passwords.
- API keys.
- Authentication tokens.
- Raw sharing tokens.
- Private voice transcripts.
- Unnecessary personal data.

---

# 21. PACKAGE INSTALLATION

## 21.1 Create Project

```bash
npx create-next-app@16 kaushaltrace
```

Select:

- TypeScript: Yes.
- ESLint: Yes.
- Tailwind CSS: Yes.
- src directory: No.
- App Router: Yes.
- Import alias: @/*.

Then:

```bash
cd kaushaltrace
```

## 21.2 Core Dependencies

```bash
npm install @supabase/supabase-js @supabase/ssr
npm install zod react-hook-form @hookform/resolvers
npm install lucide-react sonner
npm install motion
npm install next-intl
npm install server-only
```

## 21.3 Graph and Sharing Dependencies

```bash
npm install @xyflow/react
npm install @dagrejs/dagre
npm install qrcode.react
```

## 21.4 Additional Dependencies

Install these when their related features are developed.

```bash
npm install zustand
npm install @tanstack/react-query
npm install recharts
npm install date-fns
npm install clsx tailwind-merge
npm install class-variance-authority
```

## 21.5 UI Components

```bash
npx shadcn@latest init
```

Add only required components.

```bash
npx shadcn@latest add button input label card
npx shadcn@latest add dialog sheet select
npx shadcn@latest add checkbox switch tabs
npx shadcn@latest add table avatar skeleton
npx shadcn@latest add dropdown-menu
npx shadcn@latest add alert-dialog tooltip
```

## 21.6 Testing Dependencies

```bash
npm install -D vitest jsdom
npm install -D @testing-library/react
npm install -D @testing-library/jest-dom
npm install -D @testing-library/user-event
npm install -D @playwright/test
npm install -D prettier
npm install -D supabase
```

Install Playwright browsers:

```bash
npx playwright install
```

AI SDK dependencies should be added only after selecting the provider.

---

# 22. ENVIRONMENT VARIABLES

File:

```text
.env.example
```

Content:

```env
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase public configuration
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=

# Supabase privileged server access
SUPABASE_SECRET_KEY=

# AI configuration - server only
AI_PROVIDER=
AI_PROVIDER_API_KEY=
AI_MODEL=

# AI settings
AI_TIMEOUT_MS=30000
AI_MAX_INPUT_LENGTH=4000
```

If the existing Supabase project uses legacy anon and service-role keys, update the client configuration consistently instead of mixing both naming schemes.

Rules:

- Store actual values in `.env.local`.
- Commit `.env.example`.
- Do not commit `.env.local`.
- Never expose privileged keys through public environment variables.
- Validate required environment variables.

---

# 23. COMPLETE TECHNOLOGY-BASED FOLDER STRUCTURE

```text
KaushalTrace/
│
├── app/
│   ├── layout.tsx
│   ├── globals.css
│   ├── loading.tsx
│   ├── error.tsx
│   ├── not-found.tsx
│   ├── favicon.ico
│   ├── robots.ts
│   ├── sitemap.ts
│   │
│   ├── (public)/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── how-it-works/page.tsx
│   │   ├── features/page.tsx
│   │   ├── for-workers/page.tsx
│   │   ├── about/page.tsx
│   │   ├── privacy/page.tsx
│   │   └── terms/page.tsx
│   │
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   └── reset-password/page.tsx
│   │
│   ├── auth/
│   │   └── callback/route.ts
│   │
│   ├── (worker)/
│   │   ├── layout.tsx
│   │   ├── onboarding/
│   │   │   ├── page.tsx
│   │   │   └── language/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── voice/
│   │   │   ├── page.tsx
│   │   │   └── review/page.tsx
│   │   ├── records/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       ├── page.tsx
│   │   │       └── edit/page.tsx
│   │   ├── skills/page.tsx
│   │   ├── skilltrace/page.tsx
│   │   ├── evidence/page.tsx
│   │   ├── profile/
│   │   │   ├── page.tsx
│   │   │   └── edit/page.tsx
│   │   ├── share/page.tsx
│   │   ├── settings/page.tsx
│   │   └── help/page.tsx
│   │
│   ├── admin/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── workers/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── records/page.tsx
│   │   ├── verification/page.tsx
│   │   ├── evidence/page.tsx
│   │   ├── skills/page.tsx
│   │   ├── shares/page.tsx
│   │   ├── analytics/page.tsx
│   │   ├── audit-logs/page.tsx
│   │   └── settings/page.tsx
│   │
│   ├── p/
│   │   └── [token]/page.tsx
│   │
│   └── api/
│       ├── ai/
│       │   ├── extract-work/route.ts
│       │   ├── clarify/route.ts
│       │   └── generate-profile/route.ts
│       ├── work-records/
│       │   ├── route.ts
│       │   └── [id]/
│       │       ├── route.ts
│       │       └── skills/route.ts
│       ├── skills/route.ts
│       ├── skilltrace/route.ts
│       ├── evidence/
│       │   ├── route.ts
│       │   ├── upload-url/route.ts
│       │   └── [id]/route.ts
│       ├── profile/route.ts
│       ├── profile-shares/
│       │   ├── route.ts
│       │   └── [id]/route.ts
│       ├── public/
│       │   └── profiles/
│       │       └── [token]/route.ts
│       └── admin/
│           ├── dashboard/route.ts
│           ├── workers/
│           │   ├── route.ts
│           │   └── [id]/route.ts
│           ├── records/
│           │   ├── route.ts
│           │   └── [id]/route.ts
│           ├── verification/
│           │   ├── route.ts
│           │   └── [id]/route.ts
│           ├── evidence/
│           │   ├── route.ts
│           │   └── [id]/route.ts
│           ├── skills/
│           │   ├── route.ts
│           │   └── [id]/route.ts
│           ├── shares/
│           │   ├── route.ts
│           │   └── [id]/route.ts
│           ├── analytics/route.ts
│           ├── audit-logs/route.ts
│           └── settings/route.ts
│
├── components/
│   ├── ui/
│   ├── layout/
│   │   ├── public-navbar.tsx
│   │   ├── public-footer.tsx
│   │   ├── worker-sidebar.tsx
│   │   ├── worker-header.tsx
│   │   ├── admin-sidebar.tsx
│   │   ├── admin-header.tsx
│   │   └── mobile-navigation.tsx
│   ├── auth/
│   │   ├── login-form.tsx
│   │   ├── signup-form.tsx
│   │   ├── password-field.tsx
│   │   └── auth-visual-panel.tsx
│   ├── dashboard/
│   │   ├── welcome-card.tsx
│   │   ├── statistics-card.tsx
│   │   ├── quick-actions.tsx
│   │   └── recent-records.tsx
│   ├── voice/
│   │   ├── microphone-button.tsx
│   │   ├── voice-waveform.tsx
│   │   ├── voice-controls.tsx
│   │   ├── transcript-panel.tsx
│   │   ├── language-selector.tsx
│   │   └── clarification-panel.tsx
│   ├── records/
│   │   ├── record-card.tsx
│   │   ├── record-form.tsx
│   │   ├── record-review.tsx
│   │   ├── record-filters.tsx
│   │   └── work-timeline.tsx
│   ├── skills/
│   │   ├── skill-card.tsx
│   │   ├── skill-list.tsx
│   │   └── skill-selector.tsx
│   ├── graph/
│   │   ├── skilltrace-canvas.tsx
│   │   ├── worker-node.tsx
│   │   ├── skill-node.tsx
│   │   ├── record-node.tsx
│   │   ├── evidence-node.tsx
│   │   ├── graph-controls.tsx
│   │   └── graph-details.tsx
│   ├── evidence/
│   │   ├── evidence-uploader.tsx
│   │   ├── evidence-gallery.tsx
│   │   └── evidence-preview.tsx
│   ├── profile/
│   │   ├── profile-header.tsx
│   │   ├── profile-form.tsx
│   │   ├── profile-skills.tsx
│   │   └── profile-portfolio.tsx
│   ├── sharing/
│   │   ├── qr-card.tsx
│   │   ├── share-controls.tsx
│   │   └── public-profile-preview.tsx
│   ├── admin/
│   │   ├── worker-table.tsx
│   │   ├── review-queue.tsx
│   │   ├── verification-panel.tsx
│   │   ├── skill-catalogue-table.tsx
│   │   └── analytics-charts.tsx
│   └── shared/
│       ├── glass-card.tsx
│       ├── empty-state.tsx
│       ├── loading-state.tsx
│       ├── error-state.tsx
│       ├── status-label.tsx
│       └── confirmation-dialog.tsx
│
├── hooks/
│   ├── use-voice-input.ts
│   ├── use-voice-output.ts
│   ├── use-auth.ts
│   ├── use-worker-profile.ts
│   └── use-media-query.ts
│
├── stores/
│   ├── voice.store.ts
│   ├── work-draft.store.ts
│   └── navigation.store.ts
│
├── providers/
│   └── query-provider.tsx
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── admin.ts
│   ├── auth/
│   │   ├── get-current-user.ts
│   │   ├── require-user.ts
│   │   ├── require-role.ts
│   │   └── require-worker-profile.ts
│   ├── ai/
│   │   ├── provider.ts
│   │   ├── mock-provider.ts
│   │   ├── extract-work.ts
│   │   ├── clarify-work.ts
│   │   ├── generate-profile.ts
│   │   ├── prompts/
│   │   │   ├── extract-work.prompt.ts
│   │   │   ├── clarify-work.prompt.ts
│   │   │   └── generate-profile.prompt.ts
│   │   └── schemas/
│   │       └── work-extraction.schema.ts
│   ├── services/
│   │   ├── profile.service.ts
│   │   ├── work-record.service.ts
│   │   ├── skill.service.ts
│   │   ├── skilltrace.service.ts
│   │   ├── evidence.service.ts
│   │   ├── sharing.service.ts
│   │   ├── verification.service.ts
│   │   ├── admin.service.ts
│   │   └── analytics.service.ts
│   ├── repositories/
│   │   ├── profile.repository.ts
│   │   ├── work-record.repository.ts
│   │   ├── skill.repository.ts
│   │   ├── evidence.repository.ts
│   │   └── sharing.repository.ts
│   ├── validation/
│   │   ├── common.schema.ts
│   │   ├── profile.schema.ts
│   │   ├── work-record.schema.ts
│   │   ├── evidence.schema.ts
│   │   ├── sharing.schema.ts
│   │   └── admin.schema.ts
│   ├── security/
│   │   ├── generate-token.ts
│   │   ├── hash-token.ts
│   │   ├── rate-limit.ts
│   │   ├── file-validation.ts
│   │   └── sanitize-public-profile.ts
│   ├── skills/
│   │   └── skill-mapper.ts
│   ├── graph/
│   │   ├── build-graph.ts
│   │   └── graph-layout.ts
│   ├── errors/
│   │   ├── app-error.ts
│   │   └── error-response.ts
│   ├── logging/
│   │   └── logger.ts
│   ├── env.ts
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
│   ├── graph.ts
│   ├── auth.ts
│   ├── ai.ts
│   └── api.ts
│
├── i18n/
│   ├── config.ts
│   └── request.ts
│
├── messages/
│   ├── en.json
│   ├── hi.json
│   └── gu.json
│
├── data/
│   └── demo-records.json
│
├── public/
│   ├── images/
│   │   ├── branding/
│   │   │   └── logo.svg
│   │   ├── landing/
│   │   │   ├── hero-carpenter.webp
│   │   │   └── workshop.webp
│   │   ├── auth/
│   │   │   ├── login-workshop.webp
│   │   │   └── signup-workshop.webp
│   │   ├── dashboard/
│   │   │   └── workshop-banner.webp
│   │   ├── demo/
│   │   └── placeholders/
│   ├── icons/
│   └── illustrations/
│
├── supabase/
│   ├── config.toml
│   ├── migrations/
│   │   ├── 001_initial_schema.sql
│   │   ├── 002_storage_policies.sql
│   │   └── 003_admin_roles.sql
│   └── seed.sql
│
├── tests/
│   ├── unit/
│   │   ├── skill-mapping.test.ts
│   │   ├── work-validation.test.ts
│   │   └── share-validation.test.ts
│   ├── integration/
│   │   ├── auth.test.ts
│   │   ├── records.test.ts
│   │   └── ownership.test.ts
│   └── e2e/
│       ├── login.spec.ts
│       ├── onboarding.spec.ts
│       ├── voice-workflow.spec.ts
│       ├── profile-sharing.spec.ts
│       └── admin-access.spec.ts
│
├── proxy.ts
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
├── prettier.config.mjs
├── vitest.config.ts
├── playwright.config.ts
├── components.json
├── package.json
├── package-lock.json
├── .env.example
├── .env.local
├── .gitignore
│
├── docs/
│   ├── product-requirements.md
│   ├── architecture.md
│   ├── database.md
│   ├── backend.md
│   └── tech-stack.md
├── UI_UX.md
├── RULES.md
└── README.md
```

This is the target structure, not a requirement to create every file on the first day.

Each file must have a real responsibility and working implementation when its feature is developed.

---

# 24. DEVELOPMENT AND TESTING TOOLS

## 24.1 Development Tools

- Visual Studio Code.
- Node.js.
- npm.
- Git.
- GitHub.
- Supabase Dashboard.
- Browser Developer Tools.
- Postman or Bruno.

## 24.2 Unit Testing

Use Vitest.

Test:

- AI output validation.
- Skill mapping.
- Profile sanitisation.
- Share token validation.
- Input validation.
- Graph generation.

## 24.3 Component Testing

Use React Testing Library.

Test:

- Form validation.
- Microphone UI states.
- Record review.
- Language selection.
- Evidence upload states.
- Confirmation dialogs.

## 24.4 End-to-End Testing

Use Playwright.

Test the complete user journey:

1. Registration.
2. Login.
3. Onboarding.
4. Work entry.
5. AI extraction.
6. Review and correction.
7. Record saving.
8. SkillTrace.
9. Profile sharing.
10. Logout.

Use mocked speech recognition for repeatable automated tests and real-device tests for actual microphone behaviour.

---

# 25. DEPLOYMENT TECHNOLOGY

Use Vercel for hosting the Next.js application.

Use Supabase for the database, authentication and storage.

## Deployment Flow

```text
LOCAL DEVELOPMENT
        |
        v
GIT COMMIT
        |
        v
GITHUB REPOSITORY
        |
        v
VERCEL BUILD
        |
        v
DEPLOYED WEBSITE
        |
        v
SUPABASE + AI SERVICES
```

## Deployment Checklist

- Environment variables configured.
- Database migrations applied.
- Seed data inserted.
- Storage buckets created.
- Authentication redirect URLs configured.
- HTTPS working.
- Protected routes tested.
- Voice functionality tested.
- Public profile tested.
- Production build successful.
- Private credentials excluded from browser bundles.

Do not expose real worker data until privacy and access-control tests pass.

---

# 26. DEVELOPMENT COST PLAN

The initial project should use open-source libraries and suitable free or eligible service tiers where available.

| Technology | Initial Cost Strategy |
|---|---|
| Next.js | Open source |
| React | Open source |
| TypeScript | Open source |
| Tailwind CSS | Open source |
| shadcn/ui | Open source |
| Lucide | Open source |
| Motion | Core library available without payment |
| React Flow | Open-source core |
| Supabase | Free tier where eligible |
| Vercel | Suitable eligible prototype hosting tier |
| GitHub | Free plan where eligible |
| AI Provider | Depends on available model and quota |
| Web Speech API | Browser capability, subject to availability |
| Testing Libraries | Open source |

Free service quotas, usage conditions and account eligibility must be checked before development.

Do not assume that AI processing will remain unlimited or permanently free.

---

# 27. 48-HOUR TECHNOLOGY IMPLEMENTATION PRIORITY

## Priority 1 — Core Foundation

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- Supabase.
- Supabase Auth.
- Zod.
- Lucide React.

## Priority 2 — Main Product Functionality

- Voice input.
- AI provider integration.
- Work record processing.
- Skill mapping.
- React Flow.
- Supabase Storage.
- QR profile sharing.

## Priority 3 — UI Improvements

- Motion.
- Selected shadcn/ui components.
- Multilingual interface.
- Additional animations.
- Improved graph layout.
- Additional dashboard charts.

## Priority 4 — Expanded Administration

- Worker management.
- Assigned reviewer workflow.
- Admin skill catalogue management.
- Admin analytics.
- Audit logs.
- Advanced administrative settings.

The full admin system is not required for the initial 48-hour demo.

---

# 28. TECHNOLOGIES TO AVOID IN THE MVP

Do not introduce unnecessary infrastructure such as:

- Kubernetes.
- Microservices.
- Multiple databases.
- Blockchain.
- Separate Express.js backend.
- Separate FastAPI backend.
- Complex multi-agent frameworks.
- Vector databases.
- Redis unless required for a specific function.
- Native mobile frameworks.
- Complex payment systems.
- Multiple AI providers running simultaneously.

These technologies are not needed to demonstrate the main KaushalTrace workflow.

---

# 29. FINAL DEVELOPMENT RULES

1. Follow the approved KaushalTrace visual theme.
2. Keep public, worker and admin interfaces separate.
3. Reuse components.
4. Avoid duplicate business logic.
5. Keep the database as the source of truth.
6. Keep API keys on the server.
7. Validate every important input.
8. Validate every AI response.
9. Require worker review before confirming AI-generated records.
10. Do not generate fake verification results.
11. Do not display unsupported skill scores.
12. Protect private evidence.
13. Keep public sharing under worker control.
14. Implement text fallback for voice.
15. Use responsive layouts.
16. Handle loading and empty states.
17. Handle errors properly.
18. Test user roles and ownership.
19. Avoid unnecessary packages.
20. Commit package-lock.json.
21. Test the production build.
22. Do not introduce fake buttons or placeholder features into the final demo.

---

# 30. OFFICIAL DOCUMENTATION

- Next.js: https://nextjs.org/docs
- React: https://react.dev
- TypeScript: https://www.typescriptlang.org/docs/
- Tailwind CSS: https://tailwindcss.com/docs
- Supabase: https://supabase.com/docs
- shadcn/ui: https://ui.shadcn.com
- Motion: https://motion.dev
- React Flow: https://reactflow.dev
- Zod: https://zod.dev
- Web Speech API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API
- Vercel: https://vercel.com/docs
- Playwright: https://playwright.dev
- Vitest: https://vitest.dev

---

# 31. FINAL TECHNOLOGY DEFINITION

KaushalTrace will be developed as a responsive Next.js and TypeScript web application using Tailwind CSS, Supabase PostgreSQL, Supabase Auth, Supabase Storage, browser voice capabilities and a configurable AI provider.

The frontend will follow a warm cream, forest-green, lime-green and orange glassmorphism design system.

The carpenter will be able to describe completed work, review AI-extracted information, correct mistakes, save structured work records, connect skills, explore the SkillTrace graph and create a controlled shareable profile.

The admin panel will support authorised platform management without weakening worker privacy or generating unsupported certification claims.

The architecture will remain modular, maintainable and suitable for future expansion into other occupations.

**KaushalTrace — Your work speaks. Your skills become visible.**
4. Final UI colour combination
Use this palette consistently across the home page, login, signup, carpenter dashboard and admin panel.

Forest Green
#103B24


Dark Forest
#092B1B


Lime Accent
#CDE447


Olive Green
#819337


Warm Orange
#C56317


Terracotta
#AD481F


Ivory Cream
#F8F1E7


Warm Beige
#EEE3D3
