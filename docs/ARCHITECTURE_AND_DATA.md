# Architecture and data

## Stack: decided
- **Framework:** React + Vite
- **Deployment:** Vercel (HTTPS by default)
- **Source control:** GitHub
- **Offline:** Service worker (Vite PWA plugin or manual)
- **Fonts:** Self-hosted Noto Sans Ethiopic (bundled, no external requests)
- **No backend** for the public app. All content from `data/*.json`.

## Public app
- Static pages, content read from `data/*.json`. Language toggle reads `ui_strings.json`; missing Amharic falls back to English.
- Call button logic (one function, unit-tested):
  `status == "verified" && verification.contact_verified && phone && is_published`
- Quick Exit: `location.replace(config.quick_exit.neutral_url)`. Visible on every screen.
- No cookies, no storage of choices, no analytics, no external fonts or scripts. Self-host fonts that support Amharic (e.g. Noto Sans Ethiopic).

## Offline / PWA
- Service worker precaches: app shell, `data/*.json` (not `demo/`), fonts, audio files. This includes `empowerment_resources.json`. Version the cache and delete old caches.
- Works only after the first online load. Cached phone numbers can go stale: show "last synced" next to "last verified".
- A home-screen icon can reveal use on a shared phone. The app must work fully in the browser without installing. Say this in the safety note.
- Never cache user choices or search state.

## Data files
| File | Purpose |
|---|---|
| `app_config.json` | languages, Quick Exit, emergency numbers (empty until verified), feedback channel |
| `services.json` | public directory, real organizations only |
| `info_cards.json` | information cards, drafts until reviewed |
| `ui_strings.json` | interface text |
| `audio.json` | audio clip slots |
| `empowerment_resources.json` | Build Your Future resources: vocational, financial literacy, digital skills programs |
| `demo/demo_services.json`, `demo/pending_updates.json` | fictional, for the concept demo only |
| `schema/service.schema.json` | JSON Schema for a service record |

## Verification (human, by the team)
Two separate checks, each with a date and a method:
1. **Documents checked:** the organization shows a license or government documents. Government hospitals have no NGO license: use confirmation from the hospital or the health bureau instead.
2. **Contact confirmed:** a test call or an official source confirms the number works and who answers.
Neither proves current capacity. Never write "has space".
Only team members set `verified`. The agent never does.

## Shelters
No address field. Publish only after the organization authorizes in writing and a safety review is done. The public contact is a number or referral route the organization approves.

## Empowerment resources (Build Your Future)
Data in `data/empowerment_resources.json`. Same principles as services:
- Unknown values are `null`. Never invent programs, availability or enrollment details.
- Only the team sets verification fields.
- Categories: `vocational`, `financial_literacy`, `digital_skills`.
- No enrollment or sign-up through the app. Resource cards link to the program's own public contact.
- Never promise a program has space, is currently running, or will accept the user.

## Admin / provider demo (concept)
Load `data/demo/pending_updates.json` in the browser. Approve or Reject changes state in memory only. Label: "Concept demonstration. Changes are not saved. Not secure."
No real login. A role switch is enough. Do not store passwords.

## Checks
- `python3 scripts/validate_data.py` (rules above).
- Browser dev tools, network tab: zero third-party requests.
- Airplane-mode test after one load. Real-phone test for Quick Exit, Amharic rendering and tap-to-call.

## Day 1 submission items
Repository, demo video, architectural deck (via the portal). **TBC: the portal's exact format.**
