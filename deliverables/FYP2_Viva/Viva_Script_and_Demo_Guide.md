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

Slides: [Canva viva deck, FYP1 design](https://www.canva.com/d/qpRYGGDdgCykcNk), 17 slides, plus 2 backup slides after Thank You (sequence and class diagrams, only if the panel asks). About 700 words, roughly 4 min 50 s at a calm speed. If you run over, skip the lines marked *(optional)*.

**Slide 1: Title** (10 s)
> Assalamualaikum and good day. I am Soh Chang Zheng. My project is Audiobook for Autism, subtitle Visual Playlist, supervised by Dr. Nazean Jomhari. My teammate Tiew Yi Xu works on Composing the Song.

**Slide 2: Problem Statement** (20 s)
> Sudden sounds, fast narration and busy screens can overload autistic children. Audible and Libby only let you change the speed, with no calm visuals or caregiver control. Settings never adapt to the child, the right book is hard to find, and families have no safe place to share stories.

**Slide 3: Objectives and Status** (20 s)
> We have five objectives. The first two were done in AP1. This semester I built the sensory-safe app and added smart tips, book recommendations and a community hub. The last objective is done with a small group: nine autistic teenagers tested the child side, and one caregiver, the ustaz who looks after them, tested the caregiver side.

**Slide 4: Methodology** (20 s)
> We used user-centred design with Agile. Requirements came from the literature, an app review, a survey of 89 users and the AP1 viva. We designed the UI rules and UML diagrams, then built the system in five sprints, tested it, and improved it from the feedback.

**Slide 5: 13 Modules, One App** (20 s)
> The system has 13 modules: seven from AP1 and six new ones. I built seven of them. From AP1, login and guardian PIN, child profiles and settings, the content library, and listening insights. In AP2, three new modules: the community hub, AI adaptive settings, which we call smart tips, and book recommendations. My teammate built the other six. There are 64 functional and 21 non-functional requirements. Each one links to a module and a use case, and has an acceptance check, so it can be tested.

**Slide 6: Technical Tools** (15 s)
> The app is built with Flutter. It talks to a Laravel API with 90 endpoints on Railway, stores data in MySQL, and uses Gemini for stories, pictures, narration and the wording of smart tips.

**Slide 7: Use Case Diagram** (10 s)
> This use case diagram shows the seven modules I built. The caregiver is the main actor. A member, which is a caregiver who joined the community, uses the community hub. The child listens and opens today's pick, and Gemini AI helps write the smart tips.

**Slide 8: Community Hub** (25 s)
> The community hub is a members-only space. A caregiver joins with an invite code, adds friends, chats, and shares a book to the feed. Others can react, comment and save a private copy. Books are private by default, and three rules decide who can see, open and edit each book. Here you can see the feed, friends and chat screens.

**Slide 9: AI Smart Tips** (30 s)
> Smart tips suggest better settings for each child. The player saves simple signals after each book. Rules look at the last 30 days. Guardrails keep every value safe. A Thompson sampling learner ranks the tips by what caregivers accept and what really helped. Gemini words at most three tips but cannot change values, and nothing changes until the caregiver taps Apply, as in this tip card.

**Slide 10: Book Recommendations** (25 s)
> The recommender treats a finished book as liked and a book stopped early as not liked. It finds similar books with TF-IDF, books that children with the same taste liked, and popular books for a new child. It fits today's mood, level, age and music taste, keeps the list varied, and explains every pick, as you can see on Insights and in Today's pick.

**Slide 11: Sensory-Safe Design** (15 s)
> The design rules from the literature are built in: gentle sound fades, one calm picture per page, large buttons and reduced motion, and clear error messages. They are checked as requirements.

**Slide 12: Testing** (20 s)
> We have 108 backend unit and feature tests with 798 assertions, and 101 Flutter widget tests, all passing. I also ran 18 black-box system tests traced to the requirements on the live server, including error cases like Gemini being down.

**Slide 13: User Testing** (20 s)
> We tested with nine autistic teenagers at a pondok in Nilai. Most stayed calm, one covered his forehead during a story, piano was the favourite for all three who tried it, and four accepted the Al-Quran audio. The ustaz then tried the caregiver features and answered our questionnaire. He rated every feature easy or useful, and his SUS score was 100. That is only one person, so we still plan a bigger study with parents.

**Slide 14: Stakeholder Collaboration** (20 s)
> We worked with the pondok, with Dr. Wong Yiing Siing from the Music Department, with our 89 survey respondents, and with our supervisor. Their feedback shaped the work: for example, the session needed a real server, so we deployed to the cloud.

**Slide 15: Conclusion and Future Work** (15 s)
> To conclude, all 13 modules are built and running, all 209 automated tests pass, and real users have tried the app. For future work, we plan a usability study with more parents, a teacher account for centres, and a Google Play release.

**Slide 16: References** (3 s)
> These are the main references.

**Slide 17: Thank You** (2 s)
> Thank you.

### Recording tips (slides)
- Use **Canva's built-in recorder**: Present → Present and record. It records your voice, your camera (optional) and the slides together, then gives you a link or an MP4 download.
- Or use **Microsoft PowerPoint → Record**, **OBS Studio**, or **Zoom** (start a meeting alone, share the slides, and record).
- Use earphones with a mic, record in a quiet room, and keep the video under 5:00. Aim for 4:45.
- Don't read word by word. Glance at the script, then speak to the camera. Small pauses are fine.

---

## Part 2: Demo video (5 minutes max)

### Before you record
1. **Prepare the data.** Smart tips and recommendations only show after some listening, so prepare it the day before:
   - One **caregiver account** (for example "Demo Parent") with one child, "Adam", who has finished 4 or more books.
   - Have Adam go back a page and pause a lot in a few books, so a **"slower reading speed" tip** appears.
   - A **second account** (for example "Demo Family 2") that is already a friend, with one shared post in the hub.
   - Check the Railway server is up and that pictures load.
2. **Phone setup:** Turn on Do Not Disturb, full battery, Wi-Fi on, and close other apps. Set the media volume around 50% so the music can be heard but isn't loud.
3. **How to record the phone screen:**
   - **Easiest:** the Android built-in Screen Recorder (pull down quick settings → Screen recorder → turn on "Media sound" and "Microphone"). You can talk while you tap.
   - **Better quality:** connect the phone to your laptop with **scrcpy** (free) and record the laptop screen with **OBS Studio**. Then your voice and the phone screen are in one video.
4. Make a short **shot list** (below) and practise it once. If you make a mistake, just keep going. You can cut it later in **CapCut** or **Canva video**.

### Demo plan (about 4 min 45 s)

| Time | What to show | What to say (short) |
|---|---|---|
| 0:00–0:15 | App icon → welcome screen → language choice | "This is the app on an Android phone. It supports English and Malay." |
| 0:15–0:40 | "Who is using the app?" → caregiver / just me → sign up with name and PIN → Paige tour starts | "There are two account types. Sign-up needs only a name and a 4-digit PIN. Paige shows new users around." |
| 0:40–1:10 | Caregiver home → Profiles → open Adam → settings (voice, speed, text size, read-along) | "Each child has their own settings." |
| 1:10–1:50 | Enter Child Mode with PIN → pick a mood → Today's pick → play a book: show the fade-in, read-along words, one picture per page, page turn | "Child Mode is calm and simple. The sound fades in, words light up as they are read, and Today's pick fits the mood." |
| 1:50–2:05 | Exit Child Mode → type a **wrong PIN** (shows error) → right PIN | "The child cannot leave without the PIN, and a wrong PIN shows a clear message." |
| 2:05–2:50 | Insights → listening summary → **Smart tips** → read one tip's reason and "helped" count → tap Apply | "Smart tips come from Adam's listening. Each tip shows why, and nothing changes until I tap Apply." |
| 2:50–3:20 | Insights → **Recommended for you** → point at the reasons | "Each recommendation shows a reason, for example readers of this book also liked that one." |
| 3:20–4:10 | Community → feed → share a book → switch to the second account (or second phone) → react → **Save to my library** → open a chat with a shared book | "Families share books in a members-only feed. Saving makes a private copy, so the original stays the same." |
| 4:10–4:35 | Personal (teen) account → home and taskbar → top music genres card (if allowed) | "Teenagers can use the app on their own, with all features in one taskbar." |
| 4:35–4:50 | (Optional) Quick look at the teammate's features: interactive question, piano | "My teammate built the music, interactive and Al-Quran parts." |
| 4:50–5:00 | Back to home | "Thank you for watching." |

### Demo tips
- **Show your own modules first and longest** (Community, Smart tips, Recommendations, Insights). Accounts and the Paige tour are M11, which is Yi Xu's module, so show them only briefly as part of the app flow. The rubric gives the most marks to design, technical complexity and UI/UX.
- Show **one error case** (wrong PIN, or an invite code that doesn't exist). The rubric has marks for error handling.
- Keep taps slow so viewers can follow. Hold each important screen for 2–3 seconds.
- If AI story making is slow, don't wait on camera. Use a book that is already made.
- Add simple captions in CapCut (for example "Smart tips", "Recommendations") if you don't want to talk the whole time.
- Export as **MP4, 1080p**, check it is under 5:00, upload to Google Drive, set to "Anyone with the link can view", and test the link in incognito.

### During the face-to-face viva (30 min)
- Bring: phone (charged, app installed, demo accounts logged in), laptop with the slides PDF and the demo video offline, charger, HDMI or USB-C adapter, a printed copy of the report for your own reference.
- You go in together with Yi Xu at 11:30 am. Plan on about 5 minutes for your part of the talk or demo, then questions. Let the panel lead.
- If a live step fails (slow Wi-Fi or Gemini), say so calmly, then play that part of the demo video.
- Be ready to show real evidence: test results (108 backend, 101 frontend, 18 system tests), the UAT photo (faces blurred), and the collaboration letter from Dr. Wong Yiing Siing.
- Know your module split by heart: M1, M2, M3, M7 from AP1, and M10, M12, M13 in AP2. Yi Xu has M4, M5, M6, M8, M9 and M11.
- Bring the phone charged, with the demo accounts logged in, plus a backup (the recorded demo video on your laptop) in case the Wi-Fi is bad.
- Questions you may get, so prepare short answers:
  - "Why Thompson sampling, and not just Gemini?" → It learns from very little data, explains itself, and Gemini can't change values (safety).
  - "How do you know a tip helped?" → Wellbeing score (finish rate and less struggle) is compared before and after 3 more sessions.
  - "What if Gemini is down?" → Every AI step has a fallback. The tips still show in the learned order.
  - "How is children's privacy protected?" → Books are private by default, the hub is members only, no names are sent to AI, and music taste keeps only genre counts.
  - "What did the UAT show?" → 9 teenagers (7 on video, 2 in photos only). Most stayed calm, one covered his forehead during a story, piano was the favourite for the 3 who tried it, and 4 accepted the Al-Quran audio. Be clear that these are observations, not questionnaire scores. One caregiver (the ustaz) also answered the caregiver questionnaire: all positive, SUS 100.
  - "How did you evaluate the caregiver side?" → The ustaz at the pondok, who cares for the teenagers every day, tried the caregiver screens and answered 21 questions plus the SUS by WhatsApp. He rated every feature easy, useful or yes, and the SUS score was 100. He did not want to be photographed, so there is no photo.
  - "Is one person enough?" → No. It shows a real caregiver could use every feature, but one perfect score can be politeness and does not prove there are no problems. A study with five or more parents is planned (Section 9.7).
