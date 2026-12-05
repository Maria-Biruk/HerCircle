# AGENTS.md — Her Circle (GBV awareness-to-support PWA, Ethiopia)

Read this file first. Then read `docs/MVP_SPEC.md` and `docs/ARCHITECTURE_AND_DATA.md` before building anything.

## What this is
A bilingual (Amharic + English) progressive web app that helps women and girls in Ethiopia learn their
rights, understand existing GBV support services, and find where to go. It is an information and
navigation bridge. It provides NO services: no medical, legal, emotional, shelter, emergency or reporting service.

Four pillars (use these names in the UI and in code):
1. Know your rights
2. Understand your options
3. Find where to go
4. Build Your Future (ችሎታሽን ገንቢ) — curated links to existing vocational training, financial literacy
   and digital skills programs. The app does not deliver training itself.

## Non-negotiable rules
1. NEVER invent facts: no organizations, phone numbers, addresses, hours, legal provisions, medical
   instructions, statistics, partnerships or availability. Unknown = `null`, and the UI shows
   "Contact details pending verification".
2. Only the team writes verification fields (`status`, `verification.*`, dates). Never set a record to
   `verified` and never write a verification date yourself.
3. A tap-to-call button appears ONLY when `status == "verified"` AND `verification.contact_verified == true`
   AND `phone` is not null AND `is_published == true`. Existence, contact and availability are verified
   separately. Confirming an organization exists does not confirm its number or that it has space.
4. No placeholder numbers (0000000000, 1234...). Use `null`.
5. Shelter records have NO address, street, GPS or location-description field, ever. A shelter is published
   only after `listing_authorization.obtained` and `safety_review.completed` are both true.
6. No accounts for ordinary users. No analytics, ad or tracking scripts, push notifications, or location
   access. Do not store what a user selects or searches (no localStorage/sessionStorage for choices).
7. Never ask users to describe what happened. No free-text incident fields.
8. Never claim: guaranteed anonymity, erased traces, guaranteed safety, emergency dispatch, automatic
   reporting, or guaranteed service availability.
9. Quick Exit uses `location.replace(neutral_url)` so Back does not return to the app. Never describe it as
   deleting history.
10. Audio plays only on tap, never autoplay. Every clip has a visible transcript. The app must work if audio
    fails. Do not use a speech API.
11. Medical and legal text comes only from `data/info_cards.json` as written by the team. Do not paraphrase
    or add advice. Cards marked draft show a "Draft, not yet reviewed" label.
12. Do not name sponsors, ministries or organizers as partners or endorsers of Her Circle.
13. Build Your Future is in scope as curated resource cards pointing to existing programs (vocational
    training, financial literacy, digital skills). It does NOT deliver training, enroll users, track
    progress, or promise availability. Resource data lives in `data/empowerment_resources.json`.
14. No generative AI feature in this product. Do not add a chatbot.
15. Mockups and simulations (provider/admin approval demo, USSD menu) are labelled "CONCEPT / DEMONSTRATION"
    on screen. They are not secure and not live. Admin-demo changes live in memory only and reset on reload.
16. The hackathon requires fictional or anonymised data for demonstrations and no real survivor details.
    This product collects no survivor data. Keep fictional records only in `data/demo/`.

## Data
- All content lives in `data/*.json`. Do not hardcode content in components.
- Statuses: `verified` | `unverified` | `demo`. Public directory = `data/services.json` (real organizations only).
- Empowerment resources: `data/empowerment_resources.json` (programs, not services). Same verification
  rules apply: unknown = `null`, never invent programs or availability.
- Show on every service card: source, "documents checked" date, "contact confirmed" date.
- Run `python3 scripts/validate_data.py` after any data or schema change. Fix every error.

## Build approach
- **Stack:** React + Vite, deployed on Vercel. Source on GitHub.
- Static-first: the public app works without a backend and offline after the first load.
- Build in small steps and stop for team review after each: landing, guided discovery, results, info cards,
  Build Your Future, language toggle, offline, Quick Exit, admin demo (click-through only).
- Mobile-first, low bandwidth, high contrast, large tap targets, screen-reader labels, a font that renders Amharic.
- Few dependencies. Explain any dependency you add. No third-party requests at runtime.
- Do not add features that are not in `docs/MVP_SPEC.md`.

## When uncertain
Ask the team. Do not guess content, data, or legal or medical claims. List what you could not verify.
**Never assume.** If a requirement, fact, design choice or scope question is not explicitly answered in
these docs or by the team, stop and ask. Do not fill gaps with reasonable-sounding guesses. This is a
non-negotiable rule.
