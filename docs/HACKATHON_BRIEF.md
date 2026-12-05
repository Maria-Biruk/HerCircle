# Hackathon Brief: BRUH-ENAT Women's Tech Innovation Hackathon 2026

> **File:** `docs/HACKATHON_BRIEF.md`
> **Purpose:** Authoritative summary of the hackathon theme, challenge tracks, judging priorities, and mandatory *Safe by Design* compliance rules for the team and AI coding agents.
> **Sources:** Official website (`bruhenat.pro.et`, read 2026-12-04) and pre-hackathon training decks (*GBV Overview & 16 Days of Activism*, *Pre-Hackathon Virtual Training*, and *Safe by Design BRUH Final*).

---

## 1. Event Overview & Confirmed Partners

- **Event Name:** BRUH-ENAT Women's Tech Innovation Hackathon 2026 (*"Protect. Empower. Transform."* / *"Her Safety, Our Innovation: Building Safer Futures"*)
- **Eligibility:** Only for young women. Teams of 3 to 5, a named team leader.
- **Campaign Context:** Aligned with the **16 Days of Activism for the Elimination of Violence Against Women** (25 November – 10 December 2026) under the UNiTE theme: *"Ensure Justice, Protect Survivors, End Impunity."*
- **Confirmed Partners & Logos:** Ministry of Innovation and Technology (MiNT), Enat Bank S.C., Bruh Enat, ALX Ethiopia, German Cooperation / GIZ (*Partners in Transformation*), AGCCI, UN Women Ethiopia, and Ministry of Labour and Skills (MoLS).
- **Schedule:**
  - Pre-hackathon virtual training: Nov 30 – Dec 4, 2026
  - **Day 1, Sat Dec 5, 2026,** Capstone ALX Tech Hub, Lideta, Addis Ababa:
    09:00 registration; 10:00 problem statement and judging rubric release; 10:15-13:15 and 13:15-16:15 work blocks;
    **16:15-16:30 final submission** (code commit freeze, demo video upload, architectural deck via the portal);
    16:30-18:00 judging and announcement of up to six finalists.
  - **Day 2, Sat Dec 12, 2026,** ALX Ledeta Tech Hub: finalist pitches **10 minutes + 5 minutes Q&A** each; awards 14:00.
- **Prizes:** 250,000 / 150,000 / 100,000 ETB for 1st / 2nd / 3rd ("status pending final partner ratification"),
  plus MiNT Ventures incubation entry, initial financing opportunities through Enat Bank, mentorship, 3 months of ALX hub access.

---

## 2. Official Challenge Tracks & Deliverables

Our platform primarily targets **Track 1** while incorporating a lightweight **Track 2** pre-incident rights layer:

| Track | Core Challenge | Official Deliverable Expectation | Relevance to Our Project |
| :--- | :--- | :--- | :--- |
| **Track 1: Reporting GBV & Accessing Support** *(Primary)* | How can technology help women safely report GBV and get the support they need? | A functional mobile, web, or USSD prototype demonstrating confidential reporting, referral connections, and survivor safety protocols. | **Core Focus:** Guided 4-pillar navigation, verified One-Stop Center/EWLA 7711 discovery, Build Your Future empowerment resources, and survivor safety protocols. |
| **Track 2: Preventing GBV & Raising Awareness** *(Secondary)* | How can technology help prevent GBV and educate communities? | An interactive educational platform or AI-assisted multilingual tool promoting preventive education and community awareness. | **Secondary Layer:** Plain-language, audio-narrated Ethiopian rights cards (Constitution Art. 35, Labour Proc. 1156/2019) and GBV awareness. |
| **Track 3: Protecting Women Online** *(Out of MVP Scope)* | How can technology make the digital world safer? | Privacy-first communication or local-language threat detection tools. | *Referenced in rights awareness only; not our core build.* |

**TBC: which track did the team register under?**

---

## 3. Official Judging Criteria & Five Principles

### Judging Weights (100 Points)
- **30% — Safety, Privacy & Do No Harm** *(Highest weight — "The hardest case, the biggest score")*
- **25% — Impact & Relevance**
- **25% — Feasibility & Inclusion** *(Amharic, Afaan Oromoo, Tigrinya; voice/text; low-bandwidth/offline; USSD readiness)*
- **20% — Innovation & Technical Execution**

### The Five Non-Negotiable Principles
1. **Survivor-Centred:** The survivor chooses what to share, when to stop, and whether to talk to a person.
2. **Privacy & Confidentiality:** No real personal data in prompts or demos; no chat/search history stored on the device by default.
3. **Do No Harm:** No legal or medical verdicts; danger/crisis signals bring up emergency helplines (**991** and **7711**) immediately.
4. **Responsible AI:** If any AI is used, it must clearly state it is AI, explain its limits, answer only from vetted content, and hand over to humans.
5. **Accessibility & Inclusion:** Support Amharic, Afaan Oromoo, and Tigrinya; text and voice/audio; low-bandwidth web or USSD.

---

## 4. Mandatory *Safe by Design* Technical & Compliance Rules

*Every contributor and AI coding agent MUST enforce these rules from the BRUH-ENAT "Safe by Design" training:*

### A. Threat Model Priority
The most dangerous attacker is **"Up Close"** — the person causing harm who may already know her phone PIN or cloud login, check browser/call history and lock-screen notifications, or share the device.

### B. Required Survivor-Safety Controls ("Tsehay v2" Benchmark)
- **Zero Trace on Device:** No chat or triage history saved locally; clear session state on exit.
- **Quick Exit:** One tap immediately jumps to a neutral screen (e.g., weather or news).
- **Camouflage:** Neutral app/page name and icon — no loud "GBV" or "Abuse" words visible on the cover.
- **Silent by Default:** No notification previews, sounds, or SMS receipts unless explicitly opted in.
- **No App Needed:** Mobile-first web (PWA) or USSD options so nothing needs to be installed on a shared phone.
- **Human-in-the-Loop:** Immediate crisis pathways must surface **991** (police/emergency) and **7711** (EWLA GBV hotline) first and offer human handover.

### C. Data Minimization ("Collect Less")
- **Name:** Optional display name only (never require full legal name).
- **Phone:** Never required (only if user explicitly requests a callback).
- **Location:** Region/city chosen manually by the user — **never** auto-capture GPS.
- **ID Number / DOB:** Never collect.
- **Details:** Use short structured menus instead of free-text trauma boxes.

### D. Consent Standards
Consent must be **Plain & Local** (short sentences in Amharic, Afaan Oromoo, Tigrinya + audio), **Specific** (one choice per use — no single "I agree to everything"), **Reversible** (delete/withdraw anytime), and **Safe to Refuse** (saying no still grants access to core information and helplines).

### E. Synthetic Data Rule (Survivor Safety Pledge)
- **NEVER** use real personal data in development, testing, AI prompts, or hackathon demos.
- Use obviously fictional records (e.g., `"Test User 01"`, phone `0900000000`, region `"Sample Zone"`) and visibly label demo screens/records as **`SYNTHETIC`**.

### F. Secure Coding, Logging & Ethiopian Law
- **Proclamation No. 1321/2024 (Personal Data Protection Proclamation):** In force since 24 July 2024 and enforced by the Ethiopian Communications Authority. Requires lawful basis/consent and **local server hosting in Ethiopia** for real deployments.
- **Event-Only Logging:** Log events, not people (e.g., `{"event": "referral_viewed", "lang": "am"}`). **Never** log names, phone numbers, locations, or message text. Turn off request-body capture in error trackers and remove all ad/analytics SDKs.
- **Secrets & Traffic-Light Rule:** Never commit API keys or secrets (`.env` ignored by git). Sensitive data is **RED** (never paste into AI coding prompts).

---

## 5. Key UN Women Problem Framing & Legal Context (From Training)

Use these exact verified statistics and policy anchors from the UN Women training decks in our pitch and rights cards:
- **Ethiopian Context:** 55% of women and 39% of men (age 15–49) believe wife-beating can be justified under certain circumstances; 10% of internet-using children (10–17) experienced serious online sexual exploitation/abuse.
- **Core Gaps Identified by UN Women:**
  1. Limited awareness of GBV (especially psychological and economic abuse), legal rights, and available services — especially in rural/underserved areas.
  2. Fragmented referral systems and lack of updated service directories (Ethiopia launched its first **National GBV Case Management Guideline in September 2025**).
  3. High barriers to help-seeking: fear of retaliation, stigma, economic dependence, confidentiality concerns, and geographic/financial distance to services.
- **National Legal & Policy Anchors:** FDRE Constitution (1995, Articles 34 & 35), Revised Family Code (2000), Criminal Code (2004), Labour Proclamation No. 1156/2019, Federal Civil Servants Proclamation No. 1064/2017, and the Women's Empowerment and Gender Equality Policy (2026).

---

## 6. Mandatory 6-Point "Do No Harm" Pre-Demo Check

Before submitting or demoing the prototype, the team and AI agent must verify all six questions from the *Safe by Design* training:
1. **If the person causing harm picks up her phone, what can they see?** *(Must be: no app icon, neutral cover, no saved history, Quick Exit working.)*
2. **What is the least data we can collect and still help?** *(Must be: zero login, region-only selection, no personal details stored.)*
3. **Where is the data stored, and who can read it?** *(Must be: HTTPS, encrypted, no third-party trackers, Ethiopia local-hosting plan for launch.)*
4. **What does our system do when someone is in danger?** *(Must be: immediately surface 991 and 7711 and human handover — never give legal/medical verdicts.)*
5. **Does it work in her language, on her phone?** *(Must be: Amharic + English; audio support; lightweight offline PWA + USSD simulator.)*
6. **How does she withdraw consent and delete everything?** *(Must be: instant session clear / zero persistent user data.)*

---

## 7. What this means for Her Circle (team inferences, not organizer statements)

- **Safety is 30%.** Lead with: no accounts, no tracking, nothing saved, hidden shelter addresses, Quick Exit, no survivor data.
  We deliberately do NOT claim "zero trace": no website can promise it. Prepare to explain this honestly if asked.
- **Impact:** use verified evidence only; lead with the Hawassa field finding and published sources.
  Build Your Future strengthens impact: we address the full survivor journey, not just crisis response.
  Pitch angle: "Safety isn't just surviving the crisis — it's never having to go back."
- **Feasibility and Inclusion:** the site names three languages; we ship two (English + Amharic). Say so, and show the roadmap
  (Afaan Oromo, Tigrigna; also Sidaamu Afoo, which the Hawassa hospital sign uses). Offline PWA and a USSD concept help here.
- **Innovation (20%) is our weakest area.** Our angle: verified, dated, human-reviewed directory; admin approval workflow;
  a deliberate choice not to use generative AI where a wrong answer could cause harm; and Build Your Future —
  going beyond crisis response to economic empowerment, which most GBV platforms do not address.
- The site lists emergency contacts: 7711 ("National GBV Helpline"), EWLA +251 11 550 8394, police 991. EWLA's number
  differs from another source (see `EXISTING_SUPPORT_SERVICES.md`). Verify before use.
- The site quotes EDHS 2024-25 figures (24% physical, 8% sexual, 58% neither sought help nor told anyone). Not yet verified by the team.

---

## 8. Open questions for the organizers

1. Does "fictional or anonymised synthetic information" also cover listing real organizations with public contact details? We collect no survivor data.
2. Which track is Her Circle judged under?
3. Is the pitch 5 minutes (prep session title) or 10 + 5 (Day 2 schedule)?
