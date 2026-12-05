# Her Circle

A bilingual (English and Amharic) progressive web app that helps women and girls in Ethiopia
learn their rights, understand existing GBV support services, find where to go, and discover
pathways to economic independence. It provides no services and no training itself.
Built as a prototype for the BRUH-Enat Women's Tech Innovation Hackathon 2026.

**Stack:** React + Vite · Vercel · GitHub

## Where to start
1. `AGENTS.md` — rules for the AI coding agent (read first)
2. `docs/MVP_SPEC.md` — what to build
3. `docs/ARCHITECTURE_AND_DATA.md` — how to build it and how the data works
4. `docs/OPEN_ITEMS.md` — what is still undecided or unverified

## Folder map
```
AGENTS.md                      rules for Cursor / AI agents
.cursorignore                  files the agent should not index
docs/                          project documents
  PROJECT_CONTEXT.md           what and why, in one page
  PROBLEM_STATEMENT.md         short, agent-facing summary
  PROBLEM_STATEMENT_full.docx  full problem statement with evidence table and sources
  HACKATHON_BRIEF.md           official hackathon facts, rules and judging criteria
  EXISTING_SUPPORT_SERVICES.md organizations researched, with verification status
  FIELD_NOTES.md               Hawassa visit notes
  MVP_SPEC.md                  screens, flow, features, acceptance criteria
  ARCHITECTURE_AND_DATA.md     stack criteria, data model, verification, testing
  OPEN_ITEMS.md                decisions and facts the team still owes
  SPONSORS_AND_PARTNERS.md     hackathon sponsors, stakeholders, alignment analysis
  diagrams/                    use case diagrams and other visual docs
    01_use_case.md             public app + concept demo use case diagrams (Mermaid)
    01_use_case_1.png          public app use case diagram (rendered)
    01_use_case_2.png          concept demo use case diagram (rendered)
data/
  app_config.json              languages, Quick Exit, emergency numbers (empty until verified)
  services.json                real organizations only (sourced; unverified until the team verifies)
  empowerment_resources.json   Build Your Future: vocational, financial literacy, digital skills programs
  info_cards.json              short information cards (drafts, need review)
  ui_strings.json              interface text, English filled, Amharic to fill and review
  audio.json                   audio clip slots
  demo/                        fictional records for the admin-approval concept demo only
  schema/service.schema.json   JSON Schema for a service record
scripts/validate_data.py       checks the data against the safety rules (run before every commit)
raw_materials/                 originals (not indexed). Keep private photos out of git.
```

## Before every commit
```
python3 scripts/validate_data.py
```
