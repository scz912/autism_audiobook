# Viva 1 Feedback: Has It Been Addressed?

Checked against the FYP 2 report (104 pages) and the Canva viva deck, 1 January 2027.

Status: **Done** = addressed with evidence. **Partly** = started, gap remains. **Not yet** = nothing in the report or slides.

## Panel 1: Dr. Chiam Yin Kia

| # | Comment | Status | Where it is addressed now | What is still missing |
|---|---|---|---|---|
| 1 | Scope too small, add complexity such as inviting friends or a buddy, and choosing whether to share. Most AI modules were done by the other member | **Done** | M10 Community Hub: invite codes, friend requests, chat, members-only feed, books private by default and shared only on purpose, save a private copy (FR40 to FR45, Section 8.5.2). M12 AI Adaptive Settings is now your AI module: rules, Thompson sampling, Gemini review with guardrails (Section 8.5.4). M13 hybrid recommender: TF-IDF, collaborative filtering, popularity, MMR (Section 8.5.5). You now own 7 of the 13 modules | Nothing. Say in the viva that M10 is what the panel asked for, and that M12 and M13 are your own AI and algorithm work |
| 2 | NFRs must be testable and measurable | **Done** | NFR3 (48 dp), NFR5 (300 ms fade), NFR7 (2 s), NFR8 (250 ms), NFR20 (about 2 s) have numbers. Table 9.12 checks 12 NFRs with a named test and a result | All 21 NFRs are now measured in Table 9.12 (16 met, 5 partly met, each gap explained), using Yi Xu's NFR test report |
| 3 | Objective 3: how to evaluate effectiveness? | **Done** | Common objective 3 reworded to "evaluate the usability and acceptance" (Section 2.6 says why). Table 10.1 marks it "Partly achieved" honestly | Nothing in the wording. Be ready to say why "effectiveness" was dropped |
| 4 | Sub-objectives should be tested by the children too | **Partly** | UAT with 9 autistic teenagers at the pondok. Tasks 1, 2 and 5 cover the player, read-along, settings, navigation and Today's pick (M13). Table 10.1 now points to these tasks | Your M10 and M12 are caregiver features, so no child tested them, but the ustaz (a caregiver) rated the caregiver side: 16 of 18 statements agreed, neutral on smart tips and uploading (Section 9.7). The UAT results (Tables 9.9 and 9.10, Sections 9.6.4 and 9.6.5) are now filled in from the shared results sheet |
| 5 | Copyright of materials used in the app | **Not yet** | Only the Al-Quran pack (Yi Xu's M9) shows sources and licences | No section says where the 15 default storybooks, their pictures (Gemini), the narration (Gemini TTS) and the background music come from, or who owns them |
| 6 | Methodology: sprint duration not explained, timeline not arranged by sprint | **Done** | "Two-week sprints" in Sections 2.5 and 5. Table 2.2 lists Sprints 1 to 5 with dates and work. Figure 2.2 is the sprint timeline | Small: Sprint 4 is 3 weeks and there is a gap from 28 Sep to 25 Oct. Add one line saying why (for example the mid-semester break) |
| 7 | Diagrams: only 3 sequence diagrams, 1 activity diagram | **Done** | 15 sequence diagrams (11 from AP1, 4 new), 2 activity, 3 class, 3 ERDs, 2 use case, component, deployment, HTA and the work breakdown | Nothing |
| 8 | Implementation shown was only M2, M3, M7 | **Done** | Section 8.5 now covers M10, M12 and M13 in detail, plus M1 | Nothing |

## Panel 2: Dr. Nur Nasuha Binti Mohd Daud

| # | Comment | Status | Where it is addressed now | What is still missing |
|---|---|---|---|---|
| 1 | How will you prove effectiveness? Use other quality words if it cannot be proven in time | **Done** | Same fix as Panel 1 item 3: "usability and acceptance" | Nothing |
| 2 | Scope too small for each student, add community or sharing between caregivers | **Done** | M10 Community Hub is exactly this | Nothing |
| 3 | No label for each diagram or figure on the slides | **Partly** | Screenshots on slide 8 are labelled (Feed, Friends, Chat). Each diagram slide has a title | Diagrams on slides 7, 18 and 19 have no "Figure" caption under them. Other screenshots and the UAT photo need a check too |
| 4 | Diagrams must match the requirements. It looks like the system was built first and the requirements written later, so the FRs are too few | **Partly** | 64 FRs (was 27). Table 7.3 links every AP2 use case to its FRs. Every AP2 FR names its module and owner, and has an acceptance check in Chapter 9 | The WBS names UC13.1 "Rate books from listening" but the use case diagram says "Finish or stop a book". Check that every use case in Figures 7.1 and 7.2 appears in Table 7.3 with the same name. Say in the viva where each FR came from (literature, survey, AP1 viva, supervisor) |
| 5 | Explain clearly and technically how AI is used | **Done** | Section 8.5.4 (M12, steps 1 to 5: signals, rules, Thompson sampling, Gemini review with guardrails, user decides). Table 8.1 lists the Gemini models (text, image, TTS). NFR15 and NFR18: no child data to AI, fallback for every AI step. Slide 9 | Nothing. Practise explaining the Gemini request and the guardrails in 30 seconds |

## Still to do before submission (Sunday 3 January)

1. **Fill in the UAT results** in the report: Tables 9.9 and 9.10, Sections 9.6.4 and 9.6.5, the participant line in 9.6.2 and the abstract sentence. Use the Google Sheet of observations. This is the biggest gap.
2. **Add a short copyright paragraph**: where the default books, pictures, narration and music come from, and that users must only upload material they have the right to use.
3. **Make NFR1 and NFR9 measurable** and add the missing NFRs to Table 9.12 (or mark them "checked by review").
4. **Add figure captions** on the diagram slides (7, 18, 19) and check the other images.
5. Remove the other placeholders: cover semester, manual re-run note (9.4), NFR20 timing, user manual link, ethics paragraph.

## Fixed in this check

- Subtitle objective 4 no longer lists "personal accounts with a guided tour" (that is M11, Yi Xu's).
- Table 10.1 no longer credits you with M5 or M11, and now points to the UAT tasks done by the teenagers.

## Update 2 January 2027

- Testing is now the same in both reports: 222 automated tests (108 backend, 114 frontend), 21 NFRs measured, the UAT counts from the shared results sheet, and the caregiver Part C form. The SUS was dropped.
