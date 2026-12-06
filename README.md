<p align="center">
  <img src="assets/logo/photo_2026-12-05_10-03-30.png" alt="Her Circle Logo" width="100" />
</p>

<h1 align="center">Her Circle</h1>

<p align="center">
  <strong>Your Rights Matter. Knowing Where to Turn Matters Too.</strong><br/>
  <em>A bilingual safety-first platform for women and girls in Ethiopia</em>
</p>

---

## The Problem

Gender-based violence affects **51.3% of women in Ethiopia** (PMC, 2025), yet most survivors don't know where to turn. Research from Ziway, Oromia (2026) found that only **22.2%** of women were aware of support services — and higher-income women were **3.5× more likely** to know help exists.

We didn't just read the research — we went to see it ourselves. Our team visited **Hawassa Referral Hospital's One-Stop Center** and **Talita Rise Up**, a local organization supporting GBV survivors. What we observed on the ground confirmed the gap in detail: the services exist and the staff are dedicated, but women in the surrounding communities often don't know these resources are there, don't know what each one actually offers, and don't have a safe, private way to find out — especially on shared phones.

The gap isn't services — it's **finding them safely**.

Her Circle bridges that gap.

---

## What Her Circle Does

Her Circle is a **Progressive Web App (PWA)** that helps women and girls in Ethiopia:

| Pillar | What It Covers |
|--------|---------------|
| **Know Your Rights** | Plain-language rights cards on Ethiopian law — Constitution Art. 35, Labour Proc. 1156/2019, the Criminal Code — with audio support for low-literacy users |
| **Understand Your Options** | What each type of support actually does: medical care, counseling, legal aid, shelter, economic programs |
| **Find Where to Go** | Searchable directory of verified service providers — filterable by region and category, with real contact details |
| **Build Your Future** | Curated pathways to vocational training, financial literacy, and digital skills programs for long-term independence |

---

## Architecture

![Architecture](docs/images/architecture.png)

```
Frontend:     React 18 + Vite 6 + Tailwind CSS 4
Icons:        Lucide React
Fonts:        Inter + Noto Sans Ethiopic (self-hosted, no CDN)
Routing:      react-router-dom (client-side SPA)
Data:         Static JSON files (no backend, no database)
Offline:      Service Worker with pre-cached assets
Hosting:      Vercel (static deployment)
```

**Data Flow:**
```
JSON data files (data/)
    ↓ copied at build time
public/data/
    ↓ fetched at runtime
React hooks (useJsonData)
    ↓ localized
UI components (bilingual rendering)
```

All content lives in static JSON files — no server, no API, no database. This means the app works fully offline once loaded, which matters in areas with unreliable 2G/3G connectivity.

---

## Safety-First Design

This is not a typical app. Our users may be in danger. Every design decision reflects that:

| Safety Feature | Implementation |
|---------------|----------------|
| **No accounts, no tracking** | Zero user data collected — no logins, no analytics, no cookies |
| **No localStorage for choices** | Filter selections and language preference live in React state only — nothing persists on the device |
| **Quick Exit** | One-tap exit using `location.replace()` — replaces browser history so the back button won't return to Her Circle |
| **Call button safety gate** | Phone numbers only shown when: `status === "verified"` AND `contact_verified === true` AND `phone !== null` AND `is_published === true` |
| **Shelter protection** | Safe house records never include physical addresses — by design, not by oversight |
| **Three-state verification** | Every service is marked `verified`, `unverified`, or `demo` — we never pretend to have data we don't |
| **Honest language** | We never claim "guaranteed anonymity" or "100% untraceable" — we tell users what we can and cannot protect |

---

## USSD Simulator (*123#)

![USSD Demo](docs/images/ussd-demo1.png)

### Why USSD?

**78% of Ethiopia's population is offline.** Many women access services through basic phones or shared smartphones without reliable data. USSD (Unstructured Supplementary Service Data) works on every phone — no internet, no app install, no data plan required.

Her Circle includes a **USSD prototype simulator** that demonstrates how the platform's four pillars could be accessed by dialing `*123#` on any phone:

```
*123# → HER CIRCLE
1. Know Your Rights
2. Support Options  
3. Find Services (Hawassa)
4. Language: አማርኛ
5. Exit
```

**How it works in the demo:**
- A realistic Android-style dialer where users type `*123#` and tap the call button
- An interactive USSD popup with bilingual menus (English/Amharic)
- Tappable menu options that navigate through rights info, support options, and real service provider names from the Hawassa directory
- Menu language toggle independent of the app language

**The path to real USSD:**
- **Africa's Talking API** — supports Ethiopian telecom infrastructure
- **Ethio Telecom** direct partnership — 3-digit short code available ($360 subscription + $220/month)
- **Safaricom Ethiopia** — alternative carrier integration

This simulator demonstrates feasibility for judges and potential telecom partners, showing that Her Circle's content can reach women who have no smartphone and no internet.

---

## Bilingual Support

Her Circle renders in **English** and **Amharic (አማርኛ)** with a single tap. The language toggle in the header switches all UI text, content cards, service descriptions, and USSD menus instantly.

- **Font stack:** Inter (Latin) + Noto Sans Ethiopic (Ge'ez script) — both self-hosted for offline reliability
- **Translation architecture:** All strings live in `data/ui_strings.json` with `{ "en": "...", "am": "..." }` pairs
- **Content localization:** Service names, rights cards, and empowerment resources each have bilingual fields

---

## Running Locally

```bash
# Clone the repository
git clone https://github.com/Maria-Biruk/HerCircle.git
cd HerCircle

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Project Structure

```
src/
├── components/          UI components (AppShell, PillarCard, ServiceCard, etc.)
├── context/             React contexts (Language, DemoMode, OfflineMarks)
├── hooks/               Custom hooks (useJsonData, useAppData)
├── pages/               Page components (Landing, Rights, Options, Services, Empower, USSD)
├── utils/               Business logic (localize, canShowCallButton, services)
├── index.css            Design tokens and global styles
└── main.jsx             App entry point

data/
├── services.json              Verified service providers
├── info_cards.json             Rights and awareness content cards
├── empowerment_resources.json  Build Your Future resources
├── support_pathways.json       Support option descriptions
├── ui_strings.json             All interface text (EN + AM)
├── app_config.json             App configuration
├── audio.json                  Audio clip references
├── demo/                       Demo-only fictional data
└── schema/                     JSON Schema for validation
```

---

## Team

| Name | Role |
|------|------|
| **Eyerus Getachew** | Development & Architecture |
| **Betel Abrham** | Research & Documentation |
| **Maria Biruk** | Design & Development |

---

<p align="center">
  <em>Her Circle does not provide emergency services, legal advice, medical care, or shelter.<br/>It connects women to the organizations that do.</em>
</p>
