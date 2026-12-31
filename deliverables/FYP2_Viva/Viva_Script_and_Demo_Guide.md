# FYP2 Viva: Slide Script and Demo Video Guide

Soh Chang Zheng (23004994) · Audiobook for Autism: Visual Playlist

Submission deadline: **Sunday 3 January 2027, 11:59 PM** (e-Supervision)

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

About 650 words. At a normal, calm speed this is about 4 min 45 s. Practise once with a timer. If you run over, skip the lines marked *(optional)*.

**Slide 1: Title** (15 s)
> Assalamualaikum and good day. My name is Soh Chang Zheng. My project is Audiobook for Autism, and my subtitle is Visual Playlist. My supervisor is Dr. Nazean Jomhari, and my teammate Tiew Yi Xu works on the subtitle Composing the Song.

**Slide 2: The Problem** (25 s)
> Many autistic children are sensitive to sound and to busy screens. Sudden loud sounds, fast narration and moving pictures can cause sensory overload. Popular apps like Audible and Libby are made for general users. They only let you change the speed, and they have no visual support. Also, settings never adapt to the child, and families have no safe place to share suitable stories.

**Slide 3: Objectives** (30 s)
> We have five objectives. In AP1, we found the design principles from the literature and a survey of 89 users, and we studied existing apps. In AP2, I built the sensory-safe app with a visual playlist and caregiver control. Then I added adaptive and social features: smart tips, book recommendations and a community hub. Finally, we evaluated usability and acceptance with autistic teenagers. A caregiver study is still to be done.

**Slide 4: The System** (30 s)
> The system has 13 modules. Seven came from AP1, and six are new this semester. My part covers child profiles and settings, the content library, listening insights, the community hub, accounts with the Paige tour, AI adaptive settings and book recommendations. The app works for caregivers, for children in Child Mode, and for teenagers who use it alone. It supports English and Malay.

**Slide 5: Architecture** (20 s)
> The app is built with Flutter for Android. It talks to a Laravel API with 90 endpoints, hosted on Railway. Data is stored in MySQL, and pictures and audio are kept in cloud storage. Google Gemini writes the stories, draws the pictures, reads the narration, and words the smart tips.

**Slide 6: Community Hub** (30 s)
> The community hub is a members-only space for families. A caregiver joins and invites another family with a code. They can add friends, chat, and share a book to the feed. Other members can react, comment, and save their own private copy. All books are private by default. Three rules in the code decide who can see, open and edit each book, so nothing is shared by accident.

**Slide 7: Accounts and Paige** (20 s)
> There are two account types. A caregiver account has child profiles and Child Mode. An independent account is for teenagers who use the app alone. When someone signs in for the first time, Paige, our book mascot, shows them around. Hands-on steps move on by themselves when the user does the action.

**Slide 8: AI Smart Tips** (35 s)
> Smart tips suggest better settings for each child. First, the player saves simple signals, like going back a page, pausing, or changing the speed. Next, rules look at the last 30 days. Then a learner using Thompson sampling ranks the tips. It learns which tips caregivers accept, and which ones really helped after three more sessions. After that, Gemini picks at most three tips and words them simply. Gemini cannot add tips or change values. And nothing changes until the caregiver taps Apply.

**Slide 9: Book Recommendations** (30 s)
> The recommender suggests the next book. A finished book counts as liked, and a book stopped early counts as not liked. It finds books similar to the ones the child liked, using TF-IDF. It also finds books that children with the same taste liked. New children get popular books. Then it fits today's mood, level, age and music taste, and it keeps the list varied. Every pick shows a short reason, on Insights and as Today's pick on the child's home screen.

**Slide 10: Sensory-Safe Design** (25 s)
> The design rules from the literature are built into the app. Sound always fades in and out, with a volume limit. There is one calm picture per page, with read-along highlighting. Buttons are large, and text size and motion can be changed. If something goes wrong, the user sees a clear message. *(optional)* Every AI step still works when Gemini is not available.

**Slide 11: Testing** (25 s)
> For testing, we have 108 backend tests with 798 assertions, and 101 frontend tests. All of them pass. These cover the algorithms, privacy, error handling and accessibility. I also ran 18 system test cases against the functional requirements.

**Slide 12: User Acceptance Testing** (30 s)
> On 11 December, we tested the app at a pondok for OKU in Nilai with autistic teenagers. Each student did five short tasks: listen to a story with music, follow the reading screen, answer an interactive story, try the piano or Al-Quran, and move around the app. We observed them, recorded videos, and asked simple questions in Malay. **[Say your main finding here, for example: "Most students could finish the tasks with little help, and the music level felt comfortable."]**

**Slide 13: Conclusion** (20 s)
> To conclude, we built a complete, sensory-safe audiobook app with adaptive and social features, and it is deployed on the cloud. Next, we plan a caregiver usability study, a longer study of the smart tips, and a Play Store release. Thank you.

**Slide 14: Thank You** (end)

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
4. Make a short **shot list** (below) and practise it once. If you make a mistake, just keep going; you can cut it later in **CapCut** or **Canva video**.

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
- **Show your own modules first and longest** (Community, Smart tips, Recommendations, Accounts/Paige, Insights). The rubric gives the most marks to design, technical complexity and UI/UX.
- Show **one error case** (wrong PIN, or an invite code that doesn't exist). The rubric has marks for error handling.
- Keep taps slow so viewers can follow. Hold each important screen for 2–3 seconds.
- If AI story making is slow, don't wait on camera. Use a book that is already made.
- Add simple captions in CapCut (for example "Smart tips", "Recommendations") if you don't want to talk the whole time.
- Export as **MP4, 1080p**, check it is under 5:00, upload to Google Drive, set to "Anyone with the link can view", and test the link in incognito.

### During the face-to-face viva (30 min)
- Bring the phone charged, with the demo accounts logged in, plus a backup (the recorded demo video on your laptop) in case the Wi-Fi is bad.
- Questions you may get, so prepare short answers:
  - "Why Thompson sampling, and not just Gemini?" → It learns from very little data, explains itself, and Gemini can't change values (safety).
  - "How do you know a tip helped?" → Wellbeing score (finish rate and less struggle) is compared before and after 3 more sessions.
  - "What if Gemini is down?" → Every AI step has a fallback; the tips still show in the learned order.
  - "How is children's privacy protected?" → Books are private by default, the hub is members only, no names are sent to AI, and music taste keeps only genre counts.
  - "What did the UAT show?" → Your main findings from the videos.
  - "Why no caregiver evaluation?" → Time on the testing day; the SUS plan is ready (Chapter 9.7).
