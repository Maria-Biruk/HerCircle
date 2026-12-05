# Project Context: Ethiopian GBV Rights & Verified Service Bridge

> **Document Purpose:** Primary domain, product, and safeguarding reference for contributors and AI coding agents working on this Ethiopian Gender-Based Violence (GBV) hackathon project.
> **Scope Notice:** This is a **product and domain context document**, not a technical specification. It defines *what* we are building, *why* we are building it, *who* it serves, and *what it must and must not do*. Software architecture, frameworks, and schemas are maintained separately.

---

## Executive Summary

Gender-based violence (GBV) against women and girls is widespread across Ethiopia, yet a critical gap persists between **existing support institutions** and the **women who need them**. Ethiopia has established constitutional protections, criminal and labor laws, hospital-based One-Stop Centers (OSCs), legal aid hotlines such as the Ethiopian Women Lawyers Association (EWLA) **7711** toll-free line, safe houses, and national coordination mechanisms led by the Ministry of Women and Social Affairs (MoWSA) and UNFPA. Despite this ecosystem, research indicates that many survivors — especially lower-income, rural, and non-Amharic-speaking women — struggle to discover verified services, understand their legal rights, or navigate referral pathways safely on shared or monitored phones.

This project is a **survivor-centered, privacy-aware digital bridge** designed to connect women and girls in Ethiopia with **verified, existing support services** (primary focus) while offering **plain-language, local-language rights and GBV awareness** (secondary focus) and **curated links to economic empowerment programs** (fourth pillar). It does **not** replace police, hospitals, shelters, lawyers, or counselors. Instead, it reduces the information, navigation, and accessibility bottlenecks that prevent women from reaching existing help safely and promptly.

---

## What the AI Coding Agent Must Understand

Before writing any code, copy, or UI component, the AI coding agent must internalize and enforce these non-negotiable rules:

1. **Bridge, Not Provider:** Never design features that imply this platform provides emergency rescue, medical care, legal representation, shelter, cash grants, training, or psychological therapy. Every user flow must guide users toward *verified external institutions*.
2. **Privacy by Design & Data Minimization:** Never require user accounts, logins, names, phone numbers, or national IDs. Do not collect or store sensitive personal trauma narratives.
3. **Honest Safety Language (No False "Zero-Trace" Promises):** Minimize client-side data storage and provide an immediate **Quick Exit** control, but **never** tell users the platform is "100% untraceable" or "completely anonymous."
4. **Never Publish Confidential Shelter Addresses:** Safe houses must never have their physical street addresses or GPS coordinates displayed publicly.
5. **No AI Therapy or Automated Risk Diagnosis:** Never implement a generative AI chatbot that counsels survivors, diagnoses abuse, or determines whether a user is in danger.
6. **Trauma-Informed, Non-Triggering Design:** Avoid dark/alarmist colors, graphic imagery, or distressing illustrations. Use calm, dignified, plain language.
7. **Clear Labeling of Demo vs. Live Data:** Clearly distinguish verified public records from simulated/sample data. Never imply formal endorsement or active partnerships.
8. **Never assume:** When uncertain, ask the team. Do not fill gaps with reasonable-sounding guesses.

---

## 1. The Ethiopian GBV Problem & Local Context

### Major Forms of GBV in Ethiopia
* **Intimate Partner Violence (IPV) & Domestic Abuse:** Physical, sexual, emotional, and economic violence within households remains pervasive. A July 2025 systematic review and meta-analysis of 19 studies (23,787 women) estimated the pooled prevalence of GBV among women in Ethiopia at **51.34%**.
* **Sexual Violence & Assault:** Includes rape, attempted rape, and sexual coercion in homes, public spaces, universities, workplaces, and conflict-affected areas.
* **Workplace Sexual Harassment:** Research in Ethiopian workplaces — including industrial parks such as Hawassa Industrial Park, where approximately 90% of workers are women — documents significant exposure to sexual harassment and violence.
* **Harmful Traditional Practices (HTPs):** Female genital mutilation (FGM) and child/forced marriage remain entrenched in several regions despite legal prohibitions.
* **Economic Abuse & Financial Control:** Controlling a woman's income, blocking employment, or withholding household funds traps survivors in abusive relationships and prevents them from affording transport, legal follow-up, or independent housing.
* **Technology-Facilitated GBV (TFGBV):** Online harassment, cyberstalking, doxxing, sextortion, and non-consensual sharing of intimate images are growing across social media and messaging platforms in Ethiopia.

### Barriers to Seeking Help
* **Stigma, Social Pressure, and Normalization:** Domestic violence is frequently treated as a private family matter.
* **Service-Awareness Inequality:** Community-level research in Ziway (Oromia, 2026) found that while 58.5% of women knew about GBV health services, **only 22.2% were aware of women's and children's support services and only 26.7% identified police stations as available legal services**. Higher-income women were **3.5 times more likely** to know about GBV support services.
* **Continuity-of-Care & Evidentiary Bottlenecks:** A 2026 *BMJ Open* study of three hospital-based One-Stop Centers (N=2,283) found that while 61.9% of sexual violence survivors arrived within the critical 72-hour window, **only 21% returned for follow-up care**.
* **Connectivity, Literacy, Language, and Device Realities:** Roughly 78% of Ethiopia's population remains offline. Women are significantly underrepresented in smartphone ownership. In many households, mobile phones are shared with husbands or male relatives. Millions of women primarily speak languages other than Amharic.

---

## 2. Existing GBV Support Systems in Ethiopia

This platform is designed to **complement — not duplicate — existing Ethiopian institutions**:

| Institution / System | Documented Role & Scope | Accessibility & Limitations |
| :--- | :--- | :--- |
| **Hospital-Based One-Stop Centers (OSCs)** | Integrated medical care, forensic examination, HIV PEP, emergency contraception, psychosocial support, and legal referrals under one roof. | Concentrated mainly in urban/regional hospitals; rural survivors face transport costs and low awareness. |
| **EWLA & Toll-Free Hotline 7711** | Free legal information, risk screening, psychosocial first aid, and referrals in Amharic, Afaan Oromo, and Tigrigna. | Phone calls leave call-log traces on shared phones; limited awareness in rural areas. |
| **Safe Houses & Shelters (e.g., AWSAD, ENWS)** | Temporary safe accommodation, counseling, legal follow-up, and economic empowerment (such as AWSAD's *TILA* program). | Limited nationwide bed capacity; physical locations must remain confidential. |
| **MoWSA & GBVIMS+** | National GBV policy, case-management guidelines, and the rollout of GBVIMS+. | Back-end institutional tool for trained caseworkers — not directly accessible to survivors. |
| **Ethiopia GBV Working Group (UNFPA / Partners)** | Coordinates GBV response; maintains Referral Pathways, OSC Mappings, and Safe House Mappings. | Primarily distributed as institutional PDFs for NGOs rather than survivor-friendly public interfaces. |

---

## 3. Mission and Objectives

**Mission:** To serve as a safe, accessible, and privacy-conscious digital bridge that empowers women and girls in Ethiopia to understand their basic legal rights, discover verified support services, navigate pathways toward protection, and find resources for long-term independence.

**Core Objectives:**
1. **Simplify Service Discovery:** Help survivors and allies quickly identify the right type of verified local support without requiring logins or intrusive personal disclosure.
2. **Demystify Rights & Next Steps:** Deliver plain-language, audio-supported information on Ethiopian constitutional and labor protections, warning signs of abuse, and time-sensitive post-incident steps.
3. **Prioritize Low-Barrier Access:** Support low-end smartphones, unstable 2G/3G networks, non-literate users (via audio), and multiple Ethiopian languages.
4. **Support Long-Term Recovery Pathways:** Connect stabilized survivors to verified skills training, employment, and financial-literacy resources offered by external partners.

---

## 4. Product Direction and Boundaries

### What the Platform IS
* A survivor-centered **information, rights-awareness, verified service-navigation, and empowerment-resource bridge**.
* A lightweight, privacy-conscious, multilingual, audio-capable PWA.
* A complement to Ethiopia's existing OSCs, EWLA 7711, safe houses, and GBV Working Group referral pathways.
* Organized in **four pillars:** Know your rights, Understand your options, Find where to go, Build Your Future (ችሎታሽን ገንቢ).

### What the Platform Is NOT
* **NOT** a replacement for police, emergency responders, hospitals, shelters, lawyers, or professional counselors.
* **NOT** a system that guarantees physical protection or automatically dispatches emergency services.
* **NOT** an AI therapist, nor an AI that diagnoses abuse or assesses danger.
* **NOT** a legal authority that gives personalized legal advice or promises court outcomes.
* **NOT** a guarantor of shelter bed availability, jobs, or financial assistance.
* **NOT** a payment platform or financial transaction handler.
* **NOT** a "100% untraceable" or "guaranteed anonymous" tool.
* **NOT** a training provider. It links to programs that already exist.
* **NOT** a substitute for real institutional partnerships.

---

## 5. Target Users & Hypothetical Scenarios

*Note: The personas below are **hypothetical, evidence-informed scenarios** — not transcripts from primary field interviews.*

1. **Hanna (Urban Industrial-Park Worker, Hawassa):** 24-year-old garment worker experiencing persistent verbal and physical harassment from a line supervisor. *Needs:* Plain-language confirmation of her rights under Labour Proclamation 1156/2019 and an independent, confidential legal aid contact (EWLA 7711).
2. **Tigist (Rural/Peri-Urban Survivor Sharing a Phone):** 31-year-old mother experiencing escalating domestic violence. Shares a smartphone with her husband. *Needs:* Audio-narrated guidance in her local language, a Quick Exit button, and a way to find the nearest verified One-Stop Center without installing an app.
3. **Selam (Concerned Friend / Ally, Addis Ababa):** University student whose friend was assaulted 18 hours ago and is afraid to go to the police. *Needs:* Clear guidance on the 72-hour medical/forensic window and the nearest hospital One-Stop Center.
4. **Mekdes (Stabilized Survivor Seeking Independence):** Woman leaving an abusive marriage who has already received initial legal advice and now needs vocational training or financial-literacy resources to support her children independently. *Needs:* Build Your Future resource cards for programs she can contact directly.

---

## 6. International Benchmarks & Lessons Learned

| Platform | Problem Addressed | Safety Approach | Adaptation for Ethiopia |
| :--- | :--- | :--- | :--- |
| **Bright Sky** (UK/Global, Vodafone & Hestia) | Service discovery, relationship questionnaire, evidence journal. | Disguised as weather app; warns it's not an emergency app. | **Adapt:** Guided questionnaire + honest safety disclaimers. **Do Not Copy:** Native app requirement. |
| **GRIT App & Zuzi** (South Africa) | Connects survivors to verified shelters, legal aid via data-free app and WhatsApp. | Zero-rated; co-designed with survivors. | **Adapt:** Zero-rated access vision and strict linkage to human institutions. **Do Not Copy:** WhatsApp as primary channel on shared phones. |
| **Report It! Stop It!** (Kenya, Flone Initiative) | Tracks public-transport GBV via voice-recorded reporting. | Zero local device storage; voice-first. | **Adapt:** Voice-first, zero-local-storage principles. |

---

## 7. Principles
Survivor-centred, do no harm, privacy by design, accuracy over coverage, honesty about limits, realistic scope.

## Team
Eyerus Getachew, Betel Abrham, Maria Biruk. Roles: development, research and documentation, design of the PWA and the pitch deck.

## Event
BRUH-Enat Women's Tech Innovation Hackathon 2026 (see `HACKATHON_BRIEF.md`).

---

## 8. References

1. PubMed Central (PMC). (2025). *GBV and associated factors among women in Ethiopia: Systematic review and meta-analysis.* https://pmc.ncbi.nlm.nih.gov/articles/PMC12231912/
2. ResearchGate. (2026). *GBV and Access to Support Services among Women in Ziway, Rural Ethiopia.* https://www.researchgate.net/publication/404017212
3. BMJ Open. (2026). *Beyond initial care: hospital-based health services for women who experienced sexual violence in Ethiopia.* https://bmjopen.bmj.com/content/16/6/e118604
4. UNFPA Ethiopia. (2023). *Hotline service (7711) helping GBV survivors.* https://ethiopia.unfpa.org/en/news/hotline-service-helping-gbv-survivors-seek-legal-aid-protection
5. Ethiopia GBV Working Group (ReliefWeb). (2026). *Response Monitoring Dashboard.* https://response.reliefweb.int/ethiopia/gender-based-violence-aor
6. MoWSA, ENWS, UNFPA & UN Women. (2025/2026). *National SOPs for Shelter Services.* https://africa.unwomen.org/sites/default/files/2026-09/sop_short_version_english_enws_2025_final.pdf
7. Labour Proclamation No. 1156/2019. https://ethiodata.et/wp-content/uploads/2023/01/Ethiopia-Labour-Proclamation-No.-1156_2019.pdf
8. Vodafone Foundation & Hestia. *Bright Sky Documentation.* https://foundation.vodafone.com/focus-areas/harm-and-abuse/bright-sky
9. GRIT (Gender Rights in Tech). *Free GBV Support Tech, South Africa.* https://www.grit-gbv.org/
