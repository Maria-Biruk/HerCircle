# HER CIRCLE — Page-by-Page UI/UX & Product Template Specification
**Project:** GBV Awareness, Rights Education, Guided Support Discovery & Recovery Bridge (Ethiopia)  
**Event:** Biruh-Enat Women's Tech Innovation Hackathon 2026  
**Document Purpose:** Complete screen-by-screen visual, functional, and safety specification aligned with the updated problem statement.

---

## 0. Global Shell, Visual Identity & Guardrails (Applied Across All Screens)

### Visual Design System
* **Primary Accent:** Warm Orange (`#E85D04`) — primary CTAs, active navigation indicators, key icons.
* **Secondary Surface:** Soft Peach (`#FDECE0`) — icon badges, highlight callouts, active filter pills.
* **App Background:** Warm Cream (`#FDF7F2`) — calm, low-glare reading canvas.
* **Card Surface:** Pure White (`#FFFFFF`) with subtle warm border (`#F3DFD1`) and generous rounded corners (`16px`–`24px`).
* **Primary Typography:** Deep Charcoal (`#1F1F1F`) for headings/body; Warm Slate (`#5C524B`) for secondary descriptions.
* **Status & Safety Colors:**
  * Verified / Sourced Badge: Muted Forest Green (`#1F7A5A` on `#E6F4EF`).
  * Pending / Draft / Demo Badge: Warm Amber (`#9A3412` / `#B45309` on `#FEF3C7`).
  * Quick Exit Action: High-Contrast Crimson (`#C81E1E`).

### Persistent Mobile App Chrome
* **Top Sticky Bar:**
  * Left: **HER CIRCLE** protective network emblem + brand title.
  * Right: Instant **EN / አማ** language toggle, Safety Info icon (`Shield`), and high-contrast **Exit** button.
* **Bottom 5-Tab Navigation Bar:**
  1. **Home** (`መነሻ`) — Overview & 4 Pillars
  2. **Rights** (`መብቶች`) — Plain-language education & audio
  3. **Guide** (`መምሪያ`) — 4-step guided discovery
  4. **Find** (`ፈልግ`) — Verified organization directory
  5. **More** (`ተጨማሪ`) — Build Your Future, Offline Library, Privacy, USSD Demo, Provider/Admin Concepts

### Core Product Boundaries & Do-No-Harm Rules
* **What HER CIRCLE Is:** An awareness-to-support and post-support discovery bridge connecting women and girls to existing services.
* **What HER CIRCLE Is NOT:** It does not provide medical care, legal representation, counseling, shelter, emergency dispatch, police reporting, training delivery, or program enrollment.
* **Zero Mandatory Accounts:** Ordinary users never create an account, log in, or submit personal stories, names, phone numbers, or GPS coordinates.
* **Confidential Shelter Protection:** Street addresses and exact coordinates of shelters (e.g., AWSAD, Talitha Hawassa) are never published.
* **Draft Content Labeling:** Medical, legal, and Amharic copy is labeled as draft until reviewed by qualified health, legal, and fluent-language reviewers.

---

## 1. Landing / Home Page (`home`)
* **Purpose:** Provide a calm, non-stigmatizing entry point introducing rights, support options, service discovery, and post-support recovery pathways without requiring disclosure.
* **Layout & Sections:**
  * **Hero Card:** Gentle headline (*"Your Rights Matter. Knowing Where to Turn Matters Too."*), concise value proposition, and primary CTA button (**Start 4-Step Guide**).
  * **Four Core Pillar Cards:**
    1. *Know Your Rights* — Plain-language GBV & legal rights cards with audio.
    2. *Understand Your Options* — What existing services offer & what to expect.
    3. *Find Where to Go* — Sourced organizations, contacts, and verification dates.
    4. *Build Your Future* — Curated vocational, financial literacy & digital skills pathways.
  * **How Survivors Reach Support Today:** Brief, accurate overview of entry points (health facilities, One-Stop Centers, police, Women's Affairs Offices, or direct approach where permitted), noting that pathways vary by center and region.
  * **Field Context Card:** Grounded insights from Hawassa visits (Hawassa Referral Hospital One-Stop Center & Talitha Hawassa) showing why awareness and post-shelter economic pathways matter.
  * **Privacy & Safety Footer Card:** Summarizes anonymous browsing and honest Quick Exit limits.
* **Available Interactions:** Switch language (`EN`/`አማ`), launch Guided Discovery, tap any of the 4 pillars, open Offline Library, or open Quick Exit disclosure sheet.

---

## 2. Know Your Rights — Topic Hub (`rights`)
* **Purpose:** Present accessible, plain-language educational cards covering GBV forms, warning signs, rights, and legal protections in English and Amharic.
* **Layout & Sections:**
  * **Horizontal Filter Chips:** `All Topics`, `Foundations`, `Urgent Health`, `Types of GBV`, `Legal Protections`.
  * **Educational Topic Cards:**
    * *What is Gender-Based Violence (GBV)?* (Home, work, school, public, online, and conflict/displacement settings).
    * *Sexual Violence & the 72-Hour HIV PEP Window*.
    * *Physical Violence*.
    * *Psychological & Emotional Abuse*.
    * *Economic Abuse & Warning Signs*.
    * *Women's & Girls' Rights Under Ethiopian Law* (FDRE Constitution Art. 35, Criminal Code protections, Labour Proclamation No. 1156/2019).
  * Each card displays a non-graphic spot illustration, category badge, audio duration, short summary, **Read & Listen** button, and **Save Offline** icon button.
* **Available Interactions:** Filter by category chip, open Topic Detail, toggle offline save state.

---

## 3. Educational Article / Topic Detail (`topic-detail`)
* **Purpose:** Deliver an easy-to-read, low-literacy-friendly learning page pairing short text, audio playback, transcript, offline saving, and an action bridge to support.
* **Layout & Sections:**
  * **Top Action Bar:** `Back` button + `Save Offline / Saved Offline` toggle.
  * **Article Header & Intro:** Plain-language title and short introductory paragraph.
  * **Manual Audio Player Card:** Play/Pause button (never autoplays), progress bar, audio duration, and full **Written Transcript** box (ensuring usability even if audio playback fails).
  * **Numbered Key Points:** 3–4 short, scannable takeaways.
  * **Education-to-Action Bridge Card:** Links directly to the relevant support category (e.g., *Sexual Violence* → *Medical Support*).
  * **Next Topic Navigation:** One-tap button to continue learning.
* **Available Interactions:** Play/pause audio, read transcript, save/remove card offline, jump to related support category, advance to next topic.

---

## 4. Understand Your Options — Support Categories Hub (`options`)
* **Purpose:** Demystify the existing Ethiopian support ecosystem so users understand what each service means before approaching an institution.
* **Layout & Sections:**
  * **Five Support Pathway Cards:**
    1. *Medical & Healthcare Support* (Hospitals & One-Stop Centers).
    2. *Psychological & Psychosocial Support* (Counseling & peer support).
    3. *Legal Assistance & Protection* (Legal aid & hotlines such as EWLA's toll-free `7711` where sourced).
    4. *Shelter & Safe Accommodation* (Confidential safe houses via referral, e.g., AWSAD, Talitha Hawassa).
    5. *Government & Community Entry Points* (Women's Affairs Offices, health facilities, protection desks).
  * **Clear Scope Notice:** Explains that services vary by center and location, and HER CIRCLE does not deliver these services itself.
* **Available Interactions:** Select any category card to view its detailed breakdown.

---

## 5. Support Category Detail (`support-detail`)
* **Purpose:** Provide practical, transparent expectations for a specific support type—including time-sensitive medical guidance.
* **Layout & Sections:**
  * **Category Header & Overview:** Plain-language explanation of what the service means.
  * **HIV PEP Timing Callout (on Medical Support):**
    > *"Seek medical care as soon as possible after a possible sexual exposure. HIV PEP may need to be started within 72 hours when indicated (ideally within 24 hours). Do not delay seeking medical attention just because 72 hours have passed—a healthcare professional can still assess other health needs."* *(Marked draft pending health professional review).*
  * **What a Provider May Help With:** Bulleted list of concrete services.
  * **What to Expect & Direct-Access Note:** Clarifies that medical care does not require filing a police report first, and notes which institutions provide it.
  * **Action Buttons:** `Find Providers in Directory` (pre-filtered) and `Start 4-Step Guide`.
* **Available Interactions:** Open pre-filtered Service Directory or launch Guided Support Discovery.

---

## 6. Guided Support Discovery (`guided`)
* **Purpose:** Offer a calm, 4-step navigation flow that helps a user or helper identify relevant support without collecting personal data or assessing clinical risk.
* **Layout & Sections:**
  * **Segmented 4-Step Progress Bar** + `Back` and `Reset` controls at every step.
  * **Step 1 — Select Information Need:** *Medical support*, *Psychological support*, *Legal assistance*, *Shelter & protection*, *Build Your Future / recovery*, or *I am not sure yet*.
  * **Step 2 — Plain-Language Overview:** Explains the selected option and reinforces user choice (no forced police reporting).
  * **Step 3 — What to Expect & Pathway Notes:** Explains how direct visits vs. referrals work and displays time-sensitive reminders when relevant.
  * **Step 4 — Matching Providers:** Displays sourced/verified directory cards matching the selected need.
* **Available Interactions:** Select option, move forward/backward across steps, open matching organization profiles, or view full directory.

---

## 7. Find Where to Go — Service Directory (`directory`)
* **Purpose:** Enable searchable, filterable discovery of real, sourced organizations while transparently showing verification status and dates.
* **Layout & Sections:**
  * **Search Input:** Filter by organization name, city, or keyword.
  * **Horizontal Filter Chips:**
    * Regions: `All Regions`, `Sidama / Hawassa`, `Addis Ababa`, `Oromia` (only showing regions with listed records).
    * Categories: `All Services`, `Medical`, `Psychosocial`, `Legal`, `Shelter`, `Build Your Future`.
  * **Organization Cards:**
    * Region pill + Verification badge (`Field Verified`, `Verified Source`, `Pending Verification`, or clearly marked `DEMO`).
    * Organization name, short description, and `Last Checked` date.
    * `Details` button.
* **Available Interactions:** Search text, filter by region and service type, open Organization Profile.

---

## 8. Organization Profile (`provider-profile`)
* **Purpose:** Present complete, verifiable details for a single organization alongside clear source attribution and safe contact instructions.
* **Layout & Sections:**
  * **Verification Header:** Verification badge, `Last Checked` date, and `Source` label (e.g., *HER CIRCLE Field Visit & Staff Interview* or *UNFPA Ethiopia*).
  * **Location Display:** Public campus/city info—or explicit notice that shelter street addresses are withheld for safety.
  * **Services Offered & Intake Notes:** Verified services, operating hours (if confirmed), supported languages, and whether direct walk-in or referral applies.
  * **Conditional Contact Box:**
    * Displays a clickable phone/hotline action **only** when the number is verified and real (e.g., sourced toll-free lines or confirmed center desks).
    * Shows an honest pending-verification or referral-only notice when direct numbers are unconfirmed or confidential.
  * **Disclaimer Footer:** States that HER CIRCLE cannot confirm real-time bed or staff availability.
* **Available Interactions:** Initiate verified call/contact (with external-action notice) or return to directory.

---

## 9. Build Your Future — Recovery & Economic Empowerment (`build-future`)
* **Purpose:** Bridge the post-support economic gap so women leaving shelters (where stays are often time-limited, e.g., up to 3 months) or One-Stop Centers see concrete next steps rather than an economic dead end.
* **Layout & Sections:**
  * **Why This Matters Card:** Explains how economic dependence makes leaving harmful situations difficult and why post-shelter skills and financial connections matter.
  * **Program Pathway Cards (External Organizations):**
    * *Vocational & Technical Skills Training*
    * *Financial Literacy & Savings Groups*
    * *Digital Skills & Livelihood Readiness*
  * **Honest Boundaries Banner:** States clearly that HER CIRCLE is a discovery pointer only—it does not deliver training, enroll applicants, verify live seat availability, or guarantee jobs or income.
* **Available Interactions:** Filter by skill area, view external program details and source status.

---

## 10. Privacy, Offline Library & Honest Safety Center (`privacy` & `offline-library`)
* **Purpose:** Give users transparent control over offline reading cards and honest guidance on shared-device safety and Quick Exit limits.
* **Layout & Sections:**
  * **Offline Reading Library:** Lists cached educational cards (text + transcripts) for low-connectivity reading, with a warning that cached files stay on the device and never store personal searches or incident details.
  * **Device Safety Checklist:** Explains private browsing modes, clearing browser history manually, and avoiding shared-phone risks.
  * **Honest Quick Exit Disclosure:** Explains that tapping **Exit** redirects immediately to a neutral page (e.g., Wikipedia), **but cannot erase browser history, cache, downloads, screenshots, call logs, or monitoring software**.
* **Available Interactions:** Manage saved offline cards, read safety checklist, trigger Quick Exit.

---

## 11. USSD `*123#` Interactive Simulation (`ussd`)
* **Purpose:** Demonstrate to hackathon judges and stakeholders how HER CIRCLE's menu logic could extend to feature phones with limited internet in a future telecom-partnered phase.
* **Layout & Sections:**
  * **Prominent Banner:** `PROTOTYPE SIMULATION ONLY — NOT LIVE TELECOM`.
  * **Feature-Phone Screen & Keypad:** Interactive `*123#` menu (`1. Know Your Rights`, `2. Support Options`, `3. Find Services`, `4. Language: EN/አማ`, `5. Exit`).
* **Available Interactions:** Tap keypad buttons (`0`–`9`, `*`, `#`) to step through simulated English and Amharic USSD responses.

---

## 12. Provider Update Portal & Admin Verification Dashboard (`provider-portal` & `admin-dashboard`)
* **Purpose:** Demonstrate the accountability workflow ensuring provider-submitted updates never overwrite public directory records without administrator verification.
* **Layout & Sections:**
  * **Provider Update Portal (Concept):** Form allowing a mock provider representative to propose updates to hours, services, contact info, or availability notes (labeled `CONCEPT WORKFLOW • TEMPORARY DEMO STATE`).
  * **Admin Review Dashboard (Concept):**
    * Pending update queue showing proposed changes vs. existing records.
    * Separate verification toggles for **Organization Existence** and **Contact Information**.
    * **Approve & Publish** and **Reject** buttons that dynamically update the public **Find** directory in the prototype session.
* **Available Interactions:** Submit a proposed update in Provider Portal → switch to Admin Dashboard → approve or reject → inspect live update in the Service Directory.