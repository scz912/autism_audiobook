# Demo Script: M12 AI Adaptive Settings and M13 Book Recommendations

Soh Chang Zheng (23004994) · Audiobook for Autism: Visual Playlist

This is a more detailed version of the M12 and M13 part of the demo video. It takes about **2 minutes 15 seconds**. A full 5-minute plan that fits it is at the end.

---

## 1. Set up the demo data (the day before)

Smart tips and recommendations only appear after real listening, so the data has to be ready before you record. Each step below is what the app's rules need.

### For M12 Smart tips (child "Adam")

1. In Adam's profile settings, set **Reading speed 1.0**, **Auto-play next page ON** and **Read-along highlight OFF**.
   - Read-along has to be off, or the read-along tip can never appear.
2. In Child Mode, let Adam listen to **at least 3 sessions** (3 books, or the same book 3 times), all within the last 30 days. Use the 4-page default books.
3. In **every** session, tap **Back** once or twice and **Pause** a couple of times. Let one session stop before halfway.
   - Why: the rules need at least 3 sessions with pages. Going back on 1 page in 4 (0.25 per page) is already "a lot". With the pauses and the early stop, the struggle score goes over 0.4.
4. This should give you three tips, one per setting:
   - **Reading speed 1.0 → 0.9**: "Lots of going back and pausing. Slower may help."
   - **Read-along highlight Off → On**: "Lit-up words help to follow the story."
   - **Auto-play next page On → Off**: "You often go back. Turn pages yourself instead."
5. On Insights, pick Adam and tap **Check now** once to make sure the tips come up. Don't apply any of them yet.

### For M13 Recommendations

1. Let Adam **finish 4 or more books** (4 is where the list becomes fully personal). Pick a mood in Child Mode, for example **Calm**.
2. For "Readers of ... liked it", collaborative filtering needs **at least 2 other children** who finished the same book as Adam *and* another book Adam hasn't read:
   - In the second account (Demo Family 2), make **two children**, for example Sara and Ben.
   - Let both finish "Book A" (one Adam also finished) and "Book C" (one Adam hasn't read).
   - Starter books work across families, because copies are matched by their original.
3. Make a **new child "Lina"** with no listening at all. She shows the cold start.
4. Check **Insights → Recommended for you** for Adam and for Lina, and note which reasons come up. The app shows the single reason that added most to each pick's score, so it may not always be the one you planned.

### Before you press record
- Internet on. Gemini is only used to check and word the tips, so without it the tips still show, just without the "Checked by AI" mark.
- Sign in as Demo Parent, with Insights open.

---

## 2. M12 AI Adaptive Settings (about 1 min 20 s)

| Time | What to show | What to say |
|---|---|---|
| 0:00–0:10 | Insights page. Select **Adam** at the top | "This is M12, AI Adaptive Settings. The app looks at how Adam has been listening and suggests setting changes for him." |
| 0:10–0:25 | Tap **Check now** ("Checking…"), then the **Smart tips** card with up to 3 tips | "While Adam listens, the player saves simple signals: going back a page, pausing, tapping Next, stopping early, and any speed or text-size changes he made himself. It never records his voice or what he says." |
| 0:25–0:40 | Point at the first tip: **Reading speed, Now 1.0 → New 0.9**, and its reason | "Every tip says why. Here Adam goes back and pauses a lot, so reading a little slower may help. Tips come from rules first, and last week counts twice as much as the week before. If a child keeps choosing a setting himself, that choice wins over our guess." |
| 0:40–0:50 | Point at the **Checked by AI** mark (and **Helped n of m times before** if it shows) | "Then a learning model, Thompson sampling, ranks the tips by what worked before for Adam and for other children. Gemini only picks and words the best three. It can't invent a new setting or a new value." |
| 0:50–1:00 | Tap **Apply** on the speed tip. It shows **Applied**. Open Adam's settings to show speed 0.9, then go back | "Nothing changes until I tap Apply. Now Adam's reading speed is 0.9." |
| 1:00–1:10 | On the read-along tip tap **Edit**, change the value in "Change it", **Save**. On the auto-play tip tap **Skip** (**Skipped**) | "I can also edit a tip or skip it. Each answer teaches the model. Apply counts as a full yes, Edit as half a yes, and Skip as a no." |
| 1:10–1:20 | Stay on the card | "The app also checks whether a tip really helped. After three more sessions it compares how many books Adam finishes and how much he struggles, before and after. That result counts more than my tap, so tips that don't help stop coming." |

**If no tips show:** the card says "Listen to a few more books first" (fewer than 3 sessions) or "All good! Nothing to change". Say: "With little listening, the app waits instead of guessing." Then cut to a recorded take that has tips.

**If "Not much listening yet. Tips may change." shows:** that means fewer than 5 sessions, so the app marks the tips as low confidence. It's fine to point at it, since it shows the app is honest about how sure it is.

---

## 3. M13 Book Recommendations (about 55 s)

| Time | What to show | What to say |
|---|---|---|
| 0:00–0:10 | Scroll down Insights to **Recommended for you** (Adam selected): 3 books | "This is M13, Book Recommendations. It picks three books for Adam from the family's own library, and each one says why." |
| 0:10–0:30 | Point at each reason, for example **Like "Book A"**, **Readers of "Book A" liked it**, **Fits a calm mood**, **Just right for you** | "There are two main parts. Content-based filtering finds books like the ones Adam enjoyed, by topic, category, difficulty and the music. Collaborative filtering finds what other children who liked the same book also liked. It also uses today's mood and picks a difficulty just above what he usually finishes." |
| 0:30–0:38 | Point out the three picks are different kinds of book | "The list is kept varied, so it isn't three almost identical books, and a book he just finished is pushed down." |
| 0:38–0:48 | Switch the child to **Lina** (no history). Her picks show **Loved by other readers** or **New** | "Lina is new, so there's no history yet. She gets books other children loved. As she listens, the list moves from popular books to her own taste." |
| 0:48–0:55 | Tap one pick. It opens a preview | "The caregiver can preview a pick. The same recommender gives the child **Today's pick** in Child Mode, so it all runs on our own server with no outside service." |

If you have time, also show **Child Mode → pick a mood → Today's pick** (10 s): "The child picks a mood and gets one book, the top pick for that mood."

---

## 4. Full 5-minute plan with the longer M12 and M13

| Time | Part |
|---|---|
| 0:00–0:10 | App icon, welcome screen, English or Malay |
| 0:10–0:25 | **M1** Sign in with name and PIN |
| 0:25–0:45 | **M2** Adam's profile and settings (speed 1.0, read-along off, so the tips make sense later) |
| 0:45–1:10 | **M3** Library: search, open a book, upload a pasted text story |
| 1:10–1:35 | Child Mode with PIN, pick a mood, **Today's pick**, play a few seconds, wrong PIN then right PIN |
| 1:35–1:50 | **M7** Insights: minutes, sessions, mood trend |
| 1:50–3:10 | **M12** Smart tips (section 2) |
| 3:10–4:05 | **M13** Recommended for you (section 3) |
| 4:05–4:50 | **M10** Community: your own community, invite code, share a book, second account saves a copy, wrong code |
| 4:50–5:00 | "Thank you for watching" |

Tips for recording:
- Record M12 and M13 as their own clips, so a slow load can be cut.
- Hold on each reason for 2 to 3 seconds and point with a tap, or add a caption in CapCut ("M12 Smart tips", "M13 Recommended for you").
- Apply the speed tip only once. If you need a second take, set the speed back to 1.0 first and tap **Check again**.

---

## 5. Questions the panel may ask about M12 and M13

- **"Where is the AI?"** Three places. Learning from feedback (Thompson sampling), the hybrid recommender (content-based and collaborative filtering), and Gemini choosing and wording the tips. The rules come first so every tip can be explained.
- **"Why Thompson sampling?"** It learns from very little data, which suits a small app. It still tries a tip it's unsure about now and then, so good tips aren't missed. It also shares what worked across children, so a new child gets a sensible start.
- **"What can Gemini change?"** Nothing directly. It only chooses from our candidate tips and writes the sentence. The server checks the setting and value, and only known settings and safe values pass (reading speed 0.5 to 2.0). When the rules guess a speed from struggle or rushing, they stay between 0.6 and 1.5. If Gemini is down, the tips show in the learned order.
- **"How do you know a tip helped?"** A wellbeing score, half books finished and half less struggle, is saved when a tip is applied. It's compared after 3 more sessions, or after 14 days with at least one. Up by 0.1 or more counts as helped, down by 0.1 as not helped.
- **"Why at most three tips?"** So the caregiver isn't overloaded. There's one tip per setting, the strongest first.
- **"How does the recommender handle a new child?"** Popularity (a Bayesian average rating), then it moves to personal taste as history grows. It's fully personal at 4 books.
- **"Is it tested?"** SettingsAdvisorTest (10), TipLearnerTest (5) and TipLearningTest (4) for M12. BookRecommenderTest (8) and RecommendationTest (2) for M13. All pass, as part of the 232 automated tests.
- **"Privacy?"** Only the signals listed above are saved. No names go to Gemini. The recommender uses the app's own data and runs on our server.
