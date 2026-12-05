# Open items

## Blockers for the data file
- [ ] Exact name of the Hawassa One-Stop Center (the sign reads "H/Y/K/S/ Hospital One Stop Center"). Confirm and fill `services.json`.
- [ ] Phone number(s) and hours for each service, and how each was confirmed (call, visit, document, website).
- [ ] Talita Rise Up: written authorization to be listed, safety review, and the contact route it approves. Until then `is_published` stays false.
- [ ] Written confirmation from the centers: approval to list, free of charge, direct access, whether a police report is required first.
- [ ] Test-call EWLA 7711, then set it to verified. Resolve the two different EWLA office numbers.
- [ ] Verify 991 (and any other emergency number) from an official source, then add to `app_config.json`.

## Build Your Future data
- [ ] Research real vocational training programs accessible to women in Hawassa and nationally.
- [ ] Research real financial literacy / microfinance programs. Check if Enat Bank (hackathon sponsor) has public programs.
- [ ] Research real digital skills programs accessible to women in Ethiopia.
- [ ] Verify each program before setting `is_published` to true in `empowerment_resources.json`.
- [ ] Amharic text for empowerment resource categories and descriptions.

## Content
- [ ] Amharic text for `ui_strings.json`, `info_cards.json` and `empowerment_resources.json`, reviewed by a fluent speaker.
- [ ] Health review of the time-sensitive medical card (WHO source: ideally within 24 hours, no later than 72 hours).
- [ ] Legal review before adding any rights card. None are included yet.
- [ ] Fill `FIELD_NOTES.md` from the interview notes. Correct "two One-Stop Centers" in the problem statement if one visit was a safe house.
- [ ] Verify EDHS 2024-25 figures before using any (hackathon site quotes 24%, 8%, 58%).
- [ ] Verify the Afrobarometer percentages and the BMJ Open "three centers" detail before quoting.

## Hackathon
- [ ] Ask organizers: do real organization listings count as "synthetic data"? Which track? Pitch length 5 or 10+5?
- [ ] Confirm the registered track.
- [ ] Recheck the rubric when released at 10:00 on Day 1.

## Team decisions
- [x] Tech stack: React + Vite, Vercel, GitHub. [ ] Who does what (roles per person). [ ] Feedback channel for "report incorrect information". [ ] Neutral Quick Exit site.
- [ ] Pitch slides: label AI-generated images "illustrative". Keep shelter photos out of the deck and the repo.
