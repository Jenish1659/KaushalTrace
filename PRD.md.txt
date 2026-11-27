# KaushalTrace
## Product Requirements Document (PRD)

**Project Name:** KaushalTrace  
**Tagline:** Your work speaks. Your skills become visible.  
**Product Type:** Voice-first, AI-powered skill documentation and evidence platform  
**Platform:** Responsive Web Application (Mobile-first)  
**Initial Occupation:** Carpenter  
**Target Users:** Informal workers, self-taught workers, skilled tradespeople and workers with practical experience but limited structured work documentation.

---

# 1. PROJECT OVERVIEW

KaushalTrace is an AI-powered, voice-first platform designed to help workers transform their practical work experience into structured, reviewable and shareable skill profiles. Many people learn valuable skills through real work, apprenticeships, self-learning and daily activities, but they may not have a formal CV, structured work portfolio or a convenient way to explain their skills.

Traditional CVs and job platforms often depend on written forms, education details, formal certificates and structured descriptions. These requirements can make it harder for some skilled workers to communicate what they can actually do.

KaushalTrace solves this documentation problem by allowing workers to describe their work naturally through voice or text. AI understands their descriptions, extracts work-related information, identifies relevant skill categories, asks follow-up questions when important information is missing and creates structured work records. Workers can review, edit, correct and approve all information before it is saved.

The platform connects recorded work activities to relevant skills through a feature called **SkillTrace**, an interactive skill evidence graph that connects individual work records, suggested skills, evidence and source information. Instead of showing skills as unsupported labels, KaushalTrace allows users to explore the work records that support each skill.

Workers can build a digital work profile, attach optional evidence, organise their work history and create a QR-based sharing profile that they control.

KaushalTrace does not replace formal certifications, professional assessments or employer verification. It focuses on documenting practical experience, making skill claims traceable and helping workers communicate their work more clearly.

---

# 2. PROBLEM STATEMENT

Many workers gain practical skills through hands-on work, self-learning, apprenticeships and daily experience. However, their skills may remain difficult to communicate because they lack organised work records, professional CVs, digital portfolios or formal documentation.

A carpenter may have repaired furniture, assembled wooden structures, measured materials, completed customer work and used different tools for years, yet may have no organised digital record of these activities.

Existing documentation methods may require workers to:

- Type long descriptions.
- Fill out complicated forms.
- Understand formal skill terminology.
- Prepare a CV from scratch.
- Collect and organise work evidence manually.
- Explain their experience repeatedly to different people.

The problem is not necessarily a lack of skills. It is the difficulty of documenting, organising and communicating practical experience in a structured and accessible way.

KaushalTrace aims to reduce this gap by allowing workers to document their work using natural voice interaction and turn their descriptions into organised work records connected to relevant skill categories.

---

# 3. PRODUCT VISION

The vision of KaushalTrace is to create a worker-controlled digital skill history where practical experience can be recorded, organised, connected to skills, supported by optional evidence and shared when needed.

The platform should allow a worker to:

1. Describe work through voice or text.
2. Convert descriptions into structured work records.
3. Identify skills connected to recorded work.
4. Correct AI misunderstandings.
5. Add optional supporting evidence.
6. Build a chronological work history.
7. Explore the SkillTrace graph.
8. Create a practical digital work profile.
9. Share selected information through a QR code or profile link.
10. Control what information is publicly visible.

---

# 4. INITIAL TARGET USERS

## 4.1 Primary Users: Carpenters

The first supported occupation will be carpentry.

The system will be designed for carpenters who may:

- Work independently.
- Work with small businesses.
- Work as apprentices.
- Learn through practical experience.
- Repair furniture.
- Assemble wooden furniture.
- Create wooden products.
- Install wooden fittings.
- Perform furniture maintenance.
- Have limited access to formal CV tools.

## 4.2 Secondary User: Profile Viewer

A profile viewer may be a potential employer, customer, contractor, workshop owner or another person interested in understanding the worker's documented experience.

A profile viewer should be able to:

- View the worker's approved profile.
- Explore selected skills.
- View relevant work records.
- View evidence that the worker has chosen to share.
- Understand the source and status of skill claims.
- Access contact details only if the worker has chosen to share them.

## 4.3 Future Target Users

The platform may later support:

- Electricians.
- Plumbers.
- Mechanics.
- Painters.
- Welders.
- Tailors.
- Construction workers.
- Appliance repair workers.
- Other informal and skilled workers.

These occupations are not part of the first prototype.

---

# 5. PRODUCT OBJECTIVES

The primary objectives of KaushalTrace are:

- Make work documentation accessible through voice.
- Reduce dependence on complicated written forms.
- Convert spoken work descriptions into structured records.
- Allow workers to review and correct AI-generated information.
- Connect skills to supporting work records.
- Provide a clear distinction between self-reported and supported information.
- Help workers build a practical digital portfolio.
- Enable controlled and privacy-conscious profile sharing.
- Create an accessible and responsive web experience.
- Demonstrate the practical use of AI for skill documentation.

---

# 6. PRODUCT SCOPE

## 6.1 Core Features

The platform must include:

1. Voice-first onboarding.
2. Language selection.
3. Speech-to-text.
4. Text-based fallback.
5. AI work extraction.
6. AI clarification questions.
7. Work record review and correction.
8. Work history.
9. Carpenter skill mapping.
10. SkillTrace graph.
11. Optional evidence uploads.
12. Evidence and source status.
13. Digital skill profile.
14. Profile editing.
15. QR profile sharing.
16. Privacy and sharing controls.
17. Responsive dashboard.
18. Authentication and user account management.
19. Database integration.
20. Error handling and accessibility.

## 6.2 Out-of-Scope Features for the First Version

The following will not be developed in the initial prototype:

- Full job marketplace.
- Employer recruitment dashboard.
- Payment system.
- Worker salary management.
- Government certification integration.
- Official skill certification.
- Blockchain-based credentials.
- Complex identity verification.
- AI-based hiring decisions.
- Automated worker ranking.
- Multiple occupation support.
- Large-scale assessment systems.
- Advanced analytics platform.
- Paid subscription system.
- Native Android or iOS applications.

---

# 7. USER FLOW

## 7.1 First-Time User Flow

1. User opens KaushalTrace.
2. User views the introduction and project purpose.
3. User selects a preferred supported language.
4. User begins onboarding.
5. User provides basic profile information.
6. User describes their occupation and work experience.
7. User describes work activities through voice or text.
8. AI processes the description.
9. AI generates a structured work record.
10. AI asks follow-up questions if necessary.
11. User reviews the extracted information.
12. User corrects or confirms the information.
13. User saves the work record.
14. The record is connected to suggested skill categories.
15. The SkillTrace graph updates.
16. The user's work history updates.
17. The profile is generated from confirmed information.
18. User reviews their profile.
19. User selects sharing preferences.
20. User creates a QR code or profile link.

## 7.2 Returning User Flow

1. User logs in.
2. User opens the dashboard.
3. User sees their profile progress and recent work records.
4. User can add new work using voice or text.
5. AI extracts the work details.
6. User reviews and confirms the record.
7. The record is saved.
8. Skills and graph connections update.
9. Profile and work history update.
10. User can edit, delete, organise or share their records.

---

# 8. DETAILED FEATURE REQUIREMENTS

## 8.1 Landing Page

The landing page should explain the purpose of KaushalTrace in a simple and visual manner.

### Features

- KaushalTrace logo and branding.
- Tagline: Your work speaks. Your skills become visible.
- Short explanation of the platform.
- Clear Start Your Skill Profile button.
- How KaushalTrace Works section.
- Voice-first experience demonstration.
- SkillTrace graph preview.
- Example worker profile.
- Accessibility-focused design.
- Supported language information.
- Login button.
- Register or Get Started button.
- Responsive layout.
- Footer with privacy, about and contact information.

### Landing Page Sections

1. Hero section.
2. How it works.
3. Work-to-skill connection demonstration.
4. SkillTrace graph preview.
5. Worker profile preview.
6. Privacy and control section.
7. Call-to-action section.
8. Footer.

The landing page must not look like a generic job portal or a plain government website.

---

## 8.2 Language Selection

Users must be able to select a supported language for the voice experience.

### Features

- Language selection screen.
- Clear language names.
- Native language labels where practical.
- Selected language indicator.
- Change language option.
- Voice recognition language setting where supported.
- Voice response language setting where supported.
- Text fallback.
- Language preference saved to the user profile.

### Initial Language Plan

The initial language support should prioritise testing:

- English.
- Hindi.
- Gujarati.

Actual speech recognition and AI quality must be tested before claiming full support for a language.

---

## 8.3 Voice-Based Onboarding

The onboarding experience should help users explain their work without requiring them to complete long forms.

### Onboarding Information

- Name or preferred display name.
- Occupation.
- Years or duration of experience, if the user chooses to provide it.
- Work type.
- Work description.
- Preferred language.
- Optional profile photograph.
- Optional location at a general level.
- Optional contact information.

### Voice Interaction

- Large microphone button.
- Start recording interaction.
- Stop recording interaction.
- Recording indicator.
- Processing indicator.
- Transcript display.
- Edit transcript.
- Replay spoken input where supported.
- Retry recording.
- Cancel recording.
- Text input alternative.
- Clear error messages.
- Confirmation before saving.

### Voice UI States

The interface must handle:

- Idle.
- Ready to record.
- Recording.
- Listening.
- Processing.
- Transcript available.
- Clarification needed.
- Error.
- Completed.

The interface must clearly indicate when speech is being recorded and when it is not.

---

## 8.4 AI Work Understanding and Extraction

The AI extraction engine is one of the core features of KaushalTrace.

It must transform natural work descriptions into structured work records.

### Input Examples

A worker may say:

"I repair wooden chairs, assemble tables and make shelves for customers."

The AI should extract relevant information without adding details that the worker did not provide.

### Structured Work Information

The system should attempt to extract:

- Work title.
- Work description.
- Occupation.
- Work activity.
- Task.
- Tools mentioned.
- Materials mentioned.
- Context.
- Customer or work type, if mentioned.
- Date or time period, if mentioned.
- Quantity, if mentioned.
- Duration, if mentioned.
- Suggested skill categories.
- Missing or unclear details.
- Original transcript.
- Extraction status.

### Extraction Rules

- Do not invent quantities.
- Do not invent dates.
- Do not invent work duration.
- Do not invent customers.
- Do not invent tools.
- Do not invent materials.
- Do not invent skill levels.
- Do not invent qualifications.
- Do not convert vague statements into exact claims.
- Preserve the original transcript.
- Allow the user to review all extracted information.

If information is not provided, the system should leave the field empty or mark it as unknown.

---

## 8.5 AI Clarification System

The AI should ask relevant follow-up questions when the work description is incomplete or unclear.

### Example

User:

"I repair furniture."

AI:

"What type of furniture do you usually repair?"

User:

"Mostly wooden chairs and tables."

AI:

"Would you like to add this as a work record?"

### Clarification Rules

- Ask one clear question at a time.
- Avoid unnecessarily long conversations.
- Avoid repeating questions already answered.
- Ask only relevant questions.
- Do not pressure users to disclose private information.
- Allow users to skip questions.
- Allow users to stop onboarding.
- Allow users to add incomplete records.
- Clearly show when a record contains incomplete information.

The AI should not ask unnecessary questions simply to make the conversation longer.

---

## 8.6 Work Record Builder

Each confirmed work activity should be stored as an individual work record.

### Work Record Fields

- Record ID.
- Worker ID.
- Work title.
- Work description.
- Original transcript.
- Occupation.
- Activity category.
- Tasks.
- Tools.
- Materials.
- Date or time period.
- Quantity, if provided.
- Duration, if provided.
- Context.
- AI extraction status.
- User confirmation status.
- Created date.
- Updated date.
- Skill connections.
- Evidence connections.
- Record visibility.
- Record status.

### Record Status

- Draft.
- AI processed.
- Needs review.
- Confirmed.
- Updated.
- Archived.

### Work Record Actions

- View.
- Edit.
- Correct.
- Confirm.
- Save.
- Delete.
- Archive.
- Add evidence.
- Connect skills.
- Change sharing settings.

Users must be able to correct AI-generated information without recreating the entire record.

---

## 8.7 Natural Voice Correction

The system must support corrections during the conversation and during record review.

### Example

AI:

"You repaired three chairs."

Worker:

"No, I repaired two chairs."

The system should:

1. Identify the correction.
2. Update the relevant field.
3. Display the updated information.
4. Ask for confirmation when needed.
5. Save the correction after confirmation.

### Correction Rules

- Preserve the original transcript.
- Record corrected information separately where appropriate.
- Do not overwrite confirmed information without user action.
- Display the updated value.
- Allow manual editing.
- Avoid repeatedly asking the same correction.
- Do not automatically assume ambiguous corrections.

---

## 8.8 Carpenter Skill Mapping

KaushalTrace will initially use a controlled carpenter skill taxonomy.

AI may suggest skills from this predefined list.

### Initial Skill Categories

#### A. Furniture Assembly

- Table assembly.
- Chair assembly.
- Cupboard assembly.
- Furniture component assembly.

#### B. Measurement and Marking

- Measuring dimensions.
- Marking work materials.
- Reading or following provided measurements.

#### C. Wood Cutting

- Preparing wood for a project.
- Cutting wood based on provided measurements.
- Preparing materials for assembly.

#### D. Furniture Repair

- Repairing damaged furniture.
- Repairing wooden chairs.
- Repairing wooden tables.
- Basic furniture maintenance.

#### E. Wood Finishing

- Sanding.
- Surface preparation.
- Applying finishing products, when reported.

#### F. Furniture Installation

- Installing furniture.
- Installing wooden fittings.
- Positioning and fitting furniture components.

#### G. Woodworking

- Creating wooden products.
- Preparing wooden components.
- Assembling wooden structures.

#### H. Tool Familiarity

- Tools mentioned in work records.
- Tool familiarity based on reported activities.

Tool familiarity must not be treated as a safety qualification or proof of competence.

### Skill Mapping Rules

- Skills must be mapped from the predefined skill catalogue.
- AI may suggest relevant skills.
- User must be able to review suggestions.
- Skills should be connected to specific work records.
- No unsupported skill should be added automatically.
- Skills should not be assigned official levels.
- No skill certification should be implied.
- Workers should be able to remove incorrect connections.

---

## 8.9 SkillTrace Graph

SkillTrace is the central product differentiator of KaushalTrace.

It is an interactive graph that connects work records, skills and evidence sources.

### Graph Components

- Worker node.
- Skill nodes.
- Work record nodes.
- Evidence nodes.
- Source or verification status.
- Connection lines.

### Graph Structure

Worker Profile → Skills → Work Records → Supporting Evidence.

The graph should allow users to explore the relationship between a skill and the work records associated with it.

### Graph Features

- Interactive graph.
- Zoom.
- Pan.
- Node selection.
- Expand connections.
- Collapse connections.
- Skill node details.
- Work record details.
- Evidence details.
- Clear source labels.
- Graph legend.
- Empty-state illustration.
- Loading state.
- Error state.
- Responsive graph.
- Mobile graph navigation.
- Reset view button.

### Graph Interaction

When a user selects a skill node:

- Display skill name.
- Display associated work records.
- Display evidence connections.
- Display the source status.
- Allow opening a connected record.

When a user selects a work record:

- Display the work description.
- Display the associated skills.
- Display supporting evidence.
- Display record status.
- Allow editing.

The graph must not visually imply that the user has been officially assessed or certified.

---

## 8.10 Evidence Management

Workers may attach supporting evidence to work records.

### Evidence Types

- Photographs.
- Documents.
- Work-related images.
- Certificates.
- External confirmation, where available and consented.
- Other permitted supporting material.

### Evidence Information

- Evidence ID.
- Worker ID.
- Work record ID.
- File name.
- File type.
- File size.
- Upload date.
- Evidence description.
- Evidence source.
- Visibility status.
- Consent status where relevant.
- Evidence category.
- Storage reference.

### Evidence Features

- Upload.
- Preview.
- View.
- Remove.
- Replace.
- Attach to a work record.
- Add description.
- Change visibility.
- Display evidence status.
- Validate file type.
- Validate file size.
- Handle failed uploads.
- Display upload progress.
- Display storage errors.

### Evidence Rules

- Evidence is optional.
- Uploads must not be treated as automatic proof of competence.
- Images must not automatically certify a skill.
- Workers must control what they share.
- Private evidence must not be accessible through public profile links.
- The system must not expose hidden file storage paths.
- Evidence must be linked to the relevant work record when possible.

---

## 8.11 Evidence and Source Status

KaushalTrace must distinguish between different types of information sources.

### Status Categories

**1. Self-reported**

Information entered or described by the worker without additional supporting material.

**2. Evidence-supported**

A work record has supporting material attached. This does not automatically mean the material proves the claimed skill.

**3. Externally confirmed**

Information has been confirmed by a relevant external person or source through an actual confirmation process.

**4. Formally certified**

A recognised formal certification has been provided and its authenticity or source has been appropriately checked before displaying this status.

### Rules

- AI confidence is not verification.
- Uploaded photographs are not certification.
- Self-reported work must not be presented as externally confirmed.
- Confirmation must have an actual source.
- Certification must not be fabricated.
- Status labels must be clearly visible.
- Verification details should be available where appropriate.

---

## 8.12 Work History and Timeline

Workers must be able to view their saved work records chronologically.

### Timeline Features

- Chronological work records.
- Record title.
- Short description.
- Work date or time period, when provided.
- Connected skill categories.
- Evidence indicator.
- Source status.
- Record preview.
- Record editing.
- Record deletion.
- Record archiving.
- Filter by skill.
- Filter by date, where dates are available.
- Search records.
- Empty state.

The timeline must not fabricate dates or work durations.

---

## 8.13 Worker Dashboard

The dashboard must provide a clear overview of the worker's profile and activity.

### Dashboard Sections

- Welcome section.
- Worker profile summary.
- Occupation.
- Profile completion information.
- Recent work records.
- Skill overview.
- SkillTrace preview.
- Evidence overview.
- Add new work button.
- Voice entry button.
- View work history.
- View skills.
- View profile.
- Share profile.

### Dashboard Statistics

The dashboard may display:

- Total saved work records.
- Number of connected skills.
- Number of evidence items.
- Number of confirmed work records.
- Profile completion progress.

Statistics must be based on actual saved data.

Profile completion must not be interpreted as a skill rating.

---

## 8.14 Worker Profile Generator

KaushalTrace must create a practical profile based on confirmed worker information.

### Profile Information

- Display name.
- Occupation.
- Profile photograph, optional.
- General location, optional.
- User-confirmed introduction.
- Work history.
- Skill categories.
- Connected work records.
- Evidence indicators.
- Source information.
- Selected contact details.
- Profile sharing preferences.

### Profile Generator

AI may generate:

- Short professional introduction.
- Work summary.
- Skills summary.
- Work experience summary.
- Portfolio descriptions.

### Generation Rules

- Use confirmed work records.
- Do not invent work history.
- Do not invent years of experience.
- Do not invent formal qualifications.
- Do not invent customer names.
- Do not invent skill levels.
- Allow editing.
- Require user approval before publishing.
- Avoid exaggerated language.

---

## 8.15 Profile Editing

Workers must be able to edit their profile.

### Editable Fields

- Display name.
- Occupation.
- Introduction.
- General location.
- Profile photograph.
- Contact information.
- Selected skills.
- Selected work records.
- Profile visibility.

### Profile Actions

- Edit.
- Save.
- Preview.
- Cancel.
- Reset selected edits.
- Share.
- Disable sharing.

---

## 8.16 QR Code and Profile Sharing

KaushalTrace must allow workers to share selected profile information through a QR code and a profile link.

### Sharing Features

- Generate QR code.
- Generate public profile link.
- Preview public profile.
- Copy link.
- Download QR code.
- Regenerate link if supported.
- Disable public sharing.
- Select shared work records.
- Select shared skills.
- Select evidence.
- Control contact visibility.

### Public Profile Rules

Only information approved for sharing should be displayed.

The public profile must not expose:

- Private transcripts.
- Private evidence.
- Hidden contact information.
- Internal database IDs.
- Authentication information.
- AI prompts.
- API keys.
- Internal processing information.

### QR Sharing

The QR code must open a public profile page rather than a private dashboard.

The public profile must remain accessible without requiring the viewer to log in, if the worker has enabled public sharing.

---

## 8.17 Public Worker Profile

A public profile should be simple, accessible and professional.

### Public Profile Sections

- Profile header.
- Display name.
- Occupation.
- Introduction.
- Selected skills.
- Work portfolio.
- Work record details.
- Evidence indicators.
- Source status.
- Optional contact details.
- QR or sharing information where relevant.

### Public Profile Features

- Mobile-friendly design.
- No access to private dashboard.
- No editing controls.
- No private information.
- Clear source labels.
- Clear evidence descriptions.
- Clear profile owner sharing controls.
- Profile disabled state if sharing has been turned off.

---

## 8.18 Authentication and Account Management

The platform should support secure user accounts.

### Authentication Features

- Register.
- Login.
- Logout.
- Password-based authentication where enabled.
- Password reset.
- Session management.
- Account settings.
- Account deletion request.
- Secure access to private records.

Authentication should be implemented using Supabase Auth.

Private records must be accessible only to their owner or properly authorised services.

---

## 8.19 User Settings

The settings section should include:

- Language preference.
- Profile visibility.
- Contact visibility.
- Voice preference where supported.
- Notification preferences, if implemented.
- Account information.
- Password management.
- Sharing settings.
- Account deletion request.

---

## 8.20 Search and Filtering

Workers should be able to search their own work records.

### Search

- Search work titles.
- Search work descriptions.
- Search connected skills.
- Search tools mentioned.

### Filters

- Skill category.
- Work date, where available.
- Record status.
- Evidence status.

Search must not expose information from other workers.

---

## 8.21 Notifications and Feedback

The interface must provide feedback for user actions.

### Feedback Examples

- Record saved successfully.
- Record updated.
- Record deleted.
- Evidence uploaded.
- Upload failed.
- Profile updated.
- QR generated.
- Sharing enabled.
- Sharing disabled.
- Invalid input.
- Session expired.
- AI processing failed.

Feedback should use clear and simple language.

---

# 9. AI SYSTEM REQUIREMENTS

## 9.1 AI Responsibilities

AI may:

- Understand spoken or written work descriptions.
- Extract structured work information.
- Suggest skill categories.
- Ask clarification questions.
- Identify missing information.
- Generate work descriptions.
- Generate worker profile summaries.
- Interpret corrections.
- Explain why a skill is suggested.
- Organise information into structured records.

## 9.2 AI Limitations

AI must not:

- Officially certify a worker.
- Automatically award formal qualifications.
- Make hiring decisions.
- Assign unsupported skill levels.
- Invent work experience.
- Invent work dates.
- Invent tools.
- Invent materials.
- Invent evidence.
- Claim that an image proves competence.
- Claim external verification without actual confirmation.
- Automatically publish unreviewed profiles.

## 9.3 AI Output Structure

AI extraction should use structured JSON.

Suggested structure:

{
  "work_title": "",
  "occupation": "Carpenter",
  "work_description": "",
  "tasks": [],
  "tools": [],
  "materials": [],
  "work_context": "",
  "date": null,
  "duration": null,
  "quantity": null,
  "suggested_skills": [],
  "missing_information": [],
  "needs_clarification": false,
  "original_transcript": "",
  "status": "needs_review"
}

The implementation must validate AI output before saving.

The AI output must not be directly trusted as database input without validation.

---

# 10. DATABASE REQUIREMENTS

The database will be implemented using Supabase.

## 10.1 Users

Contains account-related information.

Fields:

- ID.
- Email or authentication identifier.
- Account creation date.
- Account status.

Authentication information must be managed through the authentication system.

## 10.2 Worker Profiles

Fields:

- ID.
- User ID.
- Display name.
- Occupation.
- Introduction.
- General location.
- Profile photograph reference.
- Preferred language.
- Profile visibility.
- Contact visibility.
- Created date.
- Updated date.

## 10.3 Work Records

Fields:

- ID.
- Worker ID.
- Work title.
- Description.
- Original transcript.
- Occupation.
- Tasks.
- Tools.
- Materials.
- Context.
- Date.
- Duration.
- Quantity.
- Record status.
- Visibility.
- Created date.
- Updated date.

## 10.4 Skills

Fields:

- ID.
- Skill name.
- Skill category.
- Description.
- Occupation.
- Catalogue status.

## 10.5 Work Record Skills

Fields:

- ID.
- Work record ID.
- Skill ID.
- Connection source.
- User confirmation status.
- Created date.

## 10.6 Evidence Items

Fields:

- ID.
- Worker ID.
- Work record ID.
- File reference.
- File type.
- File name.
- Description.
- Evidence category.
- Visibility.
- Source.
- Created date.

## 10.7 Verification Records

Fields:

- ID.
- Work record ID.
- Verification type.
- Source.
- Confirmation details.
- Verification status.
- Created date.
- Updated date.

## 10.8 Profile Shares

Fields:

- ID.
- Worker ID.
- Share token or public identifier.
- Sharing status.
- Shared record selection.
- Shared skill selection.
- Evidence visibility.
- Contact visibility.
- Created date.
- Updated date.
- Expiry, if supported.

## 10.9 Data Rules

- Every private record must be associated with an authorised user.
- Workers must not access other workers' private records.
- Public profiles must expose only selected information.
- AI-generated data must be reviewable.
- Evidence must have appropriate access control.
- Deletion must be handled appropriately.
- Database relationships must be validated.
- Database security policies must be implemented.
- No secret keys must be exposed in frontend code.

---

# 11. TECHNICAL ARCHITECTURE

## 11.1 Frontend

- Next.js.
- TypeScript.
- React.
- Tailwind CSS.
- Responsive components.
- Accessible interaction design.

## 11.2 Backend

- Next.js server-side routes or server functions.
- Secure AI API integration.
- Database access.
- Input validation.
- Authentication checks.
- Secure file handling.

## 11.3 Database

- Supabase PostgreSQL.

## 11.4 Authentication

- Supabase Auth.

## 11.5 Storage

- Supabase Storage.
- Private evidence storage.
- Controlled public profile access.

## 11.6 AI

AI API integration for:

- Work extraction.
- Skill mapping.
- Clarification.
- Correction handling.
- Profile generation.

## 11.7 Voice

- Browser speech recognition where supported.
- Browser speech synthesis where supported.
- Text fallback.
- Clear voice permission handling.

## 11.8 Graph

- React Flow or an appropriate interactive graph library.

## 11.9 QR

- QR generation library.

## 11.10 Deployment

- Vercel.

---

# 12. UI AND UX REQUIREMENTS

## 12.1 Design Direction

The platform must feel modern, accessible, professional, premium and easy to use.

It must not resemble:

- A generic job portal.
- A plain government form.
- A simple AI chatbot.
- A generic dashboard template.

### Design Style

- Clean layout.
- Premium dashboard.
- Glass effects used carefully.
- Soft rounded corners.
- Clear hierarchy.
- Modern typography.
- Large buttons.
- Simple language.
- Accessible contrast.
- Subtle motion.
- Visual skill connections.
- Mobile-first design.

### Suggested Colour Palette

- Neutral light background.
- Deep charcoal or dark green.
- Emerald accents.
- Teal accents.
- Soft muted surfaces.
- High-contrast text.

The design should avoid excessive gradients, excessive glow, excessive animations and clutter.

## 12.2 Navigation

The authenticated dashboard should contain:

- Home.
- Add Work.
- My Work.
- My Skills.
- SkillTrace.
- Evidence.
- My Profile.
- Share Profile.
- Settings.

On mobile, the navigation must be simplified and adapted to screen size.

## 12.3 Responsive Design

The application must support:

- Mobile phones.
- Tablets.
- Laptops.
- Desktop monitors.

### Mobile Requirements

- Large touch targets.
- No horizontal overflow.
- Responsive graph.
- Mobile-friendly voice interface.
- Simplified navigation.
- Responsive cards.
- Easy record editing.
- Readable typography.
- Proper spacing.

## 12.4 Accessibility

- Clear labels.
- Keyboard navigation where possible.
- Accessible controls.
- Contrast-aware text.
- Error descriptions.
- Voice and text alternatives.
- Avoid relying only on colour.
- Screen-reader-friendly labels.
- Large touch targets.
- Simple language.

---

# 13. SECURITY AND PRIVACY

KaushalTrace must prioritise worker privacy.

## 13.1 Data Privacy

- Collect only necessary information.
- Do not require unnecessary personal information.
- Allow workers to control sharing.
- Keep private evidence protected.
- Keep transcripts private by default.
- Do not expose private records.
- Do not expose API keys.
- Do not expose database credentials.
- Do not store unnecessary sensitive data.

## 13.2 File Security

- Validate uploaded file types.
- Validate file sizes.
- Restrict access to private files.
- Use controlled storage access.
- Prevent unauthorised file access.
- Handle file removal.
- Avoid exposing internal storage paths.

## 13.3 Database Security

- Use Supabase Row Level Security.
- Secure user-owned records.
- Restrict private record access.
- Restrict evidence access.
- Validate server-side access.
- Protect public profile data.
- Protect authentication sessions.

## 13.4 Profile Sharing

- Sharing must be opt-in.
- Workers must be able to disable sharing.
- Workers must choose shared records.
- Workers must choose shared evidence.
- Workers must choose contact visibility.
- Public profile must not expose private dashboard data.

## 13.5 AI Privacy

- Do not send unnecessary private information to AI.
- Do not send authentication secrets.
- Use secure server-side AI requests.
- Protect transcripts.
- Handle AI responses securely.
- Allow users to review AI-generated content.

---

# 14. EDGE CASES AND ERROR HANDLING

The application must handle the following cases:

## Voice

- Microphone permission denied.
- Microphone unavailable.
- Speech recognition unsupported.
- No speech detected.
- Speech recognition interrupted.
- Speech recognition failed.
- User cancels recording.
- Network connection lost.
- Voice recognition produces incorrect text.

## AI

- AI API unavailable.
- AI timeout.
- Invalid AI response.
- Empty AI response.
- Missing fields.
- Unsupported occupation.
- Ambiguous work description.
- AI suggests an unrelated skill.
- AI misunderstands a correction.
- AI generates unsupported details.

## Records

- Empty record.
- Duplicate record.
- Incomplete record.
- Record editing.
- Record deletion.
- Record archiving.
- Failed database save.
- Failed update.
- Failed retrieval.

## Evidence

- Invalid file type.
- File too large.
- Upload failure.
- Preview failure.
- Storage unavailable.
- User removes evidence.
- Evidence is private.
- Evidence is incorrectly linked.

## Profile

- Profile incomplete.
- No work records.
- No skills.
- No evidence.
- Profile sharing disabled.
- QR generation failure.
- Public profile unavailable.
- Invalid public link.

## Network

- Offline state.
- Slow connection.
- API failure.
- Session expiration.
- Retry option.
- Loading state.
- Connection recovery.

All errors must be explained in simple language.

---

# 15. PERFORMANCE REQUIREMENTS

- Pages should load efficiently.
- Dashboard should avoid unnecessary data loading.
- Graph should remain usable with multiple records.
- Images should be optimised.
- UI should respond quickly to interactions.
- AI requests should show loading feedback.
- Uploads should show progress where possible.
- Mobile performance should be prioritised.
- Avoid unnecessary animations.
- Avoid large dependency packages when alternatives are suitable.

---

# 16. MVP DEVELOPMENT PHASES

## PHASE 1 — PROJECT FOUNDATION

- Create Next.js project.
- Configure TypeScript.
- Configure Tailwind CSS.
- Create folder structure.
- Set up design system.
- Set up responsive layout.
- Set up Supabase.
- Set up environment variables.
- Create core reusable components.

## PHASE 2 — FRONTEND AND DASHBOARD

- Landing page.
- Login and registration screens.
- Dashboard.
- Navigation.
- Empty states.
- Worker profile layout.
- Responsive UI.

## PHASE 3 — VOICE EXPERIENCE

- Language selection.
- Microphone interaction.
- Speech recognition.
- Transcript display.
- Text fallback.
- Voice response.
- Recording states.
- Error handling.

## PHASE 4 — AI WORK EXTRACTION

- AI API integration.
- Work extraction.
- Structured JSON.
- Validation.
- Carpenter skill mapping.
- Clarification questions.
- Correction handling.

## PHASE 5 — WORK RECORDS

- Record review.
- Record editing.
- Record confirmation.
- Database saving.
- Work history.
- Record deletion.
- Search and filters.

## PHASE 6 — SKILLS AND SKILLTRACE

- Skill catalogue.
- Skill connections.
- Graph interface.
- Graph interactions.
- Skill details.
- Record connections.
- Evidence connections.
- Source status.

## PHASE 7 — EVIDENCE AND PROFILE

- Evidence upload.
- Evidence preview.
- Evidence status.
- Profile generation.
- Profile editing.
- Profile preview.
- Public profile.
- QR code.
- Sharing controls.

## PHASE 8 — TESTING AND DEPLOYMENT

- Functional testing.
- AI testing.
- Voice testing.
- Responsive testing.
- Security testing.
- Error testing.
- Deployment.
- Demo preparation.
- Presentation preparation.

---

# 17. 48-HOUR PROTOTYPE PRIORITY

The development must prioritise working features rather than incomplete feature quantity.

## Priority 1 — Must Work

- Responsive website.
- Carpenter onboarding.
- Voice input or text fallback.
- AI work extraction.
- Skill mapping.
- Work record review.
- Work record correction.
- Work record saving.
- Dashboard.
- Work history.
- Skill connections.

## Priority 2 — Strong Differentiation

- SkillTrace interactive graph.
- Evidence upload.
- Source status.
- Worker profile.
- QR sharing.
- Public profile.

## Priority 3 — If Time Allows

- Advanced graph animations.
- Advanced filtering.
- Additional language testing.
- Profile export.
- More detailed analytics.
- Enhanced offline support.
- PWA installation.

---

# 18. DEMONSTRATION SCENARIO

The prototype demonstration will focus on a carpenter.

### Step 1: Open the Platform

The visitor opens KaushalTrace and sees the introduction.

### Step 2: Start Onboarding

The worker selects a language and starts describing their work.

### Step 3: Voice Input

The worker says:

"I work as a carpenter. I repair wooden chairs, assemble tables and make wooden shelves."

### Step 4: AI Extraction

AI extracts:

- Occupation: Carpenter.
- Activities: Chair repair, table assembly, shelf creation.
- Suggested skill categories: Furniture repair, furniture assembly, woodworking.

### Step 5: Clarification

AI asks a relevant question about the work if required.

### Step 6: Add Work Record

The worker describes a specific completed task.

### Step 7: Review

The worker reviews the extracted information.

### Step 8: Correction

The worker corrects an incorrect detail.

### Step 9: Confirmation

The worker confirms the record.

### Step 10: SkillTrace

The graph displays the saved work record connected to relevant skills.

### Step 11: Evidence

The worker adds an optional example image.

### Step 12: Profile

The profile is generated from confirmed information.

### Step 13: QR Sharing

The worker previews and shares the selected profile using a QR code.

The demonstration must use clearly labelled sample data unless genuine data is provided with permission.

---

# 19. SUCCESS CRITERIA

The prototype will be considered successful if:

- A worker can start onboarding.
- A worker can select a supported language.
- A worker can describe work through voice where supported.
- A worker can use text if voice is unavailable.
- AI can extract structured work details.
- AI can suggest carpenter skill categories.
- A worker can review extracted information.
- A worker can correct information.
- A worker can save work records.
- Saved records appear in the dashboard.
- Skills connect to work records.
- The SkillTrace graph displays connections.
- Evidence can be attached where implemented.
- Source status is clearly displayed.
- A worker profile can be generated.
- A worker can control sharing.
- A QR code can open a public profile.
- Private information remains protected.
- The website works on mobile and desktop.
- The demo can be completed without major errors.

---

# 20. FUTURE DEVELOPMENT

After the initial carpenter prototype, KaushalTrace may expand into:

- Multiple occupations.
- Additional regional languages.
- Improved speech recognition.
- Work portfolio export.
- Employer-side profile viewing.
- Consent-based external confirmation.
- Skill assessment partnerships.
- Formal credential integration.
- Job opportunity discovery.
- Worker-to-work matching.
- Improved evidence management.
- PWA support.
- Offline record creation.
- Worker support and assistance.
- Additional skill catalogues.
- More accessible voice interfaces.

These future features must be developed only after the first version has been properly tested.

---

# 21. FINAL PRODUCT DEFINITION

KaushalTrace is a voice-first, AI-powered skill documentation and evidence platform that helps carpenters transform practical work experience into structured, reviewable and shareable skill profiles.

Through voice interaction, AI-based work extraction, user corrections, skill mapping, evidence management and the SkillTrace graph, the platform creates a connected record of practical work and the skills associated with it.

Workers remain in control of their information, decide which records to share and can communicate their experience through a digital work profile.

KaushalTrace does not replace formal certification or professional assessment. It provides a practical way to document and communicate real work experience.

**KaushalTrace — Your work speaks. Your skills become visible.**
