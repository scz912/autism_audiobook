# FYP2 Viva: Slide Script and Demo Video Guide

Soh Chang Zheng (23004994) · Audiobook for Autism: Visual Playlist

Submission deadline: **Sunday 3 January 2027, 11:59 PM** (e-Supervision)

**Viva: Thursday 7 January 2027. Go in with Yi Xu at 11:30 am (Malaysia time)**
- Your own slot is 12:00 pm to 12:30 pm, but Yi Xu's slot (11:30 am to 12:00 pm) comes first, and the email says partners come together at the first partner's slot. So the joint session most likely runs 11:30 am to 12:30 pm.
- Venue: Cynex Room 1, FSKTM, Universiti Malaya. Be ready by **11:25 am** (5 minutes before Yi Xu's slot). Aim to arrive by 11:15.
- Supervisor: Dr. Nazean Jomhari
- Panel 1: Dr. Chiam Yin Kia
- Panel 2: Dr. Nur Nasuha Binti Mohd Daud (organiser, reply to her if the slot does not suit you)
- Backup panel: Dr. Nurbaini Binti Zainodin @ Zainuddin (only if Dr. Nasuha is on leave)
- If unsure, ask Dr. Nasuha whether the joint session runs the full hour (11:30 to 12:30) or only Yi Xu's 30 minutes.

Countdown:

| Date | What |
|---|---|
| Sat 2 Jan | Record the slide talk and the demo. Fill in the AI usage log and logbook |
| Sun 3 Jan, before 11:59 PM | Upload everything to e-Supervision |
| Mon 4 to Wed 6 Jan | Practise the Q&A below out loud with Yi Xu. Agree who answers questions on how your modules connect (for example M5 Player with M12 and M13, and M11 accounts with M10) and the overall design |
| Wed 6 Jan night | Charge phone and laptop, check the Railway server is up, log in the demo accounts |
| Thu 7 Jan, 11:15 am | Arrive at Cynex Room 1 with Yi Xu |

Upload checklist:
- [ ] Slides (Canva link set to "Anyone with the link can view", or a PDF)
- [ ] Recorded slide presentation (5 minutes max)
- [ ] Recorded demo video (5 minutes max)
- [ ] AI Usage Log (follow the new guideline)
- [ ] Logbook entries in e-Supervision
- [ ] Collaboration approval in e-Supervision
- [ ] Open every link in a private (incognito) window to check it really opens

---

## Part 1: Slide presentation script (about 5 minutes)

Slides: [Canva viva deck](https://www.canva.com/d/qpRYGGDdgCykcNk), 17 slides, plus 2 backup slides after Thank You (sequence and class diagrams, only if the panel asks). About 700 words, around 4 min 45 s at a calm pace. If you run over, skip the lines marked *(optional)*.

**Slide 1: Title** (10 s)
> Assalamualaikum and good day. My name is Soh Chang Zheng. My project is Audiobook for Autism, and my subtitle is Visual Playlist. My supervisor is Dr. Nazean Jomhari, and my teammate Tiew Yi Xu works on Composing the Song.

**Slide 2: Problem Statement** (20 s)
> Autistic children can get overwhelmed by sudden sounds, fast narration and busy screens. Apps like Audible and Libby mostly just let you change the speed, with no calm visuals or caregiver control. Settings never adapt to the child, and families have no safe place to share stories.

**Slide 3: Subtitle Objectives and Status** (20 s)
> My subtitle has four objectives. The first two were done in AP1. This semester I finished the sensory-friendly app, and the fourth objective was added for the new smart tips, recommendations and community hub. For the common objective on evaluation, nine autistic teenagers and one caregiver tested the app.

**Slide 4: Methodology** (20 s)
> We followed user-centred design with Agile. Requirements came from the literature, an app review, a survey of 89 users and our AP1 viva. Then we designed the UI and UML diagrams, built the system in five two-week sprints, and tested and improved it.

**Slide 5: 13 Modules, One App** (25 s)
> The system has 13 modules, and seven are mine. From AP1, login and guardian PIN, child profiles, the content library and listening insights. In AP2 I added the community hub, AI adaptive settings, which we call smart tips, and book recommendations. Yi Xu built the other six. There are 64 functional and 21 non-functional requirements, each linked to a module and a use case so it can be tested.

**Slide 6: Technical Tools** (15 s)
> The app is built in Flutter. It talks to a Laravel API with 90 endpoints running on Railway, the data is in MySQL, and we use Gemini for stories, pictures, narration and the wording of the smart tips.

**Slide 7: Use Case Diagram** (10 s)
> This is the use case diagram for my seven modules. The caregiver is the main actor. A member is a caregiver who has started a community or joined one with a code. The child listens and opens today's pick, and Gemini helps word the smart tips.

**Slide 8: Community Hub** (25 s)
> Each caregiver can start their own private community, for example for a support group or a class, and other families can only get in with an invite code. Inside, they add friends, chat and share books to the feed. Other families can react, comment and save a private copy. Books stay private unless you share them. These are the feed, friends and chat screens.

**Slide 9: AI Smart Tips** (30 s)
> Smart tips suggest better settings for each child. After every book, the app saves simple signals, like going back a page or pausing a lot. Rules look at the last 30 days, and a Thompson sampling learner ranks the tips by what caregivers accept and what really helped. Gemini only words at most three tips. It can't change values, and nothing changes until the caregiver taps Apply.

**Slide 10: Book Recommendations** (25 s)
> For recommendations, a finished book counts as liked and a book stopped early as not liked. The recommender uses TF-IDF for similar books, collaborative filtering for books that similar children liked, and popular books for new children. It adjusts for mood, level, age and music taste, and every pick comes with a reason.

**Slide 11: Sensory-Safe Design** (15 s)
> The design rules from the literature are built in: gentle sound fades, one calm picture per page, large buttons, reduced motion and clear error messages.

**Slide 12: Testing** (20 s)
> For testing, we have 115 backend and 117 Flutter tests, 232 in total, and all of them pass. I also ran 18 black-box system tests traced to the requirements. All 21 non-functional requirements were measured: sixteen are met and five are partly met.

**Slide 13: User Testing** (25 s)
> We tested with nine autistic teenagers at a pondok in Nilai. Eight answered our questions and one was observed only. No one showed discomfort with the music, and all eight liked the app. The weak point was ease of use, since most needed some help with the buttons. The ustaz agreed with 16 of our 18 caregiver statements and suggested a simpler interface.

**Slide 14: Stakeholder Collaboration** (20 s)
> We worked with the pondok, Dr. Wong Yiing Siing from the Music Department, our 89 survey respondents and our supervisor. *(optional)* For example, the testing day needed the app to work outside campus, so we moved the backend to the cloud.

**Slide 15: Conclusion and Future Work** (15 s)
> To sum up, all 13 modules are built and running, all 232 automated tests pass, and real users have tried the app. Next, we'd like to run a usability study with more parents, make the child screens simpler, add a teacher account for centres, and release the app on Google Play.

**Slide 16: References** (3 s)
> These are the main references.

**Slide 17: Thank You** (2 s)
> Thank you for listening.

### Recording tips (slides)
- Use **Canva's built-in recorder**: Present, then Present and record. It records your voice, your camera (optional) and the slides together, then gives you a link or an MP4.
- Or use **PowerPoint Record**, **OBS Studio**, or **Zoom** (start a meeting alone, share the slides and record).
- Use earphones with a mic in a quiet room. Keep it under 5:00 and aim for about 4:45.
- Don't read word for word. Look at the script, then say it in your own way. Small pauses are fine.

---

## Part 2: Demo video (5 minutes max)

### Before you record
1. **Prepare the data the day before.** Smart tips and recommendations only appear after some listening:
   - One **caregiver account** (for example "Demo Parent") with a child "Adam" who has finished 4 or more books.
   - Let Adam go back a page and pause a lot in a few books, so a **"slower reading speed" tip** shows up.
   - A **second account** (for example "Demo Family 2") that is already a friend, with one post in the hub.
   - One short text story ready to paste for the upload step.
   - Check the Railway server is up and pictures load.
2. **Phone setup:** Do Not Disturb on, full battery, Wi-Fi on, other apps closed. Media volume around 50%.
3. **How to record the phone screen:**
   - **Easiest:** Android Screen Recorder (quick settings, Screen recorder, turn on "Media sound" and "Microphone"). You can talk while you tap.
   - **Better quality:** connect the phone to the laptop with **scrcpy** (free) and record the laptop with **OBS Studio**.
4. Practise the plan below once. If you make a mistake, keep going and cut it later in **CapCut** or **Canva video**.

### Demo plan (about 4 min 50 s)

| Time | What to show | What to say |
|---|---|---|
| 0:00–0:15 | App icon, welcome screen, language choice | "This is our app on an Android phone. It works in English and Malay. I'll show the seven modules I built." |
| 0:15–0:35 | **M1** Sign in with name and 4-digit PIN (Demo Parent) | "Login only needs a name and a 4-digit PIN. The same PIN is the guardian PIN for Child Mode." |
| 0:35–1:05 | **M2** Profiles, open Adam, settings: voice, reading speed, text size, read-along, reduced animations | "Each child has their own profile and settings, so the app fits that child." |
| 1:05–1:40 | **M3** Content library: search or filter, open a book, edit a page, then the upload screen with a pasted text story | "All books sit in a private library. I can search, edit a page, or upload my own story as text or audio. Books are private unless I share them." |
| 1:40–2:10 | Child Mode with PIN, pick a mood, **Today's pick (M13)**, play a few seconds of a book | "In Child Mode the child picks a mood and gets Today's pick. While the child listens, the app saves simple signals for smart tips." |
| 2:10–2:20 | Exit Child Mode, type a **wrong PIN** (error), then the right PIN | "The child can't leave without the PIN, and a wrong PIN shows a clear message." |
| 2:20–2:40 | **M7** Insights: minutes, sessions, mood trend, recent activity | "Insights show how Adam has been listening." |
| 2:40–3:15 | **M12** Smart tips: read one tip's reason and its "helped" count, then tap Apply and show the setting changed | "This tip comes from Adam's listening. It says why, and how often this kind of tip helped. Nothing changes until I tap Apply." |
| 3:15–3:35 | **M13** Recommended for you, point at the reasons | "Every recommendation has a reason, like children who liked this book also liked that one." |
| 3:35–4:35 | **M10** Community: tap the community name to show it is your own private community, create an invite code, share a book to the feed, switch to the second account (already in the community), react, **Save to my library**, open a chat with a shared book. Try a wrong invite code once | "Each family starts its own private community and lets others in with a code. Saving makes a private copy, so the original stays the same. A wrong invite code is rejected." |
| 4:35–4:50 | Back to home | "That's my part of the app. Thank you for watching." |

For a more detailed M12 and M13 demo (about 2 min 15 s, with data setup), see **Demo_Script_M12_M13.md**.

### Demo tips
- **Spend the most time on M10, M12 and M13**, since those are your new AP2 modules and the rubric gives most marks to design, technical work and UI/UX.
- M5 (the player) and M11 (accounts and Paige) are Yi Xu's. Only pass through them as part of the flow and don't present them as yours.
- Show **at least one error case** (wrong PIN or wrong invite code). There are marks for error handling.
- Tap slowly and hold each important screen for 2 to 3 seconds.
- If something loads slowly, don't wait on camera. Cut it later.
- Add short captions in CapCut (for example "M12 Smart tips") if you don't want to talk the whole time.
- Export as **MP4, 1080p**, check it's under 5:00, upload to Google Drive, set to "Anyone with the link can view", and test the link in incognito.

### During the face-to-face viva (30 min)
- Bring: phone (charged, app installed, demo accounts logged in), laptop with the slides PDF and the demo video offline, charger, HDMI or USB-C adapter, a printed copy of the report for your own reference.
- You go in together with Yi Xu at 11:30 am. Plan on about 5 minutes for your part of the talk or demo, then questions. Let the panel lead.
- If a live step fails (slow Wi-Fi or Gemini), say so calmly, then play that part of the demo video.
- Be ready to show real evidence: test results (115 backend, 117 frontend, 232 in total, 18 system tests, 21 NFRs measured), the UAT photo (faces blurred), and the collaboration letter from Dr. Wong Yiing Siing.
- Know your module split by heart: M1, M2, M3, M7 from AP1, and M10, M12, M13 in AP2. Yi Xu has M4, M5, M6, M8, M9 and M11.
- Bring the phone charged, with the demo accounts logged in, plus a backup (the recorded demo video on your laptop) in case the Wi-Fi is bad.
- Questions you may get, so prepare short answers:
  - "Why Thompson sampling, and not just Gemini?" → It learns from very little data, explains itself, and Gemini can't change values (safety).
  - "How do you know a tip helped?" → Wellbeing score (finish rate and less struggle) is compared before and after 3 more sessions.
  - "What if Gemini is down?" → Every AI step has a fallback. The tips still show in the learned order.
  - "How is children's privacy protected?" → Books are private by default, the hub is members only, no names are sent to AI, and music taste keeps only genre counts.
  - "Why four subtitle objectives when FYP 1 had three?" → The fourth was added in AP2 because the panel asked for more scope. The community hub, smart tips and recommendations needed their own objective. The three common objectives are the same, and number 3 now says "usability and acceptance" instead of "effectiveness".
  - "What did the UAT show?" → 9 teenagers. 8 answered every question (P1 to P8), and P9 has high support needs so he was observed only. No signs of discomfort with the music for anyone. All 8 liked the app and rated the Al-Quran happy. Ease of use was the weakest part (mascot and buttons mostly "okay", about 5 helps each, mostly piano keys and replay). These come from the videos, watched with sound, in the shared results sheet.
  - "Can anyone just join the community?" → No. There is no single open community. Each caregiver starts their own private community and becomes its owner, and other families can only get in with a one-time invite code from a member. A family can be in more than one community and switches at the top of the Community tab. The server checks the community on every request, so posts, people and shared books never leak between communities. We changed this after testing, when we saw that the old Join button put every new user into one shared hub.
  - "How did you evaluate the caregiver side?" → The ustaz, who cares for the teenagers every day, filled in our caregiver form: 18 statements from 1 to 5 and 5 open questions. He agreed with 16 of 18 (median 5). He gave 3 to smart tips and insights and 3 to uploading a book, because it was his first visit and smart tips need several sessions to appear. He said the community hub was least useful so far because he had not used it with other caregivers yet, and he suggested a simpler interface.
  - "Is one person enough?" → No. It shows a real caregiver could use the caregiver side and found it suitable, but it is one teacher, not a parent. A study with five or more parents is planned (Section 9.7).
