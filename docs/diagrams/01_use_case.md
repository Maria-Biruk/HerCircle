# Use case diagrams

Two diagrams: the public app, and the concept demo. Everything in the second diagram is a labelled CONCEPT.

## 1. Public app

```mermaid
flowchart LR
  U(["Woman, girl or helper"])
  PH(["Phone call<br/>(external)"])

  subgraph APP["Her Circle: public app (no account, no incident details, no AI)"]
    direction LR

    subgraph ACC["Access and language"]
      A1(["Open app"])
      A2(["Switch English / አማርኛ"])
      A3(["Use Quick Exit<br/>(on every screen)"])
      A4(["Use cached content offline"])
    end

    subgraph KNOW["Pillar 1: Know my rights"]
      K1(["Read rights and GBV cards<br/>(draft label shown)"])
      K2(["Play audio on tap"])
      K3(["Read audio transcript"])
    end

    subgraph OPT["Pillar 2: Understand my options"]
      O1(["Learn what each support type is:<br/>medical, legal, psychosocial, shelter"])
      O2(["Learn what a One-Stop Center offers"])
      O3(["Read time-sensitive medical information"])
    end

    subgraph FIND["Pillar 3: Find where to go"]
      F1(["Start Guided Support Discovery"])
      F2(["Choose type of help"])
      F3(["Choose region (optional)"])
      F4(["Browse and search directory"])
      F5(["View service card:<br/>source, dates, verification status"])
      F6(["Tap to call<br/>(verified contact only)"])
    end

    subgraph FUTURE["Pillar 4: Build Your Future (ችሎታሽን ገንቢ)"]
      B1(["Choose interest area:<br/>vocational, financial literacy, digital skills"])
      B2(["View resource cards<br/>(no enrollment, no personal data)"])
      B3(["See program details:<br/>provider, eligibility, source"])
    end

    subgraph SAFE["Safety and privacy"]
      S1(["Read privacy and safety guidance"])
      S2(["Report incorrect information<br/>(no personal data)"])
    end
  end

  U --- A1
  U --- A2
  U --- A3
  U --- A4
  U --- K1
  U --- K2
  U --- O1
  U --- O3
  U --- F1
  U --- F4
  U --- B1
  U --- S1
  U --- S2

  K2 -.->|include| K3
  O1 -.->|include| O2
  F1 -.->|include| F2
  F2 -.->|include| F3
  F3 -.->|include| F5
  F4 -.->|include| F5
  F5 -.->|extend: only if verified| F6
  F6 --- PH
  B1 -.->|include| B2
  B2 -.->|include| B3
```

Rules shown by this diagram: Quick Exit is on every screen; tap to call only when the record is verified with a confirmed contact; shelters never show an address; the app never contacts anyone and never asks what happened. Build Your Future shows resource cards only — no enrollment, no personal data collected.

## 2. Concept demo (all CONCEPT, in-memory, not secure, not live)

```mermaid
flowchart LR
  PR(["Provider representative<br/>(demo role)"])
  RV(["Team reviewer<br/>(demo role)"])
  U2(["Woman, girl or helper"])

  subgraph PROV["CONCEPT: provider update"]
    direction LR
    P1(["Open provider demo"])
    P2(["Edit demo organization record<br/>(contact, hours, services)"])
    P3(["Submit update for review"])
  end

  subgraph ADM["CONCEPT: review and approval"]
    direction LR
    R1(["Open review demo"])
    R2(["See pending update<br/>and last-updated date"])
    R3(["Approve or reject update"])
    R4(["See change in demo directory"])
  end

  subgraph USSD["CONCEPT: USSD simulation (fake code *XXX#)"]
    direction LR
    N1(["Open USSD simulation"])
    N2(["Choose numbered menu option"])
    N3(["See short awareness or service text"])
    N4(["Read notice: USSD is not private"])
  end

  PR --- P1
  P1 -.->|include| P2
  P2 -.->|include| P3
  P3 -.->|feeds| R2

  RV --- R1
  R1 -.->|include| R2
  R2 -.->|include| R3
  R3 -.->|include| R4

  U2 --- N1
  N1 -.->|include| N2
  N2 -.->|include| N3
  N1 -.->|include| N4
```

Rules shown by this diagram: demo data comes only from `data/demo/` (fictional); changes live in browser memory and reset on reload; real verification is done by the team outside the app, in the data files.
