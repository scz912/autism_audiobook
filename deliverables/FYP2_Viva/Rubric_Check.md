# Viva Deck vs Panel Rubric

Deck: [Canva viva deck, FYP1 design](https://www.canva.com/d/qpRYGGDdgCykcNk), 21 slides.
Rubric: WIA3002 Academic Project II, Viva Assessment Form (Panel).

| # | Rubric item (weight) | What the rubric wants for "Exceeds" | Where the deck covers it | Status |
|---|---|---|---|---|
| 1 | Fulfilment of objectives (3%) | All objectives fulfilled | Slide 3: all five objectives with status. Objective 5 is honestly marked "partly" (caregiver study still to do) | Covered. The panel may ask about objective 5 |
| 2 | Fulfilment of requirements (3%) | Requirements testable, with a source, linked to use cases, justified | Slide 5 (bottom line): 64 FRs and 21 NFRs, each linked to a module and a use case (e.g. UC10.1 → FR40), with its source and an acceptance check. Slide 12 names NFR3, NFR5 and NFR6. Slide 16: system tests traced to FRs | Covered (added this round) |
| 3 | Design and technical implementation (20%) | High-level explanation of the design methodology; well-built modules; add-on value | Slide 4: methodology (user-centred design, Agile, 5 sprints). Slides 6, 7, 14, 15: tools, use case, sequence and class diagrams. Slides 10–11: algorithms (Thompson sampling, TF-IDF, collaborative filtering, MMR, Gemini with guardrails) as add-on value | Covered (methodology slide added this round) |
| 4 | System complexity, UI, UX (13%) | In-depth complexity; appealing UI with logical flow; innovative compared with conventional apps | Slides 8–11: four modules and how they work. Slide 12: sensory-safe design and how it differs from Audible or Libby. Slide 13: real screens. The demo video shows the flow | Covered. Show the flow clearly in the demo |
| 5 | Error-free and error handling (3%) | No errors; exceptional error handling | Slide 16: error cases tested (Gemini down, new child with no history, wrong invite code). Slide 12: clear error messages and Gemini fallbacks | Covered |
| 6 | Testing techniques (3%) | Adequate test cases and correct techniques, plus successful UAT | Slide 16: unit and feature tests (PHPUnit), widget tests (Flutter), black-box system tests traced to FRs. Slide 17: UAT with 9 autistic teenagers | Covered (technique names added this round) |
| 7 | Stakeholder collaboration (5%) | Continuous stakeholder involvement up to UAT and deployment; stakeholder feedback on limitations and future work | Slide 18: pondok (UAT), Dr. Wong Yiing Siing (Music Department, collaboration letter), 89 survey respondents, supervisor; what they told us and what changed. Slide 19: future work that came from it | Covered (new slide this round). Also check that the logbook shows at least one collaboration activity |
| 9 | Presentation skills (5%) | Well organised, logical flow | Order: problem → objectives → method → requirements and design → features → testing → stakeholders → conclusion. The script in `Viva_Script_and_Demo_Guide.md` follows this order | Depends on your delivery |
| 10 | Problem solving, Q&A (5%) | Anticipates questions; answers with confidence | See "Likely questions" in `Viva_Script_and_Demo_Guide.md` | Practise the answers |

## Gaps fixed this round
- No methodology slide → added Slide 4.
- Requirements were not shown → added a requirements line on Slide 5 and NFR examples on Slide 12.
- No stakeholder slide (the collaboration letter slide had been replaced) → added Slide 18.
- Testing techniques were not named → Slide 16 now says unit, feature, widget and black-box system tests.
- Accounts and Paige tours, and the sensory-safe design, were missing from this deck → added Slides 9 and 12.

## Still worth checking yourself
- The collaboration letter. If the panel wants to see it, it is in your FYP1 deck and in e-Supervision.
- The logbook: rubric item 7 asks for at least one collaboration activity to be recorded.
- Objective 5 is only partly met. Be ready to explain why (it was a small group, and no caregiver study has been done yet) and what comes next.
