# MVP spec: hackathon prototype

Status: working draft. **TBC** = the team has not decided. Do not guess.

## 1. Purpose
Help women and girls in Ethiopia (and people helping them) learn their rights, understand existing GBV services, find
real organizations, and discover pathways to economic independence. It provides no services, no training, no emergency
response, no reporting, and collects no incident stories.

Central message (use only once the centers confirm it in writing): you can go to a One-Stop Center directly, services are
free, here is what to expect. **TBC: written confirmation, and whether a police report is required first.**

## 2. Structure: four pillars
| Pillar | Contains |
|---|---|
| Know your rights | GBV and rights cards, audio |
| Understand your options | What a One-Stop Center, legal, medical, psychosocial and shelter support are; time-sensitive medical information |
| Find where to go | Guided Support Discovery and the directory |
| Build Your Future (ችሎታሽን ገንቢ) | Curated resource cards for vocational training, financial literacy and digital skills programs that already exist. A simple needs-matching flow: "What are you interested in?" → filtered results. Data in `data/empowerment_resources.json` |

Privacy, plain language, accessibility and low connectivity apply to all four. Every information card links to relevant services or resources.

## 3. Hackathon constraints (see `HACKATHON_BRIEF.md`)
- Build window Day 1: about 10:15 to 16:15. **Submission 16:15-16:30:** code commit freeze, demo video, architectural deck.
- Judged on safety/privacy 30%, impact 25%, feasibility and inclusion 25%, innovation and execution 20%.
- Demos use fictional or anonymised data and no survivor data. **TBC: ask organizers whether real organization listings are allowed.**

## 4. Users
Women and girls seeking information; trusted helpers (family, friends, teachers, frontline workers).
Limitation: girls under 18 may have different legal and reporting steps. Make no claims about minors.

## 5. User flow
1. **Open:** calm, neutral landing page, language toggle (English / አማርኛ), Quick Exit visible. No account.
2. **Choose:** understand rights / understand GBV / learn about support types / find a service / build your future. (Information choices only. Never ask what happened.)
3. **Learn:** short cards, optional audio with transcript.
4. **Find where to go:** pick the type of help (medical, legal, psychosocial, protection), then region. Optional: "I want information about time-sensitive medical care." No dates, no incident details.
5. **Build Your Future:** pick an interest area (vocational skills, financial literacy, digital skills) → see resource cards for programs that exist. No enrollment, no personal data.
6. **Results:** service or resource cards. Tap-to-call only for verified contacts.
7. **She decides.** The app never contacts anyone or reports anything.

Name: "Guided Support Discovery". Never call it triage.

## 6. Features
**Must work**
- Landing, language toggle, Quick Exit on every screen
- Guided Support Discovery
- Service results with source and dates
- Build Your Future: interest picker → resource cards from `data/empowerment_resources.json`
- 3 to 4 bilingual information cards (see `data/info_cards.json`)
- "Report incorrect information" (no personal data). **TBC: channel**
- Emergency notice: generic text only until numbers are verified (`app_config.json`)

**If time allows**
- 2 audio clips (English and Amharic) with transcript, play on tap
- Offline cache of static pages and cards (test: load once, airplane mode)

**Click-through concept (labelled CONCEPT)**
- Provider update + admin approval using `data/demo/` files. Changes live in browser memory only.
- USSD menu simulation, obviously fake code like `*XXX#`. State that a USSD session is not private.

**Roadmap only**
Afaan Oromo, Tigrigna, Sidaamu Afoo; expanded Build Your Future with real enrollment links and partnerships;
secure provider accounts; real database; real USSD/IVR with a telecom partner; verification partnerships.

## 7. Service card shows
Name, category, region, organization's own description, services, cost (`null` = "not confirmed"), direct access (`null` = "not confirmed"),
phone and call button only if verified, source link, "documents checked" date, "contact confirmed" date. Never a shelter address.
Unverified records show "Contact details pending verification" and no call button.

## 8. Resource card shows (Build Your Future)
Name, category (vocational, financial_literacy, digital_skills), description, provider, eligibility
(if known), cost (`null` = "not confirmed"), source link. No enrollment, no personal data collected.
Unverified resources show "Details pending verification".

## 9. Data
See `ARCHITECTURE_AND_DATA.md` and `data/`. Public directory = `data/services.json` (real organizations only).
Empowerment resources = `data/empowerment_resources.json`. Fictional records only in `data/demo/`.

## 10. Demo region
Regional entries: Hawassa / Sidama (where the team did its visits), plus national entries (EWLA hotline). Show a region only if the directory has an entry for it.

## 11. Acceptance criteria
- Landing to a service result in 4 taps or fewer, no personal information typed.
- No call button on any record that is not verified with a confirmed contact. (`scripts/validate_data.py` passes.)
- Switching language changes all interface text and cards. Missing Amharic falls back to English and is flagged.
- Quick Exit leaves the app and Back does not return to it. Tested on a real phone.
- After one online load, the main flow works with the network off.
- No requests to third-party domains (check browser dev tools).
- Works with audio disabled. Amharic renders correctly on a real phone.
- Every concept screen is labelled CONCEPT.
- Draft cards show a draft label.
- Build Your Future shows resource cards from `empowerment_resources.json`, filterable by interest area.
- No resource card collects personal data or enrolls the user.

## 12. Suggested Day 1 plan (adjust)
| Time | Do |
|---|---|
| Before 10:15 | Repo from this folder; ask organizers the three open questions |
| 10:15-11:00 | Scaffold, language toggle, deploy over HTTPS, open on a real phone |
| 11:00-13:15 | Guided discovery, results cards reading `services.json`, Quick Exit |
| 13:15-14:00 | Build Your Future pillar: interest picker + resource cards from `empowerment_resources.json` |
| 14:00-14:30 | Info cards, labels, offline cache, test airplane mode |
| 14:30-15:30 | Concept screens (admin demo, USSD), audio if ready, data fill and `validate_data.py` |
| 15:30-16:15 | Record demo video, update architecture deck, final checks, commit |
| 16:15-16:30 | Submit |
