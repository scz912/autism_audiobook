# Non-Functional Requirements (FYP 2 report, Table 7.6)

NFR1 to NFR15 come from AP1 and are shared by both subtitles. NFR16 to NFR21 were added in AP2.

| ID | Category | Non-functional requirement | Added | Mainly about |
|---|---|---|---|---|
| NFR1 | Usability | The Child Interface shall use large buttons, simple icons and a calm colour palette, with few interactive elements per screen. | AP1 | Whole system (both) |
| NFR2 | Usability | The caregiver shall be able to create a child profile and assign content in three or fewer steps from the dashboard. | AP1 | Whole system (both) |
| NFR3 | Accessibility | The system shall support adjustable text size and large touch targets (minimum 48 x 48 dp). | AP1 | Whole system (both) |
| NFR4 | Accessibility | The system shall provide word-by-word read-along highlighting that advances with the spoken audio. | AP1 | Whole system (both) |
| NFR5 | Sensory safety | All playback shall begin with a fade-in of at least 300 ms and end with a fade-out, with no jump above the volume ceiling. | AP1 | Whole system (both) |
| NFR6 | Sensory safety | Visual transitions between pages shall use slow fades rather than sudden cuts, and moving text shall stop when reduced motion is on. | AP1 | Whole system (both) |
| NFR7 | Performance | Audio playback shall begin within 2 seconds of the play action on a mid-range phone with a stable network (saved clips). | AP1 | Whole system (both) |
| NFR8 | Performance | Speed and volume adjustments shall apply within 250 ms without audible artefacts. | AP1 | Whole system (both) |
| NFR9 | Reliability | The system shall recover from network drops without abrupt audio. | AP1 | Whole system (both) |
| NFR10 | Security | PINs shall be stored hashed; the PIN shall be required to enter and exit Child Mode. | AP1 | Whole system (both) |
| NFR11 | Security | AI-generated content shall stay private to the caregiver until they choose to use or share it. | AP1 | Whole system (both) |
| NFR12 | Portability | The system shall be built from a single Flutter codebase; the AP2 release targets Android. | AP1 | Whole system (both) |
| NFR13 | Maintainability | The code shall be organised by module, and each new module shall have automated tests. | AP1 | Whole system (both) |
| NFR14 | Localisation | The interface shall be available in English and Malay. | AP1 | Whole system (both) |
| NFR15 | Privacy | No personally identifiable information about the child shall be sent to external AI services. | AP1 | Whole system (both) |
| NFR16 | Privacy | Community content shall be visible only to signed-in members; books are private by default and shared only on purpose. | AP2 | M10 Community Hub (Soh) |
| NFR17 | Privacy | Music taste shall store only genre counts per day, never song titles or listening history, and only after the user allows access. | AP2 | M8 music taste (Yi Xu) |
| NFR18 | Reliability | Every AI step (story, picture, narration, tip review) shall have a fallback so the app keeps working when Gemini is unavailable. | AP2 | M4, M8, M12 AI steps (both) |
| NFR19 | Explainability | Every smart tip and every recommendation shall show a short reason in the user's language. | AP2 | M12, M13 (Soh) |
| NFR20 | Performance | Recommendations and smart tips shall be computed on the server without an external machine-learning service and returned within about 2 seconds. | AP2 | M12, M13 (Soh) |
| NFR21 | Availability | The backend shall be deployed on a cloud host with HTTPS so the app works outside the developer's network. | AP2 | Deployment (both) |

## Why 21 and not 15

- NFR1 to NFR15 are the AP1 list that both of us share. NFR12 and NFR13 were updated in AP2 (Android release, tests for every new module).
- NFR16 to NFR21 were added in AP2 because the new modules needed them: community privacy (M10), music taste privacy (M8), a fallback for every AI step, a reason with every tip and pick (M12, M13), speed of tips and picks, and cloud deployment.
- Since we built one system, it is best if both reports use the same list. NFR17 is about Yi Xu's music taste feature and NFR18 and NFR21 cover his modules too, so he could add NFR16 to NFR21 to his report.
