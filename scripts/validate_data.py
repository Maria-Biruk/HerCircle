#!/usr/bin/env python3
"""Checks data/*.json against the safety rules in AGENTS.md. No dependencies.
Run from the repo root:  python3 scripts/validate_data.py
Exit code 1 if there are errors."""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
errors, warnings = [], []
def err(m): errors.append(m)
def warn(m): warnings.append(m)

def load(p):
    try:
        return json.loads(p.read_text(encoding="utf8"))
    except Exception as e:
        err(f"{p.relative_to(ROOT)}: cannot read JSON: {e}"); return None

STATUSES = {"verified", "unverified", "demo"}
TYPES = {"one_stop_center","legal_hotline","legal_aid","psychosocial","shelter","hospital","police","womens_affairs_office","other"}
CATS = {"medical","legal","psychosocial","protection"}
EMPOWER_CATS = {"vocational", "financial_literacy", "digital_skills"}
BANNED_SHELTER_KEYS = {"address","street","gps","lat","lng","latitude","longitude","coordinates","location_description","map_url"}
PLACEHOLDER = re.compile(r"^(\D*0+\D*|(\d)\2{5,}|.*1234.*)$")

def check_service(s, where, demo_file=False):
    sid = s.get("id", "?")
    tag = f"{where}:{sid}"
    for k in ("id","name","type","category","coverage","status","verification","is_published"):
        if k not in s: err(f"{tag}: missing field '{k}'")
    st = s.get("status")
    if st not in STATUSES: err(f"{tag}: status must be one of {sorted(STATUSES)}")
    if s.get("type") not in TYPES: err(f"{tag}: unknown type '{s.get('type')}'")
    if s.get("category") not in CATS: err(f"{tag}: unknown category '{s.get('category')}'")
    v = s.get("verification") or {}
    phone = s.get("phone")
    if demo_file:
        if st != "demo": err(f"{tag}: records in demo/ must have status 'demo'")
        if not str(s.get("name",{}).get("en","")).startswith("DEMO"): err(f"{tag}: demo name must start with 'DEMO'")
        if phone is not None: err(f"{tag}: demo records must have phone null")
    else:
        if st == "demo": err(f"{tag}: status 'demo' is not allowed in the public directory")
    if phone is not None:
        if PLACEHOLDER.match(str(phone).replace(" ","")): err(f"{tag}: phone looks like a placeholder")
        if st != "verified": warn(f"{tag}: has a phone but status is '{st}': the UI must NOT show a call button or the number as confirmed")
    if st == "verified":
        if not v.get("existence_verified"): err(f"{tag}: verified requires existence_verified true")
        if not v.get("verification_method"): err(f"{tag}: verified requires verification_method")
        if not (v.get("documents_checked_on") or v.get("contact_confirmed_on")): err(f"{tag}: verified requires a check date")
        if not (v.get("source_urls") or v.get("source_note")): err(f"{tag}: verified requires a source")
        if phone and not (v.get("contact_verified") and v.get("contact_confirmed_on")):
            err(f"{tag}: a phone on a verified record needs contact_verified true and contact_confirmed_on")
    else:
        if v.get("contact_verified") or v.get("existence_verified"):
            warn(f"{tag}: verification flags are true but status is '{st}'")
    if s.get("type") == "shelter":
        bad = BANNED_SHELTER_KEYS & set(s.keys())
        if bad: err(f"{tag}: shelter record must not contain {sorted(bad)}")
        if s.get("is_published"):
            if not (s.get("listing_authorization") or {}).get("obtained"): err(f"{tag}: shelter published without listing_authorization.obtained")
            if not (s.get("safety_review") or {}).get("completed"): err(f"{tag}: shelter published without safety_review.completed")
    for d in ("documents_checked_on","contact_confirmed_on"):
        val = v.get(d)
        if val and not re.match(r"^\d{4}-\d{2}-\d{2}$", str(val)): err(f"{tag}: {d} must be YYYY-MM-DD")

# services.json
p = DATA/"services.json"; d = load(p)
if d:
    ids = [s.get("id") for s in d.get("services", [])]
    if len(ids) != len(set(ids)): err("services.json: duplicate ids")
    for s in d.get("services", []): check_service(s, "services.json")
    pub = [s for s in d.get("services", []) if s.get("is_published")]
    if not pub: warn("services.json: no published records")

# demo
p = DATA/"demo"/"demo_services.json"; d = load(p)
if d:
    for s in d.get("services", []): check_service(s, "demo/demo_services.json", demo_file=True)
p = DATA/"demo"/"pending_updates.json"; d = load(p)
if d:
    demo_ids = {s["id"] for s in (load(DATA/"demo"/"demo_services.json") or {}).get("services", [])}
    for u in d.get("updates", []):
        if u.get("service_id") not in demo_ids: err(f"pending_updates.json:{u.get('update_id')}: service_id not in demo_services.json")

# empowerment resources
p = DATA/"empowerment_resources.json"; d = load(p)
if d:
    ids = [r.get("id") for r in d.get("resources", [])]
    if len(ids) != len(set(ids)): err("empowerment_resources.json: duplicate ids")
    valid_cats = {c["id"] for c in d.get("categories", [])}
    if not valid_cats: warn("empowerment_resources.json: no categories defined")
    for r in d.get("resources", []):
        rid = r.get("id", "?")
        tag = f"empowerment_resources.json:{rid}"
        for k in ("id","name","category","status","verification","is_published"):
            if k not in r: err(f"{tag}: missing field '{k}'")
        cat = r.get("category")
        if cat not in EMPOWER_CATS: err(f"{tag}: unknown category '{cat}' (expected {sorted(EMPOWER_CATS)})")
        st = r.get("status")
        if st not in STATUSES: err(f"{tag}: status must be one of {sorted(STATUSES)}")
        if st == "demo": err(f"{tag}: status 'demo' not allowed in empowerment_resources.json")
        v = r.get("verification") or {}
        phone = r.get("phone")
        if phone is not None:
            if PLACEHOLDER.match(str(phone).replace(" ","")): err(f"{tag}: phone looks like a placeholder")
            if st != "verified": warn(f"{tag}: has a phone but status is '{st}'")
        if st == "verified":
            if not v.get("existence_verified"): err(f"{tag}: verified requires existence_verified true")
            if not v.get("verification_method"): err(f"{tag}: verified requires verification_method")
            if not (v.get("source_urls") or v.get("source_note")): err(f"{tag}: verified requires a source")
        if r.get("is_published") and not r.get("name",{}).get("en"):
            err(f"{tag}: published resource must have an English name")
        for d_field in ("documents_checked_on","contact_confirmed_on"):
            val = v.get(d_field)
            if val and not re.match(r"^\d{4}-\d{2}-\d{2}$", str(val)): err(f"{tag}: {d_field} must be YYYY-MM-DD")

# info cards
p = DATA/"info_cards.json"; d = load(p)
if d:
    ids = [c.get("id") for c in d.get("cards", [])]
    if len(ids) != len(set(ids)): err("info_cards.json: duplicate ids")
    for c in d.get("cards", []):
        for k in ("id","pillar","title","body","status","publish"):
            if k not in c: err(f"info_cards.json:{c.get('id','?')}: missing '{k}'")
        if c.get("publish") and not (c.get("review") or {}).get("content_reviewed"):
            warn(f"info_cards.json:{c.get('id')}: published but not reviewed (UI must show the draft label)")
        if c.get("publish") and not c.get("body",{}).get("am"):
            warn(f"info_cards.json:{c.get('id')}: no Amharic text yet")
        if re.search(r"\b\d{3,}\b", c.get("body",{}).get("en","").replace("72","")):
            warn(f"info_cards.json:{c.get('id')}: body contains a number: make sure it is sourced")

# ui strings
p = DATA/"ui_strings.json"; d = load(p)
if d:
    missing = [k for k, v in d.get("am", {}).items() if not v]
    if missing: warn(f"ui_strings.json: {len(missing)} of {len(d.get('en',{}))} Amharic strings still empty")
    extra = set(d.get("en", {})) ^ set(d.get("am", {}))
    if extra: err(f"ui_strings.json: en/am keys differ: {sorted(extra)}")

# app config
p = DATA/"app_config.json"; d = load(p)
if d:
    for n in d.get("emergency_numbers", []):
        if not (n.get("verified_on") and n.get("source")): err("app_config.json: each emergency number needs 'source' and 'verified_on'")
    if d.get("languages") != ["en","am"]: warn("app_config.json: languages differ from the agreed ['en','am']")

# audio
p = DATA/"audio.json"; d = load(p)
if d:
    for c in d.get("clips", []):
        if c.get("file") and not c.get("transcript"): err(f"audio.json:{c.get('id')}: clip has a file but no transcript")
    empty = [c["id"] for c in d.get("clips", []) if not c.get("file")]
    if empty: warn(f"audio.json: {len(empty)} clip slots have no file yet")

for w in warnings: print("WARN ", w)
for e in errors: print("ERROR", e)
print(f"\n{len(errors)} error(s), {len(warnings)} warning(s)")
sys.exit(1 if errors else 0)
