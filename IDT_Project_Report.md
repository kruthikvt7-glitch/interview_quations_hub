# Interview Questions Hub — IDT Project Report

> **Formatting Tip (≤ 20 Pages):** Export this document to Microsoft Word or PDF using **Times New Roman / Calibri 12 pt**, **1.5 line spacing**, **1-inch margins**, and page breaks between major sections/chapters to fit cleanly within **16–19 pages**. Replace bracketed `[placeholders]` with your official institute and team details.

---

## Title Page

**[INSTITUTE NAME]**  
*(Affiliated to [University Name], Approved by AICTE)*  
**[City, State – PIN Code]**

### Department of [Department / Basic Sciences & Engineering]

## Innovation & Design Thinking (IDT) Project Report

# **INTERVIEW QUESTIONS HUB**
*A Cloud-Synced Placement Preparation Platform for Engineering Students*

**Submitted in partial fulfillment of the requirements for the award of**  
**Bachelor of Engineering (B.E.) / Bachelor of Technology (B.Tech.) — [Semester / Year]**

**Academic Year:** `2026–2027`

| Role | Name | USN / Roll Number |
| :--- | :--- | :--- |
| Team Member 1 | `[Student Name 1]` | `[USN 1]` |
| Team Member 2 | `[Student Name 2]` | `[USN 2]` |
| Team Member 3 | `[Student Name 3]` | `[USN 3]` |
| Team Member 4 | `[Student Name 4]` | `[USN 4]` |

**Under the Guidance of:**  
`[Guide Name]`, `[Designation]`  
Department of `[Department Name]`

---

## Certificate

**[INSTITUTE NAME]**  
**Department of `[Department Name]`**

### CERTIFICATE

This is to certify that the Innovation and Design Thinking (IDT) project work entitled **“Interview Questions Hub”** is a bonafide work carried out by **`[Student Name 1 (USN 1)]`**, **`[Student Name 2 (USN 2)]`**, **`[Student Name 3 (USN 3)]`**, and **`[Student Name 4 (USN 4)]`**, students of **`[Semester / Branch]`**, in partial fulfillment for the completion of the IDT Project course at **`[Institute Name]`** during the academic year **`2026–2027`**.

It is certified that all corrections and suggestions indicated during internal assessment have been incorporated into the report. The project report has been approved as it satisfies the academic requirements prescribed for the IDT project.

<br>

| ___________________________ | ___________________________ | ___________________________ |
| :---: | :---: | :---: |
| **`[Guide Name]`** | **`[HOD Name]`** | **`[Principal Name]`** |
| Project Guide | Head of the Department | Principal |
| Dept. of `[Department]` | Dept. of `[Department]` | `[Institute Name]` |

**External Viva / Evaluation**

| Name of the Examiner | Signature with Date |
| :--- | :--- |
| 1. `[Examiner 1 Name]` | ___________________________ |
| 2. `[Examiner 2 Name]` | ___________________________ |

---

## Mission and Vision of Institute

*(Replace the placeholders below with the exact official Vision and Mission statements published on your college website or handbook.)*

### Vision of the Institute
> `[Insert the official Vision statement of your institute here.]`

### Mission of the Institute
> - **M1:** `[Insert official Mission statement 1 of your institute.]`
> - **M2:** `[Insert official Mission statement 2 of your institute.]`
> - **M3:** `[Insert official Mission statement 3 of your institute.]`
> - **M4:** `[Insert official Mission statement 4 of your institute (if applicable).]`

### Vision & Mission of the Department *(Optional)*
> - **Department Vision:** `[Insert Department Vision statement.]`
> - **Department Mission:** `[Insert Department Mission statements.]`

---

## Acknowledgement

We express our sincere gratitude to **`[Principal Name]`**, Principal of **`[Institute Name]`**, for providing a supportive academic environment and the resources required to complete this Innovation and Design Thinking (IDT) project.

We extend our heartfelt thanks to **`[HOD Name]`**, Head of the Department of **`[Department Name]`**, for continuous encouragement and valuable guidance throughout the semester.

We are deeply indebted to our project guide, **`[Guide Name]`**, **`[Designation]`**, for constructive feedback, technical mentoring, and timely reviews from problem identification through implementation and testing.

We also thank all faculty members, lab instructors, and classmates who tested **Interview Questions Hub** across mobile and laptop screens and contributed feedback that improved the usability, quiz design, and navigation flow. Finally, we thank our parents and friends for their constant support.

**Project Team:**
- `[Student Name 1]` (`[USN 1]`)
- `[Student Name 2]` (`[USN 2]`)
- `[Student Name 3]` (`[USN 3]`)
- `[Student Name 4]` (`[USN 4]`)

---

## Abstract

Campus placement preparation requires engineering students to revise core technical subjects, practice company-specific interview rounds, solve timed or topic-wise multiple-choice questions (MCQs), and organize study notes in PDF format. In practice, students rely on scattered messaging groups, static PDFs, ad-heavy websites, and separate quiz apps, resulting in poor revision tracking and lost study materials across devices.

**Interview Questions Hub** is a lightweight, responsive, single-page web application designed to bring essential placement preparation tools together in one clean, distraction-free interface. Built with semantic **HTML5**, modern **CSS3**, modular vanilla **JavaScript (ES6+)**, and **Supabase Cloud** (Authentication, PostgreSQL database with Row Level Security, and Object Storage), the platform requires no complex build toolchain while offering full multi-device cloud synchronization.

The application is organized into **eight dedicated, zero-scroll views** accessible from a sticky navigation bar and home shortcut cards: **Home** (with global search), **Dashboard** (6 live KPI cards and per-subject progress bars), **Technical Questions** (40 curated Q&As across C Programming, Python, Java, and DBMS with keyword search, topic filtering, and show/hide answer toggles), **Company Questions** (10 Technical and HR Q&As for TCS, Infosys, Wipro, Accenture, and Cognizant), **Engineering Quiz** (30 MCQs across 8 core engineering categories with A–D selection, instant explanations, Previous/Next state persistence, and detailed review summaries), **PDF Notes** (drag-and-drop cloud upload up to 10 MB per file with preview and download), **Share Q&A** (community board with search, sorting, and helpful-vote ranking), and **About**.

Automated end-to-end verification and manual responsive testing confirmed zero console errors, zero failed network requests, zero Supabase security advisor warnings, and clean rendering across desktop (`1280×800`) and narrow mobile (`300px–360px`) viewports.

**Keywords:** *Interview Preparation, Campus Placements, Responsive Web Application, Engineering Quiz, Supabase Cloud, PostgreSQL RLS, Cloud File Storage, Single-Page Navigation.*

---

## Table of Contents

| Section | Title | Suggested Page |
| :--- | :--- | :---: |
| — | Title Page | 1 |
| — | Certificate | 2 |
| — | Mission and Vision of Institute | 3 |
| — | Acknowledgement | 4 |
| — | Abstract | 5 |
| Chapter 1 | Introduction and Objectives | 6–7 |
| Chapter 2 | Literature Survey | 8–9 |
| Chapter 3 | Material and Methodology (3.1 Hardware, 3.2 Software) | 10–14 |
| Chapter 4 | Results and Discussion | 15–17 |
| — | Conclusion & Future Scope | 18 |
| — | References | 19 |
| Appendix | IDT Presentation (PPT) & Demo Structure | 20 |

---

## Chapter No. 1: Introduction and Objectives

### 1.1 Introduction
Transitioning from classroom coursework to campus placement interviews is a major milestone for engineering students. Recruiters typically evaluate candidates across three areas:
1. **Core Technical Fundamentals** — programming languages (`C`, `Python`, `Java`) and database concepts (`DBMS` and `SQL`).
2. **Company-Specific & HR Readiness** — role-relevant technical comparisons, software engineering fundamentals, and structured behavioral responses (such as the STAR method).
3. **Engineering Aptitude & Analytical Skills** — quick problem-solving across programming logic, computer networks, digital electronics, engineering mathematics, and logical reasoning.

At the same time, students frequently share cheatsheets, resumes, and interview questions asked in previous placement drives. Using the **Innovation and Design Thinking (IDT)** process — *Empathize, Define, Ideate, Prototype, and Test* — our team designed **Interview Questions Hub** as a unified, clean, and fast web platform tailored for engineering students working on both smartphones and Windows laptops.

### 1.2 Problem Statement
Engineering students preparing for campus placements currently face several practical challenges:
- **Fragmented resources:** Interview Q&As, company questions, quizzes, and PDF notes are scattered across WhatsApp groups, Google Drives, and multiple websites.
- **Overwhelming, cluttered interfaces:** Many prep portals use heavy advertisements, pop-ups, and long scrolling pages that distract learners and perform poorly on mobile screens.
- **Lack of progress visibility:** Static question sheets do not tell students how many questions they have revised per subject or what their best quiz score is.
- **No peer-driven knowledge base:** Students who attend mock or real interviews have no simple, organized place to post newly asked questions or upvote the most helpful contributions.
- **Poor cross-device continuity:** Browser-only bookmark lists and local files do not sync between a student's phone and laptop.

### 1.3 Objectives of the Project
The primary objectives of **Interview Questions Hub** are:
1. **Unified Section-Based UI:** Build a clean, distraction-free, responsive web app separated into dedicated single-view sections to eliminate long scrolling.
2. **Structured Technical Question Bank:** Provide **40 beginner-friendly technical Q&As** (10 each for C Programming, Python, Java, and DBMS) with keyword search, subject filters, and independent **Show / Hide Answer** controls.
3. **Company-Wise Preparation:** Offer curated **Technical and HR** questions from 5 major recruiters (`TCS`, `Infosys`, `Wipro`, `Accenture`, and `Cognizant`) with company and round filters.
4. **Interactive Engineering Quiz:** Deliver **30 MCQs across 8 engineering categories** with A–D options, instant correctness feedback, concise explanations, **Previous / Next** navigation with saved selections, live progress tracking, and a complete final review screen.
5. **Cloud-Synced Student Accounts & Dashboard:** Integrate **Supabase Auth** and **PostgreSQL** with Row Level Security (RLS) so each student's profile, revision progress, and best quiz percentage sync across phones and laptops.
6. **Shared PDF Notes & Community Q&A:** Enable authenticated students to upload PDF notes (up to 10 MB) to **Supabase Storage** for preview/download and share interview questions with search, sorting, and helpful voting.
7. **Offline Resilience:** Provide clean fallback persistence via browser `localStorage` and `IndexedDB` if external cloud services are temporarily unavailable.

### 1.4 Scope of the Project
- **Target Users:** Engineering students preparing for technical interviews, campus placements, and internal viva examinations, as well as classmates collaborating through shared notes.
- **Included Scope:** Client-side responsive frontend (`HTML5`, `CSS3`, `JS`), cloud authentication (`Supabase Auth`), relational data storage (`PostgreSQL` + RLS), PDF object storage (`Supabase Storage`), local fallback storage, and LAN/local development server routing (`/`, `/quiz`, etc.).
- **Out of Scope (Current Version):** Online code compiler execution, live proctored video interviews, admin moderation dashboard, and paid subscription billing.

---

## Chapter No. 2: Literature Survey

Before prototyping, the team reviewed widely used interview preparation platforms, online quiz tools, and modern web architecture standards to identify strengths and usability gaps.

### 2.1 Review of Existing Platforms and Technologies

| Platform / Resource | Key Strengths | Observed Limitations for Students |
| :--- | :--- | :--- |
| **GeeksforGeeks** | Extensive computer science articles, coding problems, and interview archives. | Very dense text, heavy scrolling, ads, and steep information overload for quick revision before interviews. |
| **IndiaBIX** | Large bank of aptitude, reasoning, and basic technical MCQs with explanations. | Dated UI layout, limited mobile ergonomics, and no personal cloud dashboard or peer PDF sharing. |
| **Sanfoundry / Tutorial Websites** | Categorized topic-wise MCQs and textbook-style Q&As across engineering subjects. | Cluttered pages, no unified company-wise HR sets, and no built-in student Q&A upload board. |
| **WhatsApp / Google Drive Groups** | Fast peer sharing of PDF cheatsheets and interview experiences. | Unsearchable chat history, duplicate files, broken links, and zero structured categorization or voting. |
| **Supabase BaaS Architecture** | Combines PostgreSQL, Auth, Storage, and Row Level Security behind a lightweight browser SDK (`supabase-js`). | Eliminates the need to maintain a custom backend server while preserving enterprise-grade SQL security. |

### 2.2 Comparative Analysis

| Feature | Static PDFs / Chats | General Prep Sites | **Interview Questions Hub (Proposed)** |
| :--- | :---: | :---: | :---: |
| Clean, zero-scroll section navigation | No | No (long scrolling) | **Yes (8 dedicated views)** |
| Integrated Technical + Company Q&As | Unstructured | Separate pages | **Yes (40 Tech + 10 Company)** |
| Global keyword search | Limited | Ad-supported | **Yes (instant client-side)** |
| Show / Hide Answer self-testing | No | Partial | **Yes (per card + global toggle)** |
| Multi-subject Engineering Quiz + Review | No | Separate tool | **Yes (30 MCQs, 8 topics, A–D)** |
| Personal Revision Progress Dashboard | No | Usually paid/complex | **Yes (6 KPIs + 5 progress bars)** |
| Peer PDF Upload & Cloud Download | Messy Drive links | No | **Yes (Supabase Storage, 10 MB PDF)** |
| Community Q&A with Helpful Votes | No | Limited | **Yes (search + sort + upvote)** |
| Lightweight Zero-Build Stack | N/A | Heavy frameworks | **Yes (HTML5 + CSS3 + ES6 JS)** |

### 2.3 Key Gaps Identified
1. Students needed **one concise, ad-free workspace** that works equally well on a `360px` smartphone and a `1280px` Windows laptop.
2. Self-testing improves dramatically when **questions and answers are visually separated** behind interactive toggles and progress bars.
3. Combining **core engineering MCQs, company HR/technical sets, PDF sharing, and peer voting** with **cloud login sync** bridges the gap between static college notes and complex enterprise prep portals.

---

## Chapter No. 3: Material and Methodology

### 3.1 Hardware Requirement Specification
The application is intentionally lightweight and runs smoothly on standard student laptops and smartphones.

| Component | Minimum Requirement (Client / User) | Recommended (Development & Testing) |
| :--- | :--- | :--- |
| **Processor** | Dual-core 1.6 GHz CPU (or modern mobile SoC) | Intel Core i3 / i5 (8th Gen+) or AMD Ryzen 3 / 5 |
| **RAM** | 2 GB (Smartphone) / 4 GB (Laptop) | 8 GB RAM or higher |
| **Storage** | 100 MB free space (browser cache / local PDFs) | 1 GB free SSD space (project files + local backups) |
| **Display** | 320 px+ mobile viewport | 1280 × 720 px or 1920 × 1080 px (Windows laptop) |
| **Network** | Optional for static browsing | Broadband / Wi-Fi / 4G/5G for Supabase Cloud sync |
| **Peripherals** | Touchscreen or Keyboard/Mouse | Standard keyboard, mouse, and Wi-Fi adapter |

### 3.2 Software Requirement Specification

#### A. Client-Side & Development Stack
| Layer | Technology / Tool | Version / Details |
| :--- | :--- | :--- |
| **Markup** | HTML5 (Semantic tags, ARIA attributes, inline SVG icons) | `index.html` (608 lines, 38.2 KB) |
| **Styling** | CSS3 (Custom properties, Flexbox, Grid, media queries) | `style.css` (1,452 lines, 31.7 KB) |
| **Application Logic** | Vanilla JavaScript (ES6+, async/await, Fetch/DOM APIs) | `script.js` (2,145 lines, 92.3 KB) |
| **Cloud Client SDK** | `@supabase/supabase-js` (CDN UMD build) | Pinned version `2.82.0` |
| **Offline Fallback** | Web `localStorage` & `IndexedDB` APIs | Browser native storage |
| **Local Dev Server** | PowerShell TCP HTTP Server (`dev-server.ps1`) | Windows PowerShell 5.1, Port `8080` |
| **Supported Browsers** | Google Chrome, Microsoft Edge, Mozilla Firefox, Safari | Latest evergreen versions |
| **Operating System** | Windows 10/11 (development); Android, iOS, macOS, Linux (clients) | Cross-platform |

#### B. Cloud Backend Stack (Supabase Cloud — `ap-south-1`, Mumbai)
- **Authentication:** `Supabase Auth` (Email + Password sign-up, sign-in, session persistence, sign-out).
- **Database:** `PostgreSQL` with **Row Level Security (RLS)** enabled on all 5 public tables.
- **Object Storage:** `Supabase Storage` bucket named **`pdf-notes`** (public read/download, MIME restricted to `application/pdf`, max file size **10 MB** / `10,485,760` bytes, user-scoped upload/delete folders).

#### C. Functional Requirements
- **FR1 (Navigation):** Switch cleanly between 8 views (`Home`, `Dashboard`, `Questions`, `Companies`, `Quiz`, `PDF Notes`, `Share Q&A`, `About`) with active highlight and browser Back/Forward history.
- **FR2 (Authentication):** Register with Name, Email, Branch, Semester, and Password (min 6 chars); log in/out securely; auto-fill uploader name fields when authenticated.
- **FR3 (Search & Filtering):** Provide global hero search across all Q&As plus section-specific search, subject tabs, company tabs, and Technical/HR round filter.
- **FR4 (Self-Testing & Progress):** Hide answers by default with per-card and global toggle; mark any Technical/Company card as **Revised** to update dashboard bars.
- **FR5 (Engineering Quiz):** Present 1 question at a time with A–D options, instant validation, explanation, Previous/Next persistence, category filtering, Restart Quiz, and full review summary.
- **FR6 (PDF & Q&A Sharing):** Upload/preview/download/delete PDFs (owner-only delete) and share/search/sort/upvote community questions (owner-only delete).

#### D. Non-Functional Requirements
- **Usability:** Concise, minimal text, clear visual hierarchy, high-contrast buttons, and keyboard `Escape` support for modals.
- **Security:** HTML escaping (`escapeHTML()`) prevents Cross-Site Scripting (XSS) on user-submitted questions and names; RLS enforces data ownership at the database layer; only the publishable key is exposed on the client.
- **Performance:** Zero build step and total core payload of ~`162 KB` across HTML, CSS, and JS ensures rapid page loads even on mobile data.
- **Responsive Compatibility:** Verified fluid layout across `300px`, `320px`, `360px`, and `1280px` viewports.

---

### 3.3 System Architecture

```mermaid
flowchart TB
    subgraph Client["Client Browser (Mobile / Windows Laptop)"]
        UI["HTML5 + CSS3 UI<br/>(8 Single-View Sections)"]
        JS["script.js<br/>(Router, Search, Quiz, Sync Logic)"]
        FB["Offline Fallback<br/>(localStorage + IndexedDB)"]
        UI <--> JS
        JS <--> FB
    end

    subgraph Dev["Local Development / LAN"]
        PS["PowerShell HTTP Server<br/>(Port 8080, /quiz Routing)"]
    end

    subgraph Cloud["Supabase Cloud (ap-south-1, Mumbai)"]
        AUTH["Supabase Auth<br/>(Email & Password Sessions)"]
        DB["PostgreSQL Database<br/>(5 Tables + RLS Policies)"]
        ST["Supabase Storage<br/>(pdf-notes Bucket, 10 MB PDF)"]
    end

    PS -.->|"Serves static files"| UI
    JS <-->|"HTTPS / JWT"| AUTH
    JS <-->|"REST API + RLS"| DB
    JS <-->|"Upload / Public URL"| ST
```

### 3.4 Database Schema & Row Level Security (ER Diagram)

```mermaid
erDiagram
    AUTH_USERS ||--o| PROFILES : "has"
    AUTH_USERS ||--o| STUDENT_PROGRESS : "tracks"
    AUTH_USERS ||--o{ SHARED_QUESTIONS : "posts"
    AUTH_USERS ||--o{ SHARED_QUESTION_VOTES : "casts"
    AUTH_USERS ||--o{ PDF_NOTES : "uploads"
    SHARED_QUESTIONS ||--o{ SHARED_QUESTION_VOTES : "receives"

    PROFILES {
        uuid id PK
        text full_name
        text branch
        text semester
        timestamptz created_at
    }
    STUDENT_PROGRESS {
        uuid user_id PK
        text[] revised_ids
        integer best_quiz_score
        integer best_quiz_total
        integer quiz_attempts
        timestamptz updated_at
    }
    SHARED_QUESTIONS {
        uuid id PK
        uuid user_id FK
        text student_name
        text category
        text question
        text answer
        timestamptz created_at
    }
    SHARED_QUESTION_VOTES {
        uuid question_id PK
        uuid user_id PK
        timestamptz created_at
    }
    PDF_NOTES {
        uuid id PK
        uuid user_id FK
        text title
        text subject
        text uploader_name
        text file_name
        text storage_path
        bigint file_size
        timestamptz created_at
    }
```

#### Access Control Summary (RLS Policies)
| Table / Bucket | Anonymous (`anon`) | Authenticated (`authenticated`) |
| :--- | :--- | :--- |
| `public.profiles` | Denied | `SELECT`, `INSERT`, `UPDATE` own row only (`auth.uid() = id`) |
| `public.student_progress` | Denied | `SELECT`, `INSERT`, `UPDATE`, `DELETE` own row only |
| `public.shared_questions` | `SELECT` all | `SELECT` all, `INSERT` own, `DELETE` own |
| `public.shared_question_votes` | `SELECT` all | `SELECT` all, `INSERT` own, `DELETE` own |
| `public.pdf_notes` | `SELECT` all | `SELECT` all, `INSERT` own, `DELETE` own |
| `storage.buckets (pdf-notes)` | Public file download | Upload & delete inside own `auth.uid()/` folder only |

### 3.5 Design Thinking Methodology (IDT Workflow)

```mermaid
flowchart LR
    E["1. Empathize<br/>Survey student<br/>placement pain points"] --> D["2. Define<br/>Fragmented notes,<br/>no tracking, cluttered UI"]
    D --> I["3. Ideate<br/>8 clean sections,<br/>quiz + cloud sync"]
    I --> P["4. Prototype<br/>HTML/CSS/JS +<br/>Supabase Cloud"]
    P --> T["5. Test & Iterate<br/>Browser, mobile, RLS,<br/>UX simplification"]
```

### 3.6 Content & Module Breakdown

| Module | Data / Features Implemented |
| :--- | :--- |
| **Home (`#home`)** | Minimal hero, quick action buttons, Global Search across all Q&As, 7 icon-based shortcut cards |
| **Dashboard (`#dashboard`)** | Personalized greeting, 6 KPI cards (`40` Tech, `10` Company, Revised `/50`, Best Quiz Score, PDFs, Shared Q&As), 5 progress bars, Quick Actions, Reset Progress |
| **Technical Q&As (`#questions`)** | **40 Q&As**: C Programming (`10`), Python (`10`), Java (`10`), DBMS (`10`); keyword search; individual & global Show/Hide Answer; Mark Revised |
| **Company Q&As (`#companies`)** | **10 Q&As**: TCS (`2`), Infosys (`2`), Wipro (`2`), Accenture (`2`), Cognizant (`2`); company tabs, Technical/HR filter, search, Mark Revised |
| **Engineering Quiz (`#quiz`)** | **30 MCQs across 8 categories**: C (`4`), Python (`4`), Java (`4`), DBMS (`4`), Computer Networks (`4`), Digital Electronics (`4`), Engineering Mathematics (`3`), Logical Reasoning (`3`); A–D buttons; instant explanations; Previous/Next with saved answers; Restart Quiz; Correct/Incorrect/Unanswered summary review |
| **PDF Notes (`#pdfs`)** | Drag-and-drop & file picker (`.pdf` only, max `10 MB`), metadata form, Supabase Storage upload, Preview, Download, owner Delete |
| **Share Q&A (`#upload`)** | Peer submission form, live search, sort (`Newest First` / `Most Helpful`), toggleable upvote count, owner Delete |
| **About (`#about`)** | Concise overview of Question Bank, Quiz & Progress, and Cloud Sync |

---

## Chapter No. 4: Results and Discussion

### 4.1 Implementation Results
The final application consists of three clean, modular source files without external build steps:

| File | Non-Blank Lines | File Size | Purpose |
| :--- | :---: | :---: | :--- |
| `index.html` | `608` | `38.2 KB` | Semantic structure, 8 section views, inline SVG icons, auth modal, CDN SDK link |
| `style.css` | `1,452` | `31.7 KB` | Design tokens, clean white header/footer, card grid, single-section fade transitions, mobile media queries |
| `script.js` | `2,145` | `92.3 KB` | Section router, 40 tech Q&As, 10 company Q&As, 30 MCQs, Supabase Auth/DB/Storage, offline fallbacks |
| **Total** | **`4,205`** | **`162.2 KB`** | Complete responsive placement prep web application |

*(Screenshot placeholder: Insert your screenshots from testing here — e.g., Home section, Student Dashboard, Technical Questions card view, Engineering Quiz with Explanation box, Quiz Summary Review, PDF Upload, and Mobile view.)*

### 4.2 Functional & Automated Testing Summary

| Test ID | Test Case | Expected Behavior | Observed Result | Status |
| :---: | :--- | :--- | :--- | :---: |
| **TC-01** | Route & Asset Loading (`/`, `/quiz`, `style.css`, `script.js`) | HTTP `200 OK`, zero console errors | All endpoints return `200 OK`; zero console/network errors | **PASS** |
| **TC-02** | Single-Section Navigation | Clicking nav/cards displays only selected section at top | Clean view switching with active nav highlight & history | **PASS** |
| **TC-03** | Technical Questions Count & Filters | `40` total; `10` per subject tab; search matches keywords | `C (10)`, `Python (10)`, `Java (10)`, `DBMS (10)`; `"ACID"`→1, `"printf"`→2 | **PASS** |
| **TC-04** | Show / Hide Answer Controls | Individual toggle & global Show/Hide All toggle | Both individual and all-40 toggle work instantaneously | **PASS** |
| **TC-05** | Company Search & Round Filter | Filter by recruiter and `Technical`/`HR` round | `TCS`→2, `TCS + HR`→1, `"SQL"`→2 | **PASS** |
| **TC-06** | Engineering Quiz (30 MCQs, A–D) | 8 categories, feedback, explanation, Previous/Next save | Correct (green) & Incorrect (red+green), explanation shown, state preserved on Previous | **PASS** |
| **TC-07** | Quiz Completion & Best Score Ranking | Summary shows Correct/Incorrect/Unanswered + review | `3/3 (100%)` review rendered; Dashboard best score ranks by percentage | **PASS** |
| **TC-08** | Supabase Cloud Initialization & RLS | Client connects cleanly; RLS enabled on all 5 tables | Dashboard shows `Synced via Supabase`; 0 security advisor lints | **PASS** |
| **TC-09** | Auth Guard on Cloud Uploads | Logged-out submit prompts login and opens modal | Displays login prompt and opens Student Portal modal | **PASS** |
| **TC-10** | Responsive Mobile Compatibility | No horizontal overflow on small phones | Zero horizontal overflow verified at `300px`, `320px`, `360px`, and `1280px` | **PASS** |
| **TC-11** | XSS Protection (`escapeHTML`) | User-uploaded text rendered safely without HTML execution | All dynamic cards escape `& < > " '` before DOM insertion | **PASS** |

### 4.3 Security & Performance Review
- **Supabase Security Advisor:** Returned **`0` warnings / `0` lints** after enabling RLS on `profiles`, `student_progress`, `shared_questions`, `shared_question_votes`, and `pdf_notes`, plus explicit `GRANT` statements and user-scoped storage folder policies.
- **Issues Caught & Fixed During Iterative Testing:**
  1. *Quick Action badge contrast:* Fixed CSS specificity (`.quick-action .qa-icon`) so white icon labels render cleanly against tinted backgrounds.
  2. *Narrow mobile search overflow:* Added `min-width: 0` and flex-column stacking rules at `≤ 640px` to eliminate horizontal scrolling down to `300px`.
  3. *Best Quiz Score ranking bug:* Replaced raw-score comparison with percentage comparison (using total count as tie-breaker) so a `3/3 (100%)` category run properly beats an earlier `1/5 (20%)` attempt.
  4. *Long vertical scrolling & clutter:* Refactored into 8 discrete single-section views, removed redundant academic tags/filler copy, and modernized the UI with a crisp light header, neutral slate canvas, and inline SVG icons.

### 4.4 Advantages and Limitations

**Advantages**
- Zero-scroll, clean professional interface suitable for focused interview revision.
- Real cloud synchronization across smartphones and laptops via Supabase.
- Lightweight (`~162 KB` total code) with no heavy framework dependencies or build complexity.
- Combines technical Q&As, company prep, 8-subject engineering MCQs, PDF notes, and peer Q&A voting in one place.
- Offline fallback ensures usability even without internet connectivity.
- Strong baseline security with RLS, MIME/size checks on PDFs, and XSS escaping.

**Limitations / Disadvantages**
- Requires an internet connection for live cross-device cloud sync, authentication, and PDF cloud storage.
- Free-tier Supabase storage/database quotas apply for large student deployments.
- Currently lacks an integrated code compiler for live coding practice and an admin panel for moderating community posts.
- Public hosting (e.g., Vercel / Netlify / GitHub Pages) is required for access outside the local Wi-Fi network.

---

## Conclusion and Future Scope

### Conclusion
**Interview Questions Hub** successfully transforms scattered placement preparation resources into a clean, fast, and cloud-synced web application tailored for engineering students. Through the IDT methodology, the project progressed from a basic prototype to a polished multi-section platform featuring **40 technical interview Q&As**, **10 company-wise Q&As**, a **30-question Engineering Students Quiz across 8 subjects**, a **personalized revision dashboard**, **Supabase-backed authentication**, **shared PDF study notes**, and a **community Q&A board with helpful voting**.

Testing across desktop and mobile viewports verified reliable functionality, zero console errors, zero horizontal overflow, and zero Supabase security warnings. The modular HTML/CSS/JS architecture makes the project easy to understand, maintain, and extend for future academic batches.

### Future Scope
1. **Public Cloud Hosting & Custom Domain:** Deploy to Vercel, Netlify, or GitHub Pages for 24/7 worldwide HTTPS access.
2. **In-Browser Code Playground:** Add interactive code execution for C, Python, and Java snippets.
3. **Timed Mock Tests & Leaderboard:** Introduce countdown timers, randomized question shuffling, and anonymous opt-in batch leaderboards.
4. **Admin Moderation & AI Explanations:** Add faculty/admin approval queues for community posts and optional AI-generated hints/follow-up questions.
5. **More Subjects & Company Sets:** Expand the bank to Data Structures & Algorithms, Operating Systems, and additional product/service recruiters.

---

## References

1. **MDN Web Docs (Mozilla)** — *HTML5, CSS3, JavaScript (ES6+), Fetch API, IndexedDB, and Web Storage Guides.* Available at: https://developer.mozilla.org/
2. **Supabase Official Documentation** — *Supabase Auth, PostgreSQL Row Level Security (RLS), Storage Buckets, and `@supabase/supabase-js` v2 Reference.* Available at: https://supabase.com/docs
3. **PostgreSQL Global Development Group** — *PostgreSQL Documentation: Row Security Policies & Indexes.* Available at: https://www.postgresql.org/docs/
4. **W3C (World Wide Web Consortium)** — *Web Content Accessibility Guidelines (WCAG) & ARIA Authoring Practices.* Available at: https://www.w3.org/WAI/
5. **GeeksforGeeks** — *Computer Science Interview Questions Reference (C, Python, Java, DBMS).* Available at: https://www.geeksforgeeks.org/
6. **IndiaBIX** — *Aptitude & Logical Reasoning Practice Format Reference.* Available at: https://www.indiabix.com/
7. **jsDelivr CDN** — *`@supabase/supabase-js@2.82.0` Browser Distribution.* Available at: https://www.jsdelivr.com/package/npm/@supabase/supabase-js

---

## Appendix: IDT Project Presentation (PPT) & Demo Structure

Use this slide-by-slide outline to build a crisp **10–12 slide PowerPoint / Canva deck** for your IDT evaluation:

| Slide # | Section (Required Format) | Key Talking Points / Visuals |
| :---: | :--- | :--- |
| **1** | **Title Slide** | *Interview Questions Hub*, Team Members + USNs, Guide Name, Dept., Institute Name |
| **2** | **Introduction** | Why campus placement prep matters (technical + company + aptitude); one-line summary of the hub + screenshot of **Home** |
| **3** | **Problem Statement** | Scattered notes, ad-heavy portals, long scrolling, no progress tracking, no cross-device sync |
| **4** | **Objective of the Project** | Unified 8-section UI, 40 Tech + 10 Company Q&As, 30-MCQ Engineering Quiz, Cloud Sync (Auth/DB/PDFs), mobile + laptop support |
| **5** | **Literature Survey** | Compact comparison table (GeeksforGeeks, IndiaBIX, WhatsApp/Drive vs. Interview Questions Hub) |
| **6** | **Project Methodology** | IDT 5-stage flow (*Empathize → Define → Ideate → Prototype → Test*) + Architecture & ER diagram |
| **7** | **Software & Hardware Requirements** | Dual-column summary: HTML5/CSS3/JS + Supabase + PowerShell server; 2–8 GB RAM, laptop/smartphone |
| **8** | **Live Demo Walkthrough** | *(Demo Order)*: 1. Home & Global Search → 2. Login & Dashboard → 3. Technical Q&As (Show/Hide + Mark Revised) → 4. Company Filter → 5. Engineering Quiz (A–D, Prev/Next, Explanation, Review) → 6. PDF Upload & Share Q&A → 7. Mobile view |
| **9** | **Advantages & Disadvantages** | Side-by-side bullets: Fast, clean, synced, secure RLS, lightweight vs. needs internet for cloud sync, free-tier quotas, no live compiler yet |
| **10** | **Conclusion & Future Scope** | Summary of deliverables + test results (`0` console errors, `0` security lints, `300px–1280px` responsive) + future roadmap |
| **11** | **Reference** | Concise list of MDN, Supabase, PostgreSQL, W3C, GeeksforGeeks, IndiaBIX |
| **12** | **Thank You / Q&A** | Project URL, team contact info, open floor for examiner questions |
