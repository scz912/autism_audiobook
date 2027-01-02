// Chapter 7: System Analysis and Design
const { d, P, H1, H2, H3, H4, bullets, numbered, T, F, Frow, table, caption } = require('./h.js');
const R1 = '/tmp/claude-0/s/247347489629/scratchpad/rep/img1/';
const MM = '/tmp/claude-0/s/247347489629/scratchpad/dio/png/';
const UM = '/home/user/autism_audiobook/deliverables/user_manual/img/';

// FYP 1 style use case description table
function UC(id, name, rows) {
  const r = [
    ['Actor', rows.actor], ['Goal', rows.goal], ['Pre-condition', rows.pre],
    ['Main Flow', rows.main.map((s, i) => `${i + 1}. ${s}`)],
    ['Alternative Flow', rows.alt.map((s, i) => `A${i + 1}. ${s}`)],
    ['Exception Flow', rows.exc.map((s, i) => `E${i + 1}. ${s}`)],
    ['Post-condition', rows.post], ['Requirements', rows.fr],
  ];
  return [H4(`${id}: ${name}`), table(['Section', 'Description'], r, [1.3, 5], { firstBold: true, firstFill: true }), new d.Paragraph({ children: [], spacing: { after: 200 } })];
}

function ch7() {
  const out = [];
  const add = (...x) => x.forEach(i => Array.isArray(i) ? out.push(...i) : out.push(i));
  add(H1('7.0 System Analysis and Design'));
  add(H2('7.1 Introduction'));
  add(P('This chapter presents the analysis and design of the Audiobook for Autism system as built in AP2. It keeps the AP1 design (modules M1 to M7, UC-1 to UC-11, FR1 to FR27, NFR1 to NFR15) and adds the six new modules M8 to M13 with their use cases and requirements. The new requirements were written together with the teammate, and every one has an acceptance check so it can be tested in Chapter 9. Items built under this subtitle are marked "Soh" and items built under the Composing Song subtitle are marked "Yi Xu".'));

  add(H2('7.2 System Users'));
  add(P('The system has four kinds of human users and two external services. Table 7.1 describes them.'));
  add(T(7, 'Users and external actors of the system.', ['Actor', 'Type', 'Description'], [
    ['Caregiver', 'Primary', 'A parent, teacher or carer. Registers a caregiver account, creates child profiles, sets each child\'s settings, manages the library, views insights, smart tips and recommendations, and opens Child Mode.'],
    ['Child', 'Primary', 'An autistic child who uses Child Mode: picks a mood, plays books, answers story questions, plays the piano and sees Today\'s pick. Cannot leave Child Mode without the Guardian PIN.'],
    ['Independent user', 'Primary (new in AP2)', 'An autistic teenager who uses the app alone with a personal account: all features in one taskbar, their own settings, tips and recommendations, and no Child Mode.'],
    ['Member', 'Primary (new in AP2)', 'A caregiver or independent user who has started a community or joined one with an invite code. Can add friends, chat, post to the feed and save shared books.'],
    ['Gemini API', 'Secondary', 'Writes stories, draws illustrations, speaks narration and reviews setting tips.'],
    ['Music apps', 'Secondary (new in AP2)', 'YouTube and YouTube Music on Android. With permission, the song now playing is read from their media notification to count music genres.'],
  ], [1.3, 1.3, 5]));

  add(H2('7.3 Module Identification'));
  add(P('The system grew from 7 modules in AP1 to 13 modules in AP2. Every module has at least four functional requirements and four use cases. The AP1 modules keep their numbers and scope but were given names that say what they do. Table 7.2 lists all modules.'));
  add(T(7, 'Module identification for the system.', ['ID', 'Module', 'Responsibility', 'Built by'], [
    ['M1', 'Login and Guardian PIN', 'Sign-up, sign-in with name and 4-digit PIN, 24-hour session token, Guardian PIN for Child Mode.', 'Soh'],
    ['M2', 'Child Profiles and Settings', 'Create, edit and delete child profiles; per-child narrator voice, reading speed, text size, read-along, auto-turn, music and motion settings.', 'Soh'],
    ['M3', 'Content Library and Upload', 'Private library, upload text or audio, browse and filter, edit books and pages, protect books a child is reading.', 'Soh'],
    ['M4', 'AI Audiobook Creation', 'Gemini writes pages, draws illustrations and speaks narration; caregiver reviews before a child reads (FR7, FR62 to FR64).', 'Yi Xu'],
    ['M5', 'Audiobook Player and Read-along', 'Storybook player with page illustrations, fades, volume ceiling, read-along highlighting and background music.', 'Yi Xu'],
    ['M6', 'Background Music Library', 'Curated background tracks, picker with tags, search and preview.', 'Yi Xu'],
    ['M7', 'Listening Insights', 'Listening time, sessions, completion, mood trends and recent activity per child.', 'Soh'],
    ['M8', 'Background Music Studio', 'Upload music, sensory-risk analysis, AI tagging, music taste from YouTube, piano composer.', 'Yi Xu'],
    ['M9', 'Interactive and Al-Quran Audiobooks', 'Branching story questions and an offline Al-Quran pack.', 'Yi Xu'],
    ['M10', 'Community Hub', 'Start a private community or join one with an invite code, friends, chat, feed with reactions and comments, save a shared book (FR40 to FR44); contact settings (FR45, Yi Xu).', 'Soh / Yi Xu'],
    ['M11', 'Accounts and Onboarding', 'Caregiver and independent accounts, Paige first-run tours and the starter library (FR46 to FR49).', 'Yi Xu'],
    ['M12', 'AI Adaptive Settings', 'Session signals, rule-based tips, Thompson-sampling learner, Gemini review, apply, edit or skip (FR50 to FR55).', 'Soh'],
    ['M13', 'Book Recommendations', 'Hybrid recommender with reasons on Insights and as Today\'s pick (FR56 to FR61).', 'Soh'],
  ], [0.6, 1.7, 4.2, 1]));

  add(H2('7.4 Use Case Diagram'));
  add(P('Figure 7.1 shows the use cases of the whole system after AP2, all 13 modules of both subtitles. Grey packages are the AP1 modules and their use cases UC-1 to UC-11, and the shaded packages are new or refined in AP2. Figure 7.2 shows only the modules built under this subtitle: M1, M2, M3 and M7 from AP1, and M10, M12 and M13 from AP2. A Member is a caregiver who has joined the community. The use cases of M4, M5, M6, M8, M9 and M11 are described in the Composing Song report and listed in Table 7.3.'));
  add(F(7, MM + 'usecase_system.png', 'Use case diagram of the whole system after AP2 (M1 to M13).', 6.3, 8.5));
  add(F(7, MM + 'usecase_visual_playlist.png', 'Use case diagram of the modules built under the Visual Playlist subtitle.', 6.3, 8.5));

  add(H2('7.5 Use Case Descriptions'));
  add(P('The AP1 use cases UC-1 to UC-11 are kept, with two changes: UC-6 Generate Audiobook from Text is refined as UC4.1, and UC-10 Analyse Listening Behaviour moved to M12 as UC12.2 View smart tips. Their full descriptions are in the AP1 report. Table 7.3 lists every use case added in AP2, and Section 7.5.1 gives full descriptions of the use cases built under this subtitle, in the same template as AP1.'));
  add(T(7, 'Use cases added or refined in AP2.', ['ID', 'Use case', 'Actor', 'FRs'], [
    ['UC4.1', 'Generate an audiobook with AI (refines UC-6)', 'Caregiver, Gemini', 'FR7, FR64'],
    ['UC4.2', 'Add illustrations to a book', 'Caregiver, Gemini', 'FR62'],
    ['UC4.3', 'Hear a page narrated', 'Child or Caregiver, Gemini', 'FR63'],
    ['UC4.4', 'Review and edit a generated book', 'Caregiver', 'FR64'],
    ['UC8.1 to UC8.6', 'Upload a music track; check sensory risk; tag with AI; allow music taste tracking; match books to music taste; compose on the piano', 'Caregiver, Independent user, Child, Gemini, music apps', 'FR28 to FR33'],
    ['UC9.1 to UC9.5', 'Create an interactive audiobook; answer a story question; download or remove Al-Quran chapters; listen offline; view sources and licences', 'Caregiver, Child', 'FR34 to FR39'],
    ['UC10.1', 'Start a community and invite a family', 'Caregiver / Member', 'FR40'],
    ['UC10.2', 'Manage friends', 'Member', 'FR41'],
    ['UC10.3', 'Chat with friends', 'Member', 'FR42'],
    ['UC10.4', 'Post and react in the feed', 'Member', 'FR43'],
    ['UC10.5', 'Save a shared audiobook', 'Member', 'FR44'],
    ['UC10.6', 'Favourite, mute or block a member', 'Member', 'FR45'],
    ['UC11.1', 'Register a caregiver account', 'Caregiver', 'FR46, FR47'],
    ['UC11.2', 'Register an independent account', 'Independent user', 'FR46, FR47'],
    ['UC11.3', 'Take the first-run tour', 'Caregiver, Child, Independent user', 'FR48, FR49'],
    ['UC11.4', 'Follow the upload guide', 'Caregiver, Independent user', 'FR48'],
    ['UC11.5', 'Skip or replay the tour', 'Caregiver, Child, Independent user', 'FR49'],
    ['UC12.1', 'Listen to a book (session recorded)', 'Child, Independent user', 'FR50'],
    ['UC12.2', 'View smart tips', 'Caregiver, Independent user, Gemini', 'FR51 to FR54'],
    ['UC12.3', 'Apply a tip', 'Caregiver, Independent user', 'FR55'],
    ['UC12.4', 'Edit or skip a tip', 'Caregiver, Independent user', 'FR52, FR55'],
    ['UC12.5', 'See whether tips helped', 'Caregiver, Independent user', 'FR52, FR55'],
    ['UC13.1', 'Finish or stop a book', 'Child, Independent user', 'FR56'],
    ['UC13.2', 'View recommended books', 'Caregiver, Independent user', 'FR57, FR58, FR60, FR61'],
    ['UC13.3', 'Open Today\'s pick', 'Child, Independent user', 'FR60, FR61'],
    ['UC13.4', 'Choose today\'s mood', 'Child, Independent user', 'FR59, FR60'],
    ['UC13.5', 'Get picks for a new child', 'Caregiver', 'FR59'],
  ], [1, 3.6, 2.2, 1.2], { size: 18 }));

  add(H3('7.5.1 Detailed Use Case Descriptions (Visual Playlist)'));
  add(UC('UC10.1', 'Start a Community and Invite a Family', {
    actor: 'Caregiver or independent user (becomes a Member)',
    goal: 'The user wants a private community for families they know, for example a support group or a class, and wants to bring another family into it.',
    pre: 'The user is signed in. The phone is online.',
    main: ['The user opens the Community tab.', 'The app explains that communities are private and offers Start a community or an invite code box.', 'The user taps Start a community and types a name. The system creates the community with the user as its owner and opens the invite page.', 'The user taps Create a new code.', 'The app shows an 8-character invite code for that community that the user can copy or share.', 'The other family enters the code under Redeem code.', 'The system marks the code as used, adds the other family to that community only, makes the two accounts friends and opens a direct chat between them.'],
    alt: ['The user already has a community: they tap its name at the top of the Community tab to switch, start another one or leave.', 'The other family is already in another community: they keep it and the new one appears in their list.', 'The user does not want to start one yet: they leave the tab and nothing is shared.'],
    exc: ['The code does not exist: the app says "Invite code not found".', 'The code was already used: the app says "This invite was already used".', 'The user enters their own code: the app says they cannot accept their own invite.', 'The family is already in that community: the app says so and the code stays unused.', 'A request for another community\'s feed or posts is refused by the server.'],
    post: 'Both accounts are members, are friends, and have a direct chat.', fr: 'FR40',
  }));
  add(UC('UC10.2', 'Manage Friends', {
    actor: 'Member', goal: 'The member wants to find other members, send or answer friend requests, or remove a friend.',
    pre: 'The user is a member.',
    main: ['The member opens Friends and searches by name.', 'The app lists matching members, hiding anyone who has blocked them or whom they blocked.', 'The member taps Add friend. The request appears in the other member\'s Requests list.', 'The other member taps Accept. Both appear in each other\'s friend list and chat list.', 'The sender sees that the request was accepted until they mark it as seen.'],
    alt: ['The other member taps Decline: the sender sees the decline and can ask again later.', 'The member removes a friend from the friend list.'],
    exc: ['The member tries to add themself: the request is refused.', 'A request already exists: the app says so instead of sending a second one.', 'The other person has blocked the member: "You can\'t send a request to this person."'],
    post: 'The friend lists of both members are up to date.', fr: 'FR41',
  }));
  add(UC('UC10.3', 'Chat with Friends', {
    actor: 'Member', goal: 'The member wants to send a message, an audiobook or both to a friend or a group.',
    pre: 'The member has at least one friend.',
    main: ['The member opens Chats. Each chat shows its unread count.', 'The member opens a chat. Its unread count clears.', 'The member types a message and, optionally, attaches one of their books.', 'The member taps Send. The message appears in the chat for both people.', 'The friend can open the attached book directly from the chat.'],
    alt: ['The member creates a group chat with several friends.', 'The friend saves the attached book to their own library (UC10.5).'],
    exc: ['The member attaches a book they cannot open: the server refuses it.', 'The friend has blocked the member: "You can\'t message this person."', 'The phone is offline: the app shows a message and keeps the typed text.'],
    post: 'The message is stored and both people can see it.', fr: 'FR42',
  }));
  add(UC('UC10.4', 'Post and React in the Feed', {
    actor: 'Member', goal: 'The member wants to share a book or some text with all members, and react to other posts.',
    pre: 'The member has joined the community.',
    main: ['The member opens the Hub and taps Share.', 'The member picks one of their own books, writes a caption, or both.', 'The member taps Post. The post appears at the top of the feed for all members.', 'Other members like the post, add one emoji reaction, or comment.', 'The author can delete their post; the book is then taken back out of the Hub.'],
    alt: ['The member shares text only, without a book.', 'A member changes their emoji: the new one replaces the old one.'],
    exc: ['The post has no book and no text: "Add a story or some text".', 'The member tries to share someone else\'s book: refused.', 'The member tries to delete someone else\'s post or comment: "Not your post" / "Not your comment".', 'An emoji that is not offered is refused.'],
    post: 'The post and its reactions are visible to members only; blocked people\'s posts are hidden.', fr: 'FR43',
  }));
  add(UC('UC10.5', 'Save a Shared Audiobook', {
    actor: 'Member', goal: 'The member wants their own copy of a book shared in the feed or a chat.',
    pre: 'A book has been shared with the member in the Hub or a chat.',
    main: ['The member opens the shared book and taps Save to my library.', 'The system checks that the member is allowed to open the book.', 'The system copies the book and its pages into the member\'s library as a private book and remembers the original.', 'The copy appears in the member\'s library, ready to assign to a child.'],
    alt: ['The member saves the same book again: no second copy is made.'],
    exc: ['The book was never shared with the member: the copy is refused.'],
    post: 'The member owns a private copy; editing it does not change the original.', fr: 'FR44',
  }));
  add(P('UC11.2 and UC11.3 belong to M11, built by Tiew Yi Xu. They are described here because the Visual Playlist modules rely on the account type and the first-run tour.'));
  add(UC('UC11.2', 'Register an Independent Account', {
    actor: 'Independent user (teenager)', goal: 'A teenager wants to use the app on their own, without a caregiver.',
    pre: 'The app is installed and online.',
    main: ['The user opens the app, picks a language and reads the short introduction.', 'On "Who is using the app?", the user picks "Just me".', 'The user enters a name and a 4-digit PIN (email is optional) and taps Sign up.', 'The system creates an independent account and the user\'s own profile, and copies the default storybooks into their library.', 'The app opens the personal home with all features in one taskbar and starts the Paige tour.'],
    alt: ['The user later signs in with name and PIN on another phone.'],
    exc: ['The PIN has fewer than 4 digits: inline error.', 'The same name and PIN without an email already exist: sign-up is refused so sign-in stays unique.', 'Unknown account type: refused by the server.'],
    post: 'An independent account with one profile and a full library exists. There is no Child Mode.', fr: 'FR46, FR47',
  }));
  add(UC('UC11.3', 'Take the First-run Tour', {
    actor: 'Caregiver, Child or Independent user', goal: 'A new user wants to learn the main parts of the app.',
    pre: 'The user opens a screen for the first time on this account.',
    main: ['Paige the book mascot appears with a short sentence and a ring around one part of the screen.', 'The rest of the screen is blocked, so only the ringed part can be used.', 'For explaining steps, the user taps Next.', 'For hands-on steps (for example, pick a mood or play a note), the step moves on by itself when the user does the action.', 'At the end, the tour is marked as finished for this account and screen.'],
    alt: ['The user taps Skip at any time and the tour ends at once.', 'The user replays the tour later by tapping the mascot (UC11.5).'],
    exc: ['The screen is very narrow or the text is very large: the speech bubble and buttons move so they stay on screen.'],
    post: 'The tour is not shown again unless the user replays it.', fr: 'FR48, FR49',
  }));
  add(UC('UC12.2', 'View Smart Tips', {
    actor: 'Caregiver or independent user, Gemini', goal: 'The user wants simple suggestions for settings that may suit the child better.',
    pre: 'The child has at least 3 recorded sessions in the last 30 days.',
    main: ['The user opens Insights and selects the child.', 'The system first checks earlier applied tips: if 3 or more sessions have happened since, it compares listening before and after and updates what it has learned.', 'The rules look at the last 30 days of sessions, counting recent ones more, and produce candidate tips, each with a strength and a reason.', 'Guardrails remove tips for unknown settings, values outside safe ranges and tips that would not change anything.', 'The learner ranks the candidates with Thompson sampling.', 'Gemini receives the ranked shortlist (numbers, current settings and age only, no names), picks at most 3 and rewrites the reasons in simple words.', 'The app shows each tip with the current value, the new value, the reason and how often that kind of tip helped before.'],
    alt: ['Listening is going well: no tips are shown.', 'The child has fewer than 3 sessions: the app says more listening is needed.'],
    exc: ['Gemini is off or fails: the learned top 3 are shown with the rule reasons.', 'Gemini returns a tip id that does not exist or a changed value: it is ignored.', 'The child belongs to another account: "Child profile not found".'],
    post: 'Up to 3 tips are shown. No setting has changed.', fr: 'FR51, FR52, FR53, FR54',
  }));
  add(UC('UC12.3 / UC12.4', 'Apply, Edit or Skip a Tip', {
    actor: 'Caregiver or independent user', goal: 'The user wants to act on a tip.',
    pre: 'Smart tips are shown (UC12.2).',
    main: ['The user reads a tip and taps Apply.', 'The system changes only that one setting for the child.', 'The learner counts the tip as accepted and saves the child\'s current listening wellbeing as a baseline.', 'After 3 more sessions (or 14 days with at least one), the system checks whether listening got better and learns from the result (UC12.5).'],
    alt: ['The user taps Edit, changes the value, then applies it: counted as "right idea, wrong amount".', 'The user taps Skip: the setting stays the same and that kind of tip becomes less likely.'],
    exc: ['There is no suggestion to apply: "No suggestions to apply".', 'The tip item no longer exists: "Suggestion item not found".'],
    post: 'Only the setting the user chose has changed, and the learner has recorded the choice.', fr: 'FR52, FR55',
  }));
  add(UC('UC13.2', 'View Recommended Books', {
    actor: 'Caregiver or independent user', goal: 'The user wants to know which books in the library suit the child.',
    pre: 'The user is signed in and has at least one child profile (or their own profile).',
    main: ['The user opens Insights and selects the child.', 'The app sends today\'s mood and, if allowed, the music-taste counts.', 'The system rates the books the child read in the last 90 days from finishing, stopping early and re-reading.', 'It scores every book in the family\'s library by similarity to liked books, what similar children liked, popularity, mood, difficulty, age and music taste.', 'It moves books just finished down and re-ranks the list so it is varied.', 'The app shows the list "Recommended for you" with one short reason for each book and a play button.'],
    alt: ['The child is new with no history: popular books that fit the mood are shown (UC13.5).', 'Music access is not allowed: the list is made without music taste.'],
    exc: ['The child belongs to another account: refused.', 'A book is still being made: it is left out.'],
    post: 'The user sees a varied list of suitable books with reasons.', fr: 'FR57, FR58, FR60, FR61',
  }));
  add(UC('UC13.3', 'Open Today\'s Pick', {
    actor: 'Child or independent user', goal: 'The child wants to start a suitable book quickly.',
    pre: 'The child is in Child Mode (or the independent user is on their home screen).',
    main: ['The child picks today\'s mood (Happy, Calm, Curious or Sleepy).', 'The home screen shows one "Today\'s pick" card that fits the mood.', 'The child taps play and the book opens in the player.'],
    alt: ['The child changes the mood: Today\'s pick changes to fit it.'],
    exc: ['There are no books ready: the card is hidden and the library is still available.'],
    post: 'The child is reading a book chosen for them.', fr: 'FR59, FR60, FR61',
  }));

  add(H2('7.6 Functional Requirement'));
  add(P('Table 7.4 lists the AP1 functional requirements FR1 to FR27, which are still valid unless noted. Table 7.5 lists the requirements added in AP2, FR28 to FR64, each with its module and an acceptance check in Chapter 9.'));
  add(T(7, 'AP1 functional requirements (FR1 to FR27).', ['ID', 'Functional requirement', 'Module'], [
    ['FR1', 'The system shall allow caregivers to register an account using a 4-digit PIN. (AP2: email is optional; sign-in uses name and PIN.)', 'M1'],
    ['FR2', 'The system shall allow caregivers to log in using a 4-digit PIN. The same PIN serves as the Guardian PIN that protects Child Mode.', 'M1'],
    ['FR3', 'The system shall allow caregivers to create, edit and delete child profiles, each storing name, age, avatar and learning needs.', 'M2'],
    ['FR4', 'The system shall allow caregivers to configure per-child settings (narrator voice, reading speed, text size, volume, reduced animations, auto-play and read-along).', 'M2'],
    ['FR5', 'The system shall validate settings for logical conflicts (e.g. background music louder than narration) before saving.', 'M2'],
    ['FR6', 'The system shall allow caregivers to upload story content as either pre-recorded audio or raw text.', 'M3'],
    ['FR7', 'Refined in AP2 (see Table 7.5).', 'M4'],
    ['FR8', 'The system shall provide a Content Library where caregivers can browse, filter, edit metadata and assign content; deletion shall be blocked when a child is partway through the book.', 'M3'],
    ['FR9', 'The system shall provide pre-recorded playback and live narration, selecting the path automatically based on the audiobook record.', 'M5'],
    ['FR10', 'The system shall play audiobooks with soft fade-in and fade-out, a strict volume ceiling and smooth transitions between pages.', 'M5'],
    ['FR11', 'The system shall provide read-along highlighting that follows the audio during playback.', 'M5'],
    ['FR12', 'The system shall apply speed and volume adjustments without pitch distortion or sudden jumps.', 'M5'],
    ['FR13', 'The system shall record each listening session (book, duration, position, completion, mood) for caregiver review.', 'M7'],
    ['FR14', 'Moved to M12 and replaced by FR50 to FR55.', 'M12'],
    ['FR15', 'The system shall display listening progress reports (per-child minutes, sessions, mood trend, top stories, recent activity). Acting on AI tips is now FR55.', 'M7'],
    ['FR16', 'The system shall require the Guardian PIN to enter and to exit Child Mode.', 'M1'],
    ['FR17', 'The system shall display a simplified, sensory-friendly Child Interface (large icons, calm colours, minimal controls) in Child Mode.', 'M5'],
    ['FR18', 'The system shall record playback position so that users can resume.', 'M5'],
    ['FR19', 'The system shall handle errors (network drops, missing content, TTS failures) with a clear message and a safe state without abrupt audio.', 'All'],
    ['FR20', 'The system shall let a caregiver see only their own profiles, content and history.', 'M1, M3'],
    ['FR21 to FR27', 'Background music library maintained by the development team, music picker with tags, search and preview, inactive tracks hidden, read-only picker, no write endpoint, single preview at a time, per-book music volume.', 'M6'],
  ], [0.9, 5.5, 0.8], { size: 18 }));
  const fr = [
    ['FR7', 'Use Gemini to write a paged, autism-friendly audiobook from a topic or pasted text, as a normal or interactive book, with chosen page count, language and difficulty (Easy 1 sentence per page, Medium 2, Hard 3 to 5).', 'M4', 'Yi Xu'],
    ['FR28', 'Let a caregiver upload their own music (MP3, MP4, WAV and other formats), convert it to MP3 and keep it private.', 'M8', 'Yi Xu'],
    ['FR29', 'Measure each track\'s tempo, beat steadiness, loudness swing and sudden jumps of 10 dB or more, and flag sensory-risk tracks.', 'M8', 'Yi Xu'],
    ['FR30', 'Use Gemini to listen to each track twice and keep a genre only when both listens agree; store emotion tags and sensory notes.', 'M8', 'Yi Xu'],
    ['FR31', 'With permission, count the genres of songs played on YouTube and YouTube Music, keeping only genre counts.', 'M8', 'Yi Xu'],
    ['FR32', 'Turn music taste into a score per background-music genre and pass it to the recommender (M13).', 'M8', 'Yi Xu'],
    ['FR33', 'Provide an in-app C major piano that records a melody and saves it as an MP3.', 'M8', 'Yi Xu'],
    ['FR34 to FR36', 'Interactive audiobooks: question pages with 2 to 4 choices, shared or split answer pages, the child taps a choice and the story follows it.', 'M9', 'Yi Xu'],
    ['FR37 to FR39', 'Al-Quran pack: download and remove chapters with sizes, offline playback one page per verse, sources and licences shown.', 'M9', 'Yi Xu'],
    ['FR40', 'Let a caregiver start their own private community and invite another family into it with a shareable code. Only members of a community can see its posts, people and shared books.', 'M10', 'Soh'],
    ['FR41', 'Let members search for members, send, accept or decline friend requests, and remove friends.', 'M10', 'Soh'],
    ['FR42', 'Let members chat one-to-one or in a group, sending text, an audiobook or both, and show unread counts.', 'M10', 'Soh'],
    ['FR43', 'Let members share an audiobook, text or both to a members-only feed, and like, react to and comment on posts; authors can delete their own posts and comments.', 'M10', 'Soh'],
    ['FR44', 'Let a member save a private copy of an audiobook shared in the feed or a chat.', 'M10', 'Soh'],
    ['FR45', 'Let members favourite, mute or block another member.', 'M10', 'Yi Xu'],
    ['FR46', 'Offer two account types at sign-up: a caregiver account with child profiles and Child Mode, and an independent account for a teenager with all features in one taskbar and no Child Mode.', 'M11', 'Yi Xu'],
    ['FR47', 'Give every new account its own copy of the default storybooks (updated in Sprint 4 from six starter books to the 15 default books).', 'M11', 'Yi Xu'],
    ['FR48', 'Show a first-run tour led by the Paige mascot for each account type and on the upload screen.', 'M11', 'Yi Xu'],
    ['FR49', 'Move hands-on tour steps on when the user does the action, and let the user skip or replay the tour.', 'M11', 'Yi Xu'],
    ['FR50', 'Record per session the pages reached, going back, pauses, Next taps, and reading speed, text size or voice changes.', 'M12', 'Soh'],
    ['FR51', 'Find setting tips with rules over the last 30 days (7-day half-life), each with a strength and a short reason in English and Malay.', 'M12', 'Soh'],
    ['FR52', 'Learn which kinds of tips work, per child and across families, from apply, edit or skip and from whether listening got better after 3 more sessions, and rank tips by it (Thompson sampling).', 'M12', 'Soh'],
    ['FR53', 'Send the ranked shortlist to Gemini, which picks at most 3 tips and rewrites their reasons; only numbers, settings and age are sent, never names.', 'M12', 'Soh'],
    ['FR54', 'Not let Gemini add tips or change values, and still show the learned tips when Gemini is off or fails.', 'M12', 'Soh'],
    ['FR55', 'Let the user apply, edit or skip each tip, showing its reason and how often that kind of tip helped. No setting changes without the user\'s action.', 'M12', 'Soh'],
    ['FR56', 'Rate each book a child read in the last 90 days from finishing, stopping early and re-reading.', 'M13', 'Soh'],
    ['FR57', 'Suggest books similar to the ones the child liked (content-based filtering with TF-IDF).', 'M13', 'Soh'],
    ['FR58', 'Suggest books that children with the same taste liked (item-item collaborative filtering), without showing other children\'s details.', 'M13', 'Soh'],
    ['FR59', 'Give a new child popular books that fit today\'s mood, relying more on their own taste as history grows.', 'M13', 'Soh'],
    ['FR60', 'Adjust picks for mood, difficulty, age and music taste; keep the list varied (MMR), move books just finished down and leave out books still being made.', 'M13', 'Soh'],
    ['FR61', 'Recommend only from the family\'s own library and only for their own children, with one short reason per pick, on Insights and as Today\'s pick.', 'M13', 'Soh'],
    ['FR62', 'Draw a calm illustration for every page with Gemini when asked; page 1\'s picture becomes the cover.', 'M4', 'Yi Xu'],
    ['FR63', 'Narrate each page with Gemini TTS in the chosen voice, saving each clip so the same text is never made twice.', 'M4', 'Yi Xu'],
    ['FR64', 'Save a generated book as private and let the caregiver edit pages before a child reads it; show a clear message and save no book if Gemini fails.', 'M4', 'Yi Xu'],
  ];
  add(T(7, 'Functional requirements added in AP2 (FR28 to FR64, refined FR7).', ['ID', 'The system shall...', 'Module', 'By'], fr, [0.9, 5.2, 0.7, 0.7], { size: 18 }));

  add(H2('7.7 Non-Functional Requirements'));
  add(P('Table 7.6 lists the non-functional requirements. NFR1 to NFR15 come from AP1 (NFR12 and NFR13 updated) and NFR16 to NFR21 were added in AP2 for the new modules.'));
  add(T(7, 'Non-functional requirements grouped by category.', ['ID', 'Category', 'Non-functional requirement'], [
    ['NFR1', 'Usability', 'The Child Interface shall use large buttons, simple icons and a calm colour palette, with few interactive elements per screen.'],
    ['NFR2', 'Usability', 'The caregiver shall be able to create a child profile and assign content in three or fewer steps from the dashboard.'],
    ['NFR3', 'Accessibility', 'The system shall support adjustable text size and large touch targets (minimum 48 x 48 dp).'],
    ['NFR4', 'Accessibility', 'The system shall provide word-by-word read-along highlighting that advances with the spoken audio.'],
    ['NFR5', 'Sensory safety', 'All playback shall begin with a fade-in of at least 300 ms and end with a fade-out, with no jump above the volume ceiling.'],
    ['NFR6', 'Sensory safety', 'Visual transitions between pages shall use slow fades rather than sudden cuts, and moving text shall stop when reduced motion is on.'],
    ['NFR7', 'Performance', 'Audio playback shall begin within 2 seconds of the play action on a mid-range phone with a stable network (saved clips).'],
    ['NFR8', 'Performance', 'Speed and volume adjustments shall apply within 250 ms without audible artefacts.'],
    ['NFR9', 'Reliability', 'The system shall recover from network drops without abrupt audio.'],
    ['NFR10', 'Security', 'PINs shall be stored hashed; the PIN shall be required to enter and exit Child Mode.'],
    ['NFR11', 'Security', 'AI-generated content shall stay private to the caregiver until they choose to use or share it.'],
    ['NFR12', 'Portability', 'The system shall be built from a single Flutter codebase; the AP2 release targets Android.'],
    ['NFR13', 'Maintainability', 'The code shall be organised by module, and each new module shall have automated tests.'],
    ['NFR14', 'Localisation', 'The interface shall be available in English and Malay.'],
    ['NFR15', 'Privacy', 'No personally identifiable information about the child shall be sent to external AI services.'],
    ['NFR16', 'Privacy', 'Community content shall be visible only to members of that community; books are private by default and shared only on purpose.'],
    ['NFR17', 'Privacy', 'Music taste shall store only genre counts per day, never song titles or listening history, and only after the user allows access.'],
    ['NFR18', 'Reliability', 'Every AI step (story, picture, narration, tip review) shall have a fallback so the app keeps working when Gemini is unavailable.'],
    ['NFR19', 'Explainability', 'Every smart tip and every recommendation shall show a short reason in the user\'s language.'],
    ['NFR20', 'Performance', 'Recommendations and smart tips shall be computed on the server without an external machine-learning service and returned within about 2 seconds.'],
    ['NFR21', 'Availability', 'The backend shall be deployed on a cloud host with HTTPS so the app works outside the developer\'s network.'],
  ], [0.8, 1.3, 5]));

  add(H2('7.8 Interface Design and Storyboard'));
  add(P('In AP1 the interface was shown as storyboards of the prototype. In AP2 the interface was finalised and is shown below as screenshots of the released app. The numbered markers point to the parts described in each caption. The full step-by-step guide in English and Chinese is in the user manual (Appendix B).'));
  add(Frow(7, [UM + 'g01_welcome.jpg', UM + 'p01_who.jpg', UM + 'p02_signup.jpg', UM + 'p03_tour.jpg'], 'Getting started: welcome, "Who is using the app?" (caregiver or just me), sign-up with name and PIN, and Paige\'s first-run tour.', 1.5, 3.3));
  add(Frow(7, [UM + 'k01_child_home.jpg', UM + 'k03_stories.jpg', UM + 'k04_player.jpg', UM + 'k04c_question.jpg'], 'Child Mode: mood picker and Today\'s pick, story shelf, storybook player with read-along, and an interactive question.', 1.5, 3.3));
  add(Frow(7, [UM + 'c01_dashboard.jpg', UM + 'c03_content.jpg', UM + 'c04d_upload_ai.jpg', UM + 'c05_insights.jpg'], 'Caregiver interface: dashboard, content library, AI upload and listening insights.', 1.5, 3.3));
  add(Frow(7, [UM + 'p04_home.jpg', UM + 'p13_hub.jpg', UM + 'p15_chat.jpg', UM + 'p16_friends.jpg'], 'Personal account and Community Hub: home, feed, chat with a shared book, and friends.', 1.5, 3.3));
  add(Frow(7, [UM + 'c05c_smarttips.jpg', UM + 'c05b_recs.jpg', UM + 'p11_progress_music.jpg', UM + 'p18_settings.jpg'], 'Adaptive features: smart tips, recommendations with reasons, top music genres, and settings.', 1.5, 3.3));
  add(P('The interface follows the design rules from Chapter 4: one illustration per page, a pastel palette, rounded cards, large targets of at least 48 dp, the same taskbar position on every screen, and slow fades. The caregiver screens hold more information but use the same style, so a caregiver and child see one consistent app.'));

  add(H2('7.9 Class Diagram (Structural Model)'));
  add(P('Figure 7.8 is the AP1 class diagram. The classes added or changed in AP2 are shown in two diagrams so they can be read at page size. Figure 7.9 shows the community classes (CommunityInvite, Friendship, ContactSetting, Conversation, Message, HubPost, HubReaction, HubComment). Figure 7.10 shows the personalisation classes (ChildProfile, ChildSettings, ListeningHistory with the new session signals, MusicTasteCount, AiSuggestion, TipLearning, TipOutcome) and the service classes that hold the algorithms (SettingsAdvisor, TipLearner, BookRecommender, GeminiService). Audiobook gained a visibility field and the methods visibleTo, openableBy and editableBy, which every endpoint uses to decide who may see, open or change a book.'));
  add(F(7, R1 + 'i-079-027.png', 'AP1 class diagram of the AI-powered audiobook system.', 5.8, 5));
  add(F(7, MM + 'classes_comm.png', 'AP2 class diagram: community classes (M10).', 6.2, 7.5));
  add(F(7, MM + 'classes_pers.png', 'AP2 class diagram: personalisation, adaptive settings and recommendation classes (M12, M13).', 6.2, 7.5));

  add(H2('7.10 Sequence Diagram (Behavioral Model)'));
  add(P('Figures 7.11 to 7.21 are the AP1 sequence diagrams for UC-1 to UC-11. Figures 7.22 to 7.25 show the main AP2 flows of this subtitle. They follow the real API routes of the deployed backend.'));
  const uc1 = ['UC-1 Register Caregiver Account', 'UC-2 Login with PIN', 'UC-3 Manage Child Profile', 'UC-4 Configure Personalisation Settings', 'UC-5 Upload Story Content', 'UC-6 Generate Audiobook from Text', 'UC-7 Browse Content Library', 'UC-8 Play Audiobook', 'UC-9 View Listening Report', 'UC-10 Analyse Listening Behaviour (now UC12.2)', 'UC-11 Choose Background Music'];
  const seqImgs = ['i-080-028', 'i-080-029', 'i-081-030', 'i-081-031', 'i-082-032', 'i-082-033', 'i-083-034', 'i-083-035', 'i-084-036', 'i-084-037', 'i-085-038'];
  seqImgs.forEach((f, i) => add(F(7, R1 + f + '.png', 'Sequence diagram of ' + uc1[i] + '.', 5.6, 3.6)));
  add(F(7, MM + 'seq_join.png', 'Sequence diagram of UC10.1 Start a community and invite a family.', 6.2, 7.2));
  add(F(7, MM + 'seq_share.png', 'Sequence diagram of UC10.4 and UC10.5 Share a book and save a copy.', 6.2, 7.2));
  add(F(7, MM + 'seq_tips.png', 'Sequence diagram of UC12.2 to UC12.4 View, apply or skip smart tips.', 6.3, 7.6));
  add(F(7, MM + 'seq_recs.png', 'Sequence diagram of UC13.2 and UC13.3 Recommendations and Today\'s pick.', 6.2, 7));

  add(H2('7.11 Entity Relationship Diagram (Data Model)'));
  add(P('Figure 7.26 is the AP1 ERD. In AP2 the database grew to 50 migrations. Figure 7.27 shows the core and adaptive tables (listening history with the new session signals, AI suggestions, tip learning, tip outcomes and music taste counts), and Figure 7.28 shows the community tables. All business tables use UUID primary keys, and deleting an account cascades to its children, books and community data.'));
  add(F(7, R1 + 'i-086-039.png', 'AP1 entity relationship diagram.', 4.6, 5.5));
  add(F(7, MM + 'erd_core.png', 'AP2 ERD: core, adaptive settings and music taste tables.', 6.3, 5.5));
  add(F(7, MM + 'erd_comm.png', 'AP2 ERD: community tables.', 6.3, 3.5));

  add(H2('7.12 Component Diagram (Architecture Design - Logical View)'));
  add(P('Figure 7.29 is the AP1 component diagram. It still describes the main components; AP2 added the community, insights and recommendation components shown in the architecture diagram (Figure 6.1).'));
  add(F(7, R1 + 'i-087-040.png', 'Component diagram of the Audiobook for Autism system.', 5, 5.2));

  add(H2('7.13 Activity Diagram (Architecture Design - Dynamic View)'));
  add(P('Figure 7.30 is the AP1 activity diagram of the main caregiver and child journey. Figure 7.31 shows the learning loop of M12: each session adds evidence, each time the user opens Insights the system checks earlier tips, finds new candidates, ranks them, and learns from the user\'s choice.'));
  add(F(7, R1 + 'i-088-041.png', 'Activity diagram of the caregiver and child journey (AP1).', 4.4, 6));
  add(F(7, MM + 'activity.png', 'Activity diagram of the smart-tip learning loop (M12).', 6.0, 8.5));

  add(H2('7.14 Deployment Diagram (Architecture Design - Deployment View)'));
  add(P('In AP1 the backend ran on a local XAMPP server. Figure 7.32 shows the AP2 deployment: the Android app talks over HTTPS to a Railway web service that runs the Laravel API, a queue worker and the picture jobs, with a MySQL database and a persistent volume for media.'));
  add(F(7, MM + 'deployment.png', 'Deployment diagram of the AP2 system on Railway.', 6.3, 4));

  add(H2('7.15 Hierarchical Task Analysis (HTA) Diagram'));
  add(P('Figure 7.33 is the HTA from AP1 for the main task of listening to an audiobook. In AP2 the child\'s task gained one optional step at the start, "pick today\'s mood", after which the child can open Today\'s pick or the shelf.'));
  add(F(7, R1 + 'i-090-043.png', 'HTA diagram of the Audiobook for Autism system.', 6.2, 3));

  add(H2('7.16 Hardware and Software Specifications'));
  add(H3('7.16.1 Hardware/Software for Development'));
  add(T(7, 'Hardware specifications for development.', ['Hardware', 'Requirement'], [
    ['Computer', 'A laptop or desktop with at least 8 GB of RAM (16 GB recommended for the Android emulator).'],
    ['Storage', 'At least 20 GB of free space.'],
    ['Operating system', 'Windows 10 or later, or macOS 11 or later.'],
    ['Test phone', 'An Android phone (Android 6.0 or later) for testing notification access and audio.'],
    ['Internet', 'A stable connection for Gemini, GitHub and Railway.'],
  ], [1.5, 5]));
  add(T(7, 'Software specifications for development.', ['Software', 'What it is used for'], [
    ['Flutter and Dart', 'Building the mobile app for caregivers, children and independent users.'],
    ['Laravel (PHP 8.2+)', 'The server that stores and manages all data and runs the algorithms.'],
    ['MySQL', 'Storing accounts, profiles, books, listening, community and learning data.'],
    ['Gemini API', 'Story text, illustrations, narration and tip review.'],
    ['Railway', 'Hosting the backend, database and media files.'],
    ['Android Studio', 'Building the APK and testing on a phone or emulator.'],
    ['PHPUnit, flutter_test', 'Automated tests.'],
    ['Postman', 'Testing API endpoints by hand.'],
    ['Git and GitHub', 'Version control and collaboration.'],
  ], [1.8, 5]));
  add(H3('7.16.2 Devices for End Users'));
  add(T(7, 'Device requirements for end users.', ['What', 'Requirement'], [
    ['Phone type', 'An Android phone with Android 6.0 or later. (An iOS build was tried in Sprint 3 but the AP2 release is Android only.)'],
    ['Storage', 'At least 150 MB free for the app; more for downloaded Al-Quran chapters.'],
    ['Internet', 'Needed for sign-in, the library, AI features and the community; downloaded Al-Quran chapters play offline.'],
    ['Audio output', 'Built-in speaker or headphones (headphones recommended for users with auditory sensitivities).'],
    ['Music taste (optional)', 'YouTube or YouTube Music installed and notification access allowed.'],
  ], [1.5, 5]));
  return out;
}
module.exports = { ch7 };
