# Viva Deck vs Panel Rubric

Deck: [Canva viva deck, FYP1 design](https://www.canva.com/d/qpRYGGDdgCykcNk), 17 slides, plus 2 backup diagram slides after Thank You.
Rubric: WIA3002 Academic Project II, Viva Assessment Form (Panel).

| # | Rubric item (weight) | What the rubric wants for "Exceeds" | Where the deck covers it | Status |
|---|---|---|---|---|
| 1 | Fulfilment of objectives (3%) | All objectives fulfilled | Slide 3: all five objectives with status. Objective 5 is honestly marked "partly": tested with 9 autistic teenagers, caregiver testing is future work | Covered. The panel may ask about objective 5 |
| 2 | Fulfilment of requirements (3%) | Requirements testable, with a source, linked to use cases, justified | Slide 5 (bottom line): 64 FRs and 21 NFRs, each linked to a module and a use case (e.g. UC10.1 → FR40), with its source and an acceptance check. Slide 11 names NFR3, NFR5 and NFR6. Slide 12: system tests traced to FRs | Covered (added this round) |
| 3 | Design and technical implementation (20%) | High-level explanation of the design methodology. Well-built modules. Add-on value | Slide 4: methodology (user-centred design, Agile, 5 sprints). Slides 6 and 7: tools and the use case diagram. Sequence and class diagrams are kept as backup slides 18 and 19 for questions, because they are too small to read in a recording. Slides 9–10: algorithms (Thompson sampling, TF-IDF, collaborative filtering, MMR, Gemini with guardrails) as add-on value | Covered (methodology slide added this round) |
| 4 | System complexity, UI, UX (13%) | In-depth complexity. Appealing UI with logical flow. Innovative compared with conventional apps | Slides 8–10: my three new modules (Community Hub, AI Adaptive Settings, Book Recommendations), each with real app screenshots next to the explanation. Slide 11: sensory-safe design and how it differs from Audible or Libby. The demo video shows the flow | Covered. Show the flow clearly in the demo |
| 5 | Error-free and error handling (3%) | No errors. Exceptional error handling | Slide 12: error cases tested (Gemini down, new child with no history, wrong invite code). Slide 11: clear error messages and Gemini fallbacks | Covered |
| 6 | Testing techniques (3%) | Adequate test cases and correct techniques, plus successful UAT | Slide 12: unit and feature tests (PHPUnit), widget tests (Flutter), black-box system tests traced to FRs. Slide 13: UAT with 9 autistic teenagers | Covered (technique names added this round) |
| 7 | Stakeholder collaboration (5%) | Continuous stakeholder involvement up to UAT and deployment. Stakeholder feedback on limitations and future work | Slide 14: pondok (UAT), Dr. Wong Yiing Siing (Music Department, collaboration letter), 89 survey respondents, supervisor. What they told us and what changed. Slide 15: future work that came from it | Covered (new slide this round). Also check that the logbook shows at least one collaboration activity |
| 9 | Presentation skills (5%) | Well organised, logical flow | Order: problem → objectives → method → requirements and design → features → testing → stakeholders → conclusion. The script in `Viva_Script_and_Demo_Guide.md` follows this order | Depends on your delivery |
| 10 | Problem solving, Q&A (5%) | Anticipates questions. Answers with confidence | See "Likely questions" in `Viva_Script_and_Demo_Guide.md` | Practise the answers |

## Gaps fixed this round
- No methodology slide → added Slide 4.
- Requirements were not shown → added a requirements line on Slide 5 and NFR examples on Slide 11.
- No stakeholder slide (the collaboration letter slide had been replaced) → added Slide 14.
- Testing techniques were not named → Slide 12 now says unit, feature, widget and black-box system tests.
- The sensory-safe design was missing from this deck → added Slide 11.

## Still worth checking yourself
- The collaboration letter. If the panel wants to see it, it is in your FYP1 deck and in e-Supervision.
- The logbook: rubric item 7 asks for at least one collaboration activity to be recorded.
- Objective 5 is only partly met. Be ready to explain why: there was no time in this semester for caregiver testing, so it is future work, and the teenager group was small.

## Changes in the latest round
- Screenshots now sit next to each module explanation (Community Hub, Smart Tips, Recommendations). The separate "Inside the App" slide is gone.
- Sequence and class diagrams moved to backup slides after Thank You.
- No semicolons left on any slide.
- Caregiver testing is now described as future work on slides 3, 13, 14 and 15, not as a next step this semester.
- Module ownership now matches Yi Xu's split: M11 Accounts and Onboarding is hers, so the Accounts and Paige slide was removed and "My 4 new modules" is now "My 3 new modules". Module names now match her slide.

## Use case diagram simplified (slide 7)

- Now shows only my modules M10, M12 and M13. M11 Accounts and Onboarding is Yi Xu's, so it is left out of my slide.
- One "Registered User" actor holds the shared use cases. Caregiver and Independent User inherit from it (generalisation), so their lines are not drawn twice.
- The Child and the Independent User connect only to the listening use cases (UC12.1, UC13.1, UC13.3).
- Connecting lines: 37 down to 17. Files: `diagrams/usecase_simplified.drawio` and `.png`.
- The FYP 2 report (Figure 7.2) now uses the same simpler style. It keeps M11, because the report still describes UC11.1 to UC11.5. The actor table adds "Registered user".

