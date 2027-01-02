// Chapters 8-10, References, Appendix
const { d, P, H1, H2, H3, H4, bullets, numbered, T, F, Frow, table, PB } = require('./h.js');
const MM = '/tmp/claude-0/s/247347489629/scratchpad/mmd/out/';
const UM = '/home/user/autism_audiobook/deliverables/user_manual/img/';
const SS = '/home/user/autism_audiobook/deliverables/screenshots/';
const PH = '/tmp/claude-0/s/247347489629/scratchpad/photos/';
const fs = require('fs');

const code = (lines) => lines.map((l, i) => new d.Paragraph({
  children: [new d.TextRun({ text: l || ' ', font: 'Consolas', size: 17 })],
  border: Object.assign({ left: { style: d.BorderStyle.SINGLE, size: 4, color: '808080', space: 6 }, right: { style: d.BorderStyle.SINGLE, size: 4, color: '808080', space: 6 } }, i === 0 ? { top: { style: d.BorderStyle.SINGLE, size: 4, color: '808080', space: 4 } } : {}, i === lines.length - 1 ? { bottom: { style: d.BorderStyle.SINGLE, size: 4, color: '808080', space: 4 } } : {}),
  spacing: { after: 0, line: 240 }, keepLines: true, keepNext: i < lines.length - 1,
  indent: { left: 200, right: 200 },
}));
const eq = (t) => new d.Paragraph({ alignment: d.AlignmentType.CENTER, spacing: { before: 80, after: 120 }, children: [new d.TextRun({ text: t, italics: true, font: 'Cambria Math', size: 22 })] });

function ch8() {
  const o = []; const add = (...x) => x.forEach(i => Array.isArray(i) ? o.push(...i) : o.push(i));
  add(H1('8.0 System Development'));
  add(H2('8.1 Introduction'));
  add(P('This chapter explains how the system designed in Chapter 7 was built in AP2. It describes the development environment and code structure, the backend API and security, the implementation of the modules under this subtitle (with the algorithms of M12 and M13 in detail), how they connect with the teammate\'s modules, how the sensory-safe and accessibility rules were implemented, and how the system was deployed.'));

  add(H2('8.2 Development Environment'));
  add(T(8, 'Development environment.', ['Part', 'Technology', 'Notes'], [
    ['Mobile app', 'Flutter (stable channel), Dart', 'One codebase; Android APK release build.'],
    ['Backend', 'Laravel 12, PHP 8.2+', 'REST API, queue worker, Artisan commands for pictures and music.'],
    ['Database', 'MySQL 8', 'Local MariaDB/MySQL for tests, managed MySQL on Railway in production.'],
    ['AI', 'Gemini API', 'Text: gemini-2.5-flash; images: gemini-2.5-flash-image; Gemini text-to-speech.'],
    ['Hosting', 'Railway', 'Builds from the GitHub repository; persistent volume for media.'],
    ['Testing', 'PHPUnit, flutter_test', '115 backend tests, 117 frontend tests.'],
    ['Collaboration', 'Git, GitHub', 'One shared repository, scz912/audiobook_system.'],
  ], [1.2, 2, 4]));

  add(H2('8.3 Project Structure'));
  add(P('The repository has two folders, frontend and backend. The Flutter app has 120 Dart files (about 36,100 lines) and the Laravel backend has about 12,600 lines of PHP in its app, routes and database folders. Table 8.2 shows how the code is organised, which keeps each module in its own place (NFR13).'));
  add(T(8, 'Code structure of the frontend and backend.', ['Folder', 'Contents'], [
    ['frontend/lib/pages', 'Screens grouped by user: caregiver, child, independent, community, onboarding, piano and shared screens.'],
    ['frontend/lib/widgets', 'Reusable widgets, including the guide (Paige tour) engine, the Paige mascot, the Guardian PIN dialog and adaptive layouts.'],
    ['frontend/lib/state', 'provider state: authentication, profiles, settings and language.'],
    ['frontend/lib/services', 'API client and feature services (insights, community, music taste).'],
    ['frontend/lib/audio', 'Audio playback with fades, the volume ceiling and the piano synthesiser.'],
    ['frontend/lib/i18n', 'English and Malay strings.'],
    ['backend/app/Http/Controllers/Api', '17 controllers: Auth, ChildProfile, Settings, ContentManagement, Audiobook, Tts, ListeningHistory, Insights, Recommendation, MusicTrack, MusicTaste, Invite, Friendship, Conversation, Hub, Contact and a base ApiController.'],
    ['backend/app/Services', 'SettingsAdvisor, TipLearner, BookRecommender, GeminiService, StarterLibrary, DefaultBooks, MusicTagger, AudioRhythmAnalyzer.'],
    ['backend/app/Models', '22 Eloquent models, for example Caregiver, ChildProfile, Audiobook, ListeningHistory, Friendship, Conversation, Message, HubPost, AiSuggestion, TipLearning, TipOutcome, MusicTasteCount.'],
    ['backend/database/migrations', '49 migrations that build and update the schema.'],
    ['backend/routes/api.php', '90 API routes.'],
    ['backend/tests', 'Unit and Feature tests (Chapter 9).'],
  ], [2.2, 5]));

  add(H2('8.4 Backend API and Security'));
  add(P('Every protected route goes through a session-token middleware. The app sends Authorization: Bearer <token>, and the middleware finds the caregiver and extends the 24-hour session. PINs are hashed with bcrypt. Every request is validated, and errors come back in one JSON shape with a code (for example NOT_FOUND, BLOCKED, IN_USE), which the app turns into a friendly message.'));
  add(P('Privacy rules are put in one place instead of in each screen. The Audiobook model has three checks: visibleTo (the book is in my library), openableBy (I may open it, because it is mine or was shared with me in the Hub or a chat) and editableBy (I own it). Every controller that touches a book uses these checks. Insights, tips and recommendations first check that the child belongs to the caller, so asking for another family\'s child returns "Child profile not found". Table 8.3 lists the main endpoints of this subtitle.'));
  add(T(8, 'Main API endpoints of the Visual Playlist modules.', ['Module', 'Endpoint (POST)', 'Purpose'], [
    ['M10', '/community/create, /community/list, /community/members, /community/leave', 'Start, list and leave communities.'],
    ['M10', '/community/invites/create, /community/invites/accept', 'Invite codes for one community.'],
    ['M10', '/friends/search, /friends/request, /friends/respond, /friends/remove', 'Friends.'],
    ['M10', '/chat/list, /chat/{id}/messages, /chat/{id}/send', 'Direct and group chat, unread counts.'],
    ['M10', '/hub/feed, /hub/create, /hub/{id}/react, /hub/{id}/comment', 'Members-only feed.'],
    ['M10', '/content/{id}/save-copy', 'Save a private copy of a shared book.'],
    ['M11', '/auth/register, /auth/login', 'Caregiver or independent account; sign-in with name and PIN.'],
    ['M12', '/insights/{child}/analyse, /insights/{child}/suggestions, /suggestions/apply, /suggestions/dismiss', 'Smart tips and the learning loop.'],
    ['M13', '/insights/{child}/recommendations', 'Recommendations with reasons.'],
    ['M7, M8', '/insights/{child}/..., /insights/{child}/music-taste', 'Listening insights and music-taste counts.'],
  ], [0.8, 3.6, 2.4], { size: 18 }));

  add(H2('8.5 Implementation of the Visual Playlist Modules'));
  add(H3('8.5.1 M2, M3 and M7: Refinements of the AP1 Modules'));
  add(P('The AP1 modules were finished and hardened in AP2. In M3, every book is now private to its author. Uploads and AI books are private, and a migration turned books made with the old "public" option into private books, so no family\'s book reaches another family without being shared on purpose. A book cannot be deleted while a child is partway through it, but it can be deleted when it was finished, never played, or left unfinished long ago. The content list was rewritten to load with a few queries, so the library opens quickly even with the 15 default books. In M2 the narrator choice was simplified to two voices, and saved voices that were retired move to the nearer of the two. In M7 the Insights page shows listening time, sessions, books finished, mood trends and recent activity per child or for all children, and now also holds the smart tips and recommendations (Figures 7.5 and 7.7).'));
  add(Frow(8, [UM + 'c02_profiles.jpg', UM + 'c03c_bookview.jpg', UM + 'c10_settings.jpg'], 'M2 and M3: child profiles, book view with pages, and per-child settings.', 1.9, 3.6));

  add(H3('8.5.2 M10 Community Hub'));
  add(P('There is no single open community. A caregiver or teenager starts their own community from the Community tab, for example for a support group or a class, and becomes its owner. Other families can only get in with an invite code from a member, so nobody can walk into a community with one tap. One account can be in several communities and switches between them at the top of the Community tab. The communities and community_members tables hold this, and each hub post and invite code belongs to one community (Figure 7.28). Every community endpoint checks that the caller is in the community they are asking about, so the feed, likes, comments, shared books, friend search, friend requests and new chats only reach people in the same community (NFR16). Invite codes are 8 random upper-case characters, checked for collisions, and can be used once; redeeming one adds the family to that community, creates an accepted friendship and opens a direct chat in one step (Figure 7.22). The owner can leave only when nobody else is left, and then the community is deleted. Families who had joined the old shared hub were moved into one starting community by the migration, with their posts and unused codes.'));
  add(P('Chats are conversations with participants, so one table supports both direct and group chats. Each participant row stores when that person last read the chat, which gives the unread count. A message can carry text, a book or both; a book can only be attached if the sender may open it. The Hub feed shows posts from the community being viewed, minus anyone the viewer has blocked. Each person can leave a like and one emoji reaction per post (a new emoji replaces the old one), and comments. When an author deletes a post, the shared book is taken back out of the Hub.'));
  add(P('"Save to my library" copies the book and all its pages as a new private book owned by the saver, with source_audiobook_id pointing to the original. Pictures and narration files are reused rather than copied, and the recommender uses the original id so copies of the same book are treated as one book. Saving twice does not make a second copy.'));
  add(Frow(8, [SS + 'fig5_hub_feed.png', SS + 'fig6_friends.png', SS + 'fig7_chat.png', UM + 'c08b_invite.jpg'], 'M10 Community Hub: feed with reactions, friends and requests, chat with a shared book, and invite codes.', 1.5, 3.3));

  add(H3('8.5.3 M11 Accounts and Onboarding (by Tiew Yi Xu)'));
  add(P('M11 was built by Tiew Yi Xu under the Composing Song subtitle. It is summarised here because every Visual Playlist module depends on the account type it sets up.'));
  add(P('Sign-up asks "Who is using the app?". "Caregiver" creates a caregiver account that adds children and uses Child Mode. "Just me" creates an independent account and the user\'s own profile in one step, and opens a personal home with all features in one taskbar and no Child Mode (FR46). Email is optional; users sign in with name and PIN, and the same name and PIN without an email cannot be registered twice, which keeps sign-in unique. Every new account receives private copies of the 15 default books (FR47, built by the teammate).'));
  add(P('The Paige tours run on a small guide engine written for this project (guide.dart). A tour is a list of steps; each step names the part of the screen to ring and a sentence for Paige. An explaining step waits for Next, while a hands-on step waits for its own event (for example "mood picked" or "note played") and moves on only for that event. While a step waits, the rest of the screen is blocked except the ringed spot, so the user cannot get lost. Skip ends the tour at once, and finished tours are remembered per account and per screen so they are not shown again unless replayed from the mascot. The overlay re-positions Paige and the buttons on narrow screens and with large text. Separate tours exist for the caregiver, the child, the independent user and the upload screen (FR48, FR49).'));
  add(Frow(8, [SS + 'fig10_paige_tour.png', UM + 'k02_mood_picked.jpg', UM + 'p09_create.jpg'], 'M11: Paige\'s tour, a hands-on child step (picking a mood moves the tour on), and the upload guide.', 1.9, 3.6));

  add(H3('8.5.4 M12 AI Adaptive Settings'));
  add(P('M12 replaces the AP1 idea of "Gemini analyses listening behaviour" with a hybrid pipeline that is more reliable and explainable: rules find tips, a learner ranks them, and Gemini only chooses and words them. It has three services: SettingsAdvisor (rules), TipLearner (learning) and GeminiService (review).'));
  add(H4('Step 1: Session signals (FR50)'));
  add(P('When a book ends or is closed, the player sends one listening record with the pages reached, how many times the child went back a page, pauses, Next taps, the mood, whether the book was finished, and any reading speed, text size or narrator voice chosen during the book. The server rejects impossible values (for example more pages reached than the book has).'));
  add(H4('Step 2: Rules with recency weighting (FR51)'));
  add(P('SettingsAdvisor reads the last 30 days of sessions. Each session gets a weight that halves every 7 days, so recent listening counts more:'));
  add(eq('w = 0.5 ^ (age in days / 7)'));
  add(P('From the weighted sessions it computes completion rate, early stops (stopped before half the book), going back per page, pauses per minute and Next taps per page, and a struggle score between 0 and 1:'));
  add(eq('struggle = 0.4·min(1, backs per page / 0.25) + 0.3·min(1, pauses per minute / 1.5) + 0.3·early-stop rate'));
  add(P('Rules then look for tips. At least 3 sessions are needed, and a tip based on the child\'s own choices needs those choices in at least 30% of sessions, so rare choices are not enough. Table 8.4 shows the rules, which give each tip a strength between 0 and 1 and a reason in English and Malay. At most 3 tips are returned, and a child whose listening is going well gets no tips.'));
  add(T(8, 'Rules used by SettingsAdvisor.', ['Tip', 'When it is suggested', 'Change'], [
    ['Reading speed (own choice)', 'The child often changes the speed with the speed buttons.', 'The weighted median of the chosen speeds.'],
    ['Reading speed (struggle)', 'Struggle is 0.4 or more.', 'Slower by 0.1 (not below 0.6x).'],
    ['Reading speed (skipping)', 'Next is tapped on most pages even with auto-turn, books are finished and there is little going back.', 'Faster by 0.1 (not above 1.5x).'],
    ['Reading speed (sleepy)', 'Half or more of sessions are "sleepy".', 'A calmer 0.9x.'],
    ['Text size', 'The child often makes the words bigger or smaller.', 'The chosen size.'],
    ['Narrator voice', 'The child often switches to the other voice.', 'That voice.'],
    ['Read-along', 'The child struggles and read-along is off.', 'Turn lit-up words on.'],
    ['Auto-turn', 'Struggling with auto-turn on: turn by hand. Tapping Next on almost every page with it off: turn it on.', 'Auto-turn off or on.'],
  ], [1.6, 3.6, 2]));
  add(H4('Step 3: Learning which tips work (FR52)'));
  add(P('Each kind of tip is an "arm", named by the setting and the direction, for example reading_speed:down or auto_play_next:on. For every arm, TipLearner keeps a Beta(α, β) belief of how likely it is to be a good tip, starting at Beta(1, 1), one for each child and one for everyone. A child\'s belief borrows a little from everyone\'s, so a new child benefits from what helped other children:'));
  add(eq('α = α_child + 0.3·(α_all − 1),    β = β_child + 0.3·(β_all − 1)'));
  add(P('To rank, the learner draws θ from Beta(α, β) for each candidate (Thompson sampling) and mixes it with the rule\'s strength. Arms that have clearly not worked (mean below 0.3 with at least 4 pieces of evidence) are left out.'));
  add(eq('score = 0.5·strength + 0.5·θ,    θ ~ Beta(α, β)'));
  add(T(8, 'How TipLearner updates its beliefs.', ['Event', 'Update', 'Meaning'], [
    ['Tip applied', 'α + 1', 'The user agreed with the tip.'],
    ['Tip edited, then applied', 'α + 0.5', 'Right idea, wrong amount.'],
    ['Tip skipped', 'β + 1', 'The user did not want it.'],
    ['Listening got better after the tip', 'α + 1.5', 'The tip helped (outcome counts more than a tap).'],
    ['Listening got worse after the tip', 'β + 1.5', 'The tip did not help.'],
  ], [2.2, 1.2, 3]));
  add(P('Whether a tip helped is judged with a listening "wellbeing" score saved when the tip is applied and measured again after 3 more sessions (or after 14 days with at least one session):'));
  add(eq('wellbeing = 0.5·completion rate + 0.5·(1 − struggle)'));
  add(P('A change of 0.1 or more counts as helped or worse; a smaller change counts as no clear result. The tip card shows how often that kind of tip helped, for example "3/4".'));
  add(P('Figure 8.4 shows the ranking code. The learner is created with exploration on in the app and off in some tests, so tests can check the order without randomness.'));
  add(code([
    'public function rank(string $childId, array $candidates): array {',
    '    $arms = array_values(array_unique(array_column($candidates, \'arm\')));',
    '    $mine = $this->beliefs($childId, $arms);',
    '    $everyone = $this->beliefs(TipLearning::GLOBAL, $arms);',
    '    foreach ($candidates as $c) {',
    '        [$alpha, $beta] = self::combine($mine[$c[\'arm\']] ?? null, $everyone[$c[\'arm\']] ?? null);',
    '        $mean = $alpha / ($alpha + $beta);',
    '        if ($mean < self::DISTRUST && ($alpha + $beta - 2) >= self::EVIDENCE) continue;',
    '        $theta = $this->explore ? self::sampleBeta($alpha, $beta) : $mean;',
    '        $c[\'score\'] = self::RULE_WEIGHT * $c[\'strength\'] + (1 - self::RULE_WEIGHT) * $theta;',
    '        $ranked[] = $c;',
    '    }',
    '    usort($ranked, fn ($a, $b) => $b[\'score\'] <=> $a[\'score\']);',
    '    return $ranked;',
    '}',
  ]));
  add(require('./h.js').caption('Figure', 8, 'TipLearner.rank(): Thompson-sampling ranking of candidate tips (simplified).'));
  add(H4('Step 4: Gemini review with guardrails (FR53, FR54)'));
  add(P('The ranked shortlist is sent to Gemini with the child\'s age, current settings and listening numbers, never names. Gemini returns the ids of at most 3 tips and a simple reason for each. The server keeps only ids that were in the shortlist, keeps the values the rules suggested, and stops at 3. If Gemini is not set up, times out or returns something unusable, the learned top 3 are used with the rules\' own reasons, so tips always work (NFR18).'));
  add(H4('Step 5: The user decides (FR55)'));
  add(P('Each tip card shows the setting, the current and new values, the reason, and the "helped" count, with Apply, Edit and Skip (Figure 8.5). Nothing changes until the user acts, and Apply changes only that one setting. The same page is used by caregivers (per child) and by independent users (for themselves).'));
  add(Frow(8, [SS + 'fig9_smart_tips.png', UM + 'p12_smarttips.jpg'], 'M12 smart tips for a caregiver and for an independent user.', 2.4, 4.4));

  add(H3('8.5.5 M13 Book Recommendations'));
  add(P('BookRecommender is a hybrid recommender built from the app\'s own listening data, with no outside service. It is called with the family\'s library, everyone\'s sessions from the last 90 days and a context (today\'s mood, the child\'s age and, if allowed, music-taste scores). It works in five parts and then mixes them.'));
  add(H4('Part 1: Implicit ratings (FR56)'));
  add(P('Each (child, book) pair gets a rating between 0 and 1: 1 if finished, otherwise 0.8 times the share of pages reached, plus 0.1 for each extra finish up to 3 (re-reading is a strong like). Recent listening counts more with a 30-day half-life. A rating below 0.3 counts as "did not like it". Copies of the same default or shared book are matched by their original.'));
  add(H4('Part 2: Content-based filtering with TF-IDF (FR57)'));
  add(P('Each book is a bag of features: category, topic words from the title and description (without stop words), tags, difficulty, format, language and the background music\'s genre and emotions. Features are weighted by TF-IDF, so common features (for example "easy", which most books have) count less than rare ones (for example a topic word). The child\'s taste profile is the sum of the books they rated, centred on 0.4, so liked books pull towards their features and disliked books push away. A book scores by cosine similarity to the profile:'));
  add(eq('content(b) = 0.5 + 0.5·cos(profile, v_b)'));
  add(H4('Part 3: Item-item collaborative filtering (FR58)'));
  add(P('Books are compared by who listened to them: two books are similar if the same children rated them alike (cosine over ratings), counted only when at least 2 children read both. A book scores high if it is similar to books this child liked: "children who liked this also liked that". Only scores are used; other children\'s names and details are never shown.'));
  add(H4('Part 4: Popularity for cold start (FR59)'));
  add(P('A new child has no history, so popular books are used. Popularity is a Bayesian average that pulls books with few readers towards the overall mean m, with a prior of C = 3 readers, so one child finishing a book does not make it the most popular:'));
  add(eq('popularity(b) = (C·m + Σ ratings of b) / (C + number of ratings of b)'));
  add(H4('Part 5: Context (FR60)'));
  add(P('Mood fit checks whether the book\'s music emotions match today\'s mood (for example Calm, Peaceful or Gentle for "calm") and lowers books that clash (Energetic music for a "sleepy" child). Fit prefers a difficulty just right for the child (the level they finish, or a little above when they finish most books) and books for their age group. Music taste uses the genre scores from M8.'));
  add(H4('Mixing, novelty, variety and reasons (FR60, FR61)'));
  add(P('The parts are mixed with weights that move from popularity to personal taste as history grows, with h = min(1, books rated / 4). A part with no data is left out and the others are re-weighted (Table 8.6). A book finished in the last few days is multiplied by 0.6 so it waits its turn, and books still being made are left out.'));
  add(T(8, 'Weights of the recommendation parts.', ['Part', 'Weight', 'New child (h = 0)', 'Child with 4+ books (h = 1)'], [
    ['Content-based', '0.30·h', '0', '0.30'], ['Collaborative', '0.20·h', '0', '0.20'], ['Popularity', '0.10 + 0.25·(1 − h)', '0.35', '0.10'],
    ['Mood', '0.15', '0.15', '0.15'], ['Fit (difficulty, age)', '0.15', '0.15', '0.15'], ['Music taste', '0.15', '0.15', '0.15'],
  ], [2, 2, 1.5, 2]));
  add(P('Finally, maximal marginal relevance (MMR) picks the list one book at a time, balancing score against similarity to books already picked, with λ = 0.75, so the top three are not all the same kind (Figure 8.6):'));
  add(eq('MMR(b) = 0.75·score(b) − 0.25·max cos(v_b, v_picked)'));
  add(P('Each pick carries the reason that added most to its score above average, for example "Readers of The Little Whale Finds a Quiet Song liked this", "Like Owl Says Goodnight", "Fits a calm mood" or "Popular with other readers". The same endpoint feeds the "Recommended for you" list on Insights and the Today\'s pick card on the child\'s home screen.'));
  add(code([
    'private function diversify(array $scored, array $vectors, int $limit): array {',
    '    $picked = [];',
    '    while (count($picked) < $limit && $scored !== []) {',
    '        foreach ($scored as $key => $s) {',
    '            $overlap = 0.0;',
    '            foreach ($picked as $p)',
    '                $overlap = max($overlap, self::cosine($vectors[$s[\'index\']], $vectors[$p[\'index\']]));',
    '            $value = self::MMR_LAMBDA * $s[\'score\'] - (1 - self::MMR_LAMBDA) * $overlap;',
    '            // keep the best value',
    '        }',
    '        $picked[] = $scored[$bestKey]; unset($scored[$bestKey]);',
    '    }',
    '    return $picked;',
    '}',
  ]));
  add(require('./h.js').caption('Figure', 8, 'BookRecommender.diversify(): MMR re-ranking for a varied list (simplified).'));
  add(Frow(8, [SS + 'fig8_recommendations.png', UM + 'k01_child_home.jpg'], 'M13 recommendations with reasons on Insights, and Today\'s pick on the child\'s home screen.', 2.4, 4.4));

  add(H2('8.6 Integration with the Composing Song Modules'));
  add(P('The two subtitles share one app and one database, so the modules were built to work together:'));
  add(bullets([
    '**M13 uses M6 and M8.** The recommender reads each book\'s background track genre and emotions, which M8 measures and tags with Gemini, for mood fit and content features. M8\'s music taste (genre counts from YouTube, FR31) is turned into genre scores (FR32) that M13 uses as its music-taste part.',
    '**M12 and M13 use M5 and M9.** The player (shared M5) records the session signals for both modules, including interactive books from M9.',
    '**M3 and M11 use M4 and the default books.** AI books from M4 and the 15 default books are private library books like any other, so they can be shared in the Hub, recommended and protected from deletion.',
    '**M10 uses FR45.** Favourite, mute and block (built by the teammate) are applied in the chat list, unread alerts, search, requests and the feed.',
  ]));

  add(H2('8.7 UI/UX and Accessibility Implementation'));
  add(P('Table 8.7 shows how the sensory-safe and accessibility rules from Chapter 4 were implemented and how each is checked.'));
  add(T(8, 'Implementation of sensory-safe and accessibility rules.', ['Rule', 'Implementation', 'Check'], [
    ['Soft start and end of audio (NFR5)', 'All audio fades in and out over at least 300 ms.', 'audio_safety_test: "fades last at least 300 ms (NFR5)".'],
    ['Volume ceiling (FR10)', 'Music is capped below a ceiling and a warning shows when music competes with the voice.', 'audio_safety_test: "music is never louder than the ceiling".'],
    ['Large touch targets (NFR3)', 'Buttons and the taskbar keep at least 48 dp.', 'adaptive_layout_test: "spheres clear a 48dp button bar".'],
    ['Text size and layout', 'Buttons move under the text when text is large or the screen is narrow, and still respond to taps.', 'adaptive_layout_test (4 tests).'],
    ['Reduced motion (NFR6)', 'Long titles scroll slowly and stop when reduced motion is on.', 'adaptive_layout_test: "marquee: still with reduced motion".'],
    ['Whole words', 'Text never breaks a word across lines, which helps early readers.', 'whole_words_text_test.'],
    ['Safe Child Mode exit (FR16)', 'The Guardian PIN dialog never leaves a black screen, even when Back is pressed during checking.', 'guardian_pin_dialog_test (3 tests).'],
    ['Screen reader labels', 'The taskbar shows icons only but keeps names for screen readers.', 'guide_test.'],
    ['Bilingual interface (NFR14)', 'All strings and tip reasons in English and Malay.', 'Manual check and SettingsAdvisor reasons.'],
    ['Calm visuals', 'Pastel palette, one picture per page, Gemini image prompts ask for soft, calm pictures with no text.', 'Manual review of the default books.'],
  ], [1.8, 3, 2.4], { size: 18 }));

  add(H2('8.8 Deployment'));
  add(P('The backend is deployed on Railway from the GitHub repository. railway.json tells Railway to run start.sh, which (1) runs the database migrations and stops if they fail, so a half-migrated app is never served, (2) copies the media that ships with the app into the persistent volume without overwriting, and links storage, (3) starts in the background the queue worker that draws AI pictures, the music tagging command, and the commands that draw any missing default-book pictures, retried every 15 minutes for the first 1.5 hours, and (4) serves the API with 4 PHP workers so one slow request, such as making a story, does not hold up others. Secrets such as the Gemini API key are set as Railway variables and are not in the repository.'));
  add(P('The Flutter app is built as an Android APK that points to the Railway HTTPS address. Because the app is installed outside the Play Store, testers first pause Google Play Protect and allow installing from the file manager; the user manual explains these steps with screenshots.'));

  add(H2('8.9 Development Challenges and Solutions'));
  add(T(8, 'Development challenges and solutions.', ['Challenge', 'Solution'], [
    ['Gemini output varies and sometimes fails (for example when image credit runs out).', 'Fixed prompt templates, guardrails on tip review, a fallback for every AI step, and background commands that redraw missing pictures until all exist.'],
    ['Books made with the old "public" option could be seen by other families.', 'Books became private by default; a migration made old public books private; sharing is only through the Hub or chat.'],
    ['Users forgot which email they used, and some had no email.', 'Sign-up without email and sign-in with name and PIN, with a check that the same name and PIN cannot be registered twice.'],
    ['The library became slow with many books and pictures.', 'The content list was rewritten to need only a few database queries (tested).'],
    ['Learning from very little data per child.', 'Thompson sampling, which works from the first session, with a shared belief across all families.'],
    ['Exiting Child Mode could leave a black screen.', 'The Guardian PIN dialog was rewritten and covered by widget tests.'],
    ['The backend only ran on a laptop, so the pondok session needed a real server.', 'Deployment on Railway with a persistent volume and start-up script.'],
  ], [3, 4]));
  return o;
}

function ch9() {
  const o = []; const add = (...x) => x.forEach(i => Array.isArray(i) ? o.push(...i) : o.push(i));
  add(H1('9.0 System Evaluation'));
  add(H2('9.1 Testing Strategy'));
  add(P('The system was evaluated in five layers (Section 6.2.4). Automated tests run on every change and protect the algorithms and privacy rules; system tests check each functional requirement on the working system; requirements validation checks measurable NFRs; and user acceptance testing checks whether the intended users can use and accept the app. Table 9.1 summarises the automated tests on the final code (last run on 2 January 2027).'));
  add(T(9, 'Summary of automated test results.', ['Level', 'Tool', 'Test cases', 'Assertions', 'Result'], [
    ['Backend unit tests', 'PHPUnit', '36', '', 'All passed'],
    ['Backend feature (integration) tests', 'PHPUnit + MySQL test database', '79', '', 'All passed'],
    ['Backend total', 'php artisan test', '115', '860', '115 passed, 0 failed'],
    ['Frontend unit and widget tests', 'flutter test', '117', '', '117 passed, 0 failed'],
    ['All automated tests', '', '232', '', '232 passed, 0 failed'],
  ], [2.6, 2.4, 1.1, 1.1, 1.6]));

  add(H2('9.2 Unit Testing'));
  add(P('Unit tests check one class at a time without the network. The algorithms of this subtitle have the most unit tests, because their behaviour is easy to get wrong without noticing. Table 9.2 lists them; every test passed.'));
  add(T(9, 'Unit tests of the M12 and M13 algorithms.', ['Class', 'Test', 'What it checks', 'Result'], [
    ['SettingsAdvisor', 'a child who keeps slowing down gets that speed', 'Own speed choices become a speed tip.', 'Pass'],
    ['SettingsAdvisor', 'text size and voice choices become tips', 'Text size and voice rules.', 'Pass'],
    ['SettingsAdvisor', 'recent choices outweigh old ones', '7-day half-life weighting.', 'Pass'],
    ['SettingsAdvisor', 'rare choices are not enough', '30% choice-share threshold.', 'Pass'],
    ['SettingsAdvisor', 'struggling suggests slower, lit-up words and turning by hand', 'Struggle rules.', 'Pass'],
    ['SettingsAdvisor', 'older sessions without page details still count', 'Fallback rule for old records.', 'Pass'],
    ['SettingsAdvisor', 'tapping next on every page suggests auto turn', 'Auto-turn rule.', 'Pass'],
    ['SettingsAdvisor', 'happy listening gives no tips', 'No tips when all is well.', 'Pass'],
    ['SettingsAdvisor', 'sessions older than the window are ignored', '30-day window.', 'Pass'],
    ['SettingsAdvisor', 'never more than three tips', 'Maximum of 3.', 'Pass'],
    ['TipLearner', 'arms name the setting and the direction', 'Arm naming.', 'Pass'],
    ['TipLearner', 'beta draws centre on the belief', 'Beta sampler is correct.', 'Pass'],
    ['TipLearner', 'unsure beliefs spread out more than sure ones', 'Exploration behaviour.', 'Pass'],
    ['TipLearner', 'a child borrows a little of what everyone learned', 'Global weight 0.3.', 'Pass'],
    ['TipLearner', 'outcomes are judged by a clear margin', 'Help margin 0.1.', 'Pass'],
    ['BookRecommender', 'more of what the child liked', 'Content-based filtering.', 'Pass'],
    ['BookRecommender', 'books like ones they stopped early rank lower', 'Disliked books push away.', 'Pass'],
    ['BookRecommender', 'children who liked this also liked that', 'Item-item collaborative filtering.', 'Pass'],
    ['BookRecommender', 'a new child gets popular books and mood fits', 'Cold start and mood.', 'Pass'],
    ['BookRecommender', 'music taste counts when given', 'Music-taste part.', 'Pass'],
    ['BookRecommender', 'a book just finished waits its turn', 'Novelty penalty.', 'Pass'],
    ['BookRecommender', 'the list is varied and unfinished books are left out', 'MMR and books still being made.', 'Pass'],
    ['BookRecommender', 'difficulty a little above what they finish', 'Difficulty fit.', 'Pass'],
  ], [1.5, 3, 2.2, 0.7], { size: 17 }));
  add(P('The other backend unit tests check the teammate\'s AudioRhythmAnalyzer (7 tests, for example "finds a sudden loud moment") and DefaultBooks (5 tests, for example "seven easy, five medium, three hard with more Malay"), plus one example test.'));

  add(H2('9.3 Integration Testing'));
  add(P('Feature tests send real HTTP requests to the API with a MySQL test database that is rebuilt for each test. They test the controllers, models, middleware and database together. Table 9.3 lists them by file.'));
  add(T(9, 'Backend feature (integration) tests.', ['Test file', 'What it checks', 'Module', 'Tests', 'Result'], [
    ['AudiobookVisibilityTest', 'Library holds only my books; uploads and AI books are private; others cannot change my book; old public books become private; sharing rules; deleting a post un-shares the book.', 'M3, M10', '10', 'Pass'],
    ['CommunitySharingTest', 'Accepting a friend adds both chat lists; books shared in chat can be opened; cannot share a book you cannot open; saving makes one private copy.', 'M10', '6', 'Pass'],
    ['FriendRequestAnswersTest', 'Sender sees accept or decline; can ask again; answers only shown to the sender; invited member sees people to befriend.', 'M10', '5', 'Pass'],
    ['CommunitiesTest', 'Starting a community makes you its owner; two families with their own communities cannot see each other; a code lets a family into that community only; codes work once; outsiders cannot reach posts, people, chats or books; leaving; members list.', 'M10', '7', 'Pass'],
    ['HubReactionsTest', 'One emoji per person; reactions separate from likes; only offered emoji accepted.', 'M10', '3', 'Pass'],
    ['ContactSettingsTest', 'Favourites pinned; blocking stops messages both ways and hides people from search and feed; chat background.', 'M10 (FR45)', '5', 'Pass'],
    ['IndependentAccountTest', 'Teenager gets an independent account and a profile; parent account has no profile yet; unknown type rejected.', 'M11', '3', 'Pass'],
    ['SignUpWithoutEmailTest', 'Sign up without email then sign in with name and PIN; duplicate name and PIN refused.', 'M1, M11', '2', 'Pass'],
    ['StarterLibraryTest, DefaultBooksInstallTest', 'New accounts get private copies of the 15 default books once; old starters removed; each book gets fitting music.', 'M11 (FR47)', '7', 'Pass'],
    ['SettingsAdviceTest', 'Recorded choices become tips without AI; bad signal values rejected.', 'M12', '2', 'Pass'],
    ['TipLearningTest', 'A tip that keeps being skipped stops coming; an applied tip that helped is learned from; Gemini reviews within the guardrails; without Gemini the learned order is used.', 'M12', '4', 'Pass'],
    ['RecommendationTest', 'Recommends from the family\'s own library with a reason; only your own children.', 'M13', '2', 'Pass'],
    ['DeleteBookInUseTest', 'A book a child is partway through cannot be deleted; finished, never played or long-abandoned books can.', 'M3', '4', 'Pass'],
    ['ContentListSpeedTest', 'The list marks default books and needs few queries.', 'M3', '1', 'Pass'],
    ['NarratorVoiceTest', 'Only the two voices; retired voices move to the nearest.', 'M2', '2', 'Pass'],
    ['MusicGenreTaggingTest, MusicTasteSyncTest, MusicTrackOrderTest', 'Gemini genre tagging with two listens; music-taste sync and its privacy; track order.', 'M6, M8', '10', 'Pass'],
    ['DrawDefaultBooksTest, DrawMissingPicturesTest', 'Missing pictures are drawn and shared with copies; failed runs finish next time.', 'M4', '5', 'Pass'],
    ['ExampleTest', 'The application responds.', '-', '1', 'Pass'],
  ], [2.1, 3.6, 1, 0.6, 0.7], { size: 17 }));
  add(P('Frontend tests (Table 9.4) use flutter_test to check widgets and helpers without a phone. Several tests run at more than one screen width, which is why 117 test cases ran.'));
  add(T(9, 'Frontend unit and widget tests.', ['Test file', 'What it checks', 'Tests', 'Result'], [
    ['adaptive_layout_test', 'Layouts at different widths and text sizes, scrolling titles, reduced motion, 48 dp taskbar.', '11', 'Pass'],
    ['audio_safety_test', 'Volume ceiling, warning level, fades of at least 300 ms, PIN to enter Child Mode.', '5', 'Pass'],
    ['guide_test', 'Paige guide engine: steps, waiting steps, skip, remembering, overlay at several widths, blocked page.', '8', 'Pass'],
    ['child_guide_test', 'Child tour starts once and moves on when a mood is picked.', '2', 'Pass'],
    ['welcome_page_test', 'Welcome, language, about, who and account screens at 320 px and wider.', '4', 'Pass'],
    ['guardian_pin_dialog_test', 'PIN exit never leaves a black screen; a wrong PIN keeps the dialog open.', '3', 'Pass'],
    ['whole_words_text_test', 'Words are never split across lines.', '2', 'Pass'],
    ['music_taste_test', 'Reading song titles in many languages and scripts, music versus non-music videos, genre lookup (M8).', '61', 'Pass'],
    ['piano_synth_test', 'Piano notes and recording (M8).', '4', 'Pass'],
    ['quran_pack_test', 'Al-Quran pack: all 114 chapters and 6236 verses listed, each chapter\'s file and size, Malay meanings, search, HTTPS download link, licences, and broken data does not crash the player (M9).', '13', 'Pass'],
    ['community_model_test', 'Communities and the community an invite code opens are read safely from the server (M10).', '3', 'Pass'],
    ['widget_test', 'The app starts.', '1', 'Pass'],
  ], [2, 4, 0.7, 0.7], { size: 18 }));

  add(H2('9.4 System Testing'));
  add(P('System test cases check each functional requirement of this subtitle from the user\'s side. "Auto" means the case is covered by an automated feature test that passed. "Manual" means it was done by hand on the running app while the user manual screenshots were made (Flutter web build with a local backend). [[Re-run the manual cases on the Android release and update this column.]]'));
  add(T(9, 'System test cases for the Visual Playlist requirements.', ['ID', 'FR', 'Steps', 'Expected result', 'Result'], [
    ['ST01', 'FR40', 'Start a community, create a code, redeem it on a second account. A third account starts its own community.', 'The first two share a community and are friends with a chat. The third cannot see their posts or find them. A signed-out feed request is refused.', 'Pass (auto + manual)'],
    ['ST02', 'FR41', 'Search, send, accept and decline requests between two accounts; remove a friend.', 'Both friend lists update; sender sees the answer.', 'Pass (auto + manual)'],
    ['ST03', 'FR42', 'Send text, a book, and both in a direct chat and a group chat.', 'Messages appear; unread count rises and clears when opened.', 'Pass (auto + manual)'],
    ['ST04', 'FR43', 'Post a book and text; react and comment from a second account; delete as author.', 'Post visible to members; one emoji per person; author can delete.', 'Pass (auto + manual)'],
    ['ST05', 'FR44', 'Save a shared book from the feed; edit the copy.', 'Copy is private in the library; original unchanged.', 'Pass (auto)'],
    ['ST06', 'FR46', 'Register a caregiver account and an independent account.', 'Independent account opens its own taskbar with no Child Mode.', 'Pass (auto + manual)'],
    ['ST07', 'FR48', 'Sign in with a fresh account of each type.', 'Paige tour starts once and rings each part.', 'Pass (auto + manual)'],
    ['ST08', 'FR49', 'In the child tour, pick a mood; skip a tour; replay from the mascot.', 'Hands-on step moves on by itself; skip ends; replay starts again.', 'Pass (auto + manual)'],
    ['ST09', 'FR50', 'Read a book, go back a page and change the speed.', 'Saved session shows the back count and new speed.', 'Pass (auto)'],
    ['ST10', 'FR51', 'Add sessions with lots of going back and pausing.', 'A slower reading speed tip with a reason.', 'Pass (auto + manual)'],
    ['ST11', 'FR52', 'Skip one kind of tip several times; apply a tip and add 3 better sessions.', 'Skipped kind stops appearing; applied tip counted as helped.', 'Pass (auto)'],
    ['ST12', 'FR53, FR54', 'View tips with Gemini on, then with Gemini off.', 'At most 3 tips with simple reasons; with Gemini off, learned order is shown.', 'Pass (auto)'],
    ['ST13', 'FR55', 'Skip a tip; apply another.', 'Skip changes nothing; apply changes only that setting; helped count shown.', 'Pass (auto + manual)'],
    ['ST14', 'FR56, FR57', 'Finish one book and stop another early; check recommendations.', 'Finished book\'s similar books rank higher.', 'Pass (auto)'],
    ['ST15', 'FR58', 'Two children read A and liked B; a third child likes A.', 'B is suggested to the third child.', 'Pass (auto)'],
    ['ST16', 'FR59', 'Add a new child and pick a mood.', 'List is not empty and picks fit the mood.', 'Pass (auto + manual)'],
    ['ST17', 'FR60', 'Finish a book; view the list.', 'Finished book moves down; top 3 are varied.', 'Pass (auto)'],
    ['ST18', 'FR61', 'View recommendations; request another family\'s child.', 'Each pick has a reason; other child refused; Today\'s pick shows on child home.', 'Pass (auto + manual)'],
  ], [0.6, 0.9, 2.4, 2.4, 1.1], { size: 17 }));

  add(H2('9.5 Error Handling'));
  add(P('Table 9.6 shows how the system handles errors. In every case the user gets a clear message and the app stays in a safe state (FR19).'));
  add(T(9, 'Error handling scenarios.', ['Scenario', 'System response', 'Evidence'], [
    ['No internet', 'A friendly message to check Wi-Fi; typed text is kept; audio does not jump.', 'Manual'],
    ['Wrong PIN at Child Mode exit', 'Dialog stays open with an error; never a black screen.', 'guardian_pin_dialog_test'],
    ['Gemini off or failing (tips)', 'Learned tips shown with the rules\' reasons.', 'TipLearningTest'],
    ['Gemini fails while making a story', 'Clear message; no half-made book is saved.', 'FR64 (teammate)'],
    ['Picture generation stops part-way', 'Missing pictures are redrawn later in the background.', 'DrawMissingPicturesTest'],
    ['Invalid invite code / used code / own code', '"Invite code not found" / "already used" / cannot accept own invite.', 'Manual, InviteController'],
    ['Messaging or requesting a person who blocked you', '"You can\'t message this person." / "You can\'t send a request to this person."', 'ContactSettingsTest'],
    ['Empty post', '"Add a story or some text".', 'Manual, HubController'],
    ['Deleting a book a child is reading', 'Refused with an explanation (IN_USE).', 'DeleteBookInUseTest'],
    ['Asking for another family\'s child or book', '"Child profile not found" / not found; nothing is revealed.', 'RecommendationTest, AudiobookVisibilityTest'],
    ['Impossible session values', 'Rejected by validation; not used for tips.', 'SettingsAdviceTest'],
    ['Music access not allowed', 'Nothing is read; recommendations still work without music taste.', 'MusicTasteSyncTest, BookRecommenderTest'],
  ], [2.2, 3.4, 1.8], { size: 18 }));

  add(H2('9.6 User Acceptance Testing'));
  add(H3('9.6.1 Objectives'));
  add(P('The UAT aimed to find out whether autistic users can use the main features of the app with little help, whether the sound and visuals feel comfortable, and whether they like the app and would use it again.'));
  add(H3('9.6.2 Participants, Setting and Ethics'));
  add(P('The session took place on Friday, 11 December 2026, from 10:00 a.m. to 11:30 a.m., at a pondok (residential religious school) for persons with disabilities (OKU) in Nilai, Negeri Sembilan, arranged through the supervisor. Nine autistic teenagers and young adults took part (P1 to P9), aged 15 to 25 and mostly about 18. Eight answered the questions. P9 has high support needs and could not respond to questions, so he was observed only and is left out of the answer counts. Each participant used the app one at a time on the researcher\'s Android phone, because most of them do not own a phone, with the researcher beside them (Figure 9.1). Permission was given by [[the pondok management / guardians]], and sessions were video recorded for analysis. Faces of participants are blurred in this report and no names are used; participants are called P1, P2 and so on.'));
  add(Frow(9, [PH + 'uat4_blur.jpg', PH + 'uat5_blur.jpg'], 'User acceptance session at the pondok in Nilai (participants\' faces blurred).', 3.0, 2.2));
  add(H3('9.6.3 Procedure and Instrument'));
  add(P('Because the participants are teenagers with autism and some have limited speech or reading, a long questionnaire was not suitable. Each participant did five short tasks (Table 9.7) while the researchers observed. After each task the researcher asked two to five short questions in Malay (or English), and the participant answered by speaking, pointing or nodding, using three simple choices (for example Happy / Okay / Sad, or Yes / A little / No). The full 25-question bilingual instrument is in Appendix C. Answers were recorded from the videos into the feedback spreadsheet after the session.'));
  add(T(9, 'UAT tasks.', ['Task', 'What the participant did', 'Questions', 'Features tested'], [
    ['1. Listen to a story with music', 'Played a default book with background music.', 'A1 to A8', 'M5 player, M6 music, sensory safety'],
    ['2. The reading screen', 'Followed the read-along words and turned pages.', 'A9 to A13', 'M5 read-along, M2 settings, illustrations'],
    ['3. An interactive story', 'Answered a question in an interactive book.', 'A14, A15', 'M9 interactive books'],
    ['4. Piano and Al-Quran', 'Played the piano and listened to a chapter.', 'A16, A17', 'M8 piano, M9 Al-Quran'],
    ['5. Getting around the app', 'Followed Paige and found screens using the taskbar.', 'A18 to A20', 'M11 tour, navigation, M13 Today\'s pick'],
    ['Wrap-up', 'Said what they liked and would change.', 'A21 to A25', 'Overall acceptance'],
  ], [1.8, 2.6, 1, 2.2]));
  add(P('The researchers also filled in an observation checklist (B1 to B10) for every participant while watching the videos with sound (Table 9.8), so that behaviour, not only answers, is counted. Both subtitles used the same instrument and the same results sheet.'));
  add(T(9, 'Observation checklist used with the videos.', ['Item', 'What was observed'], [
    ['B1 to B4', 'Signs that the music may not be safe: covering ears or moving away, flinching or startling, asking to stop, more stimming or rocking than at the start.'],
    ['B5 to B8', 'Signs of comfort and engagement: calm during the music, focused on the story, use of the music volume slider, finishing the story.'],
    ['B9', 'How many times the participant needed help, and with what.'],
    ['B10', 'Minutes to finish each task, as a measure of how quickly each screen was understood.'],
  ], [1.2, 5.4]));
  add(H3('9.6.4 Results'));
  add(P('Counts of answers are out of the 8 participants who answered (P1 to P8). Observations are out of all 9. All 8 did all five tasks, including both the piano and the Al-Quran, and all 9 finished the story without stopping early.'));
  add(T(9, 'UAT task results (P1 to P8).', ['Task', 'Done', 'Median minutes (range)', 'Main observations'], [
    ['1. Listen to a story with music', '8 of 8', '3 (1 to 4)', 'All calm. No one covered their ears, startled or asked to stop. No one changed the music volume.'],
    ['2. The reading screen', '8 of 8', '2 (1 to 5)', 'All 8 said the words were big enough and the highlight helped. Some needed help to replay a page.'],
    ['3. An interactive story', '8 of 8', '2 (1 to 5)', 'All 8 liked choosing what happens. Choosing an answer was "okay" for 5.'],
    ['4. Piano and Al-Quran', '8 of 8', '2.5 (1 to 5)', 'The Al-Quran was rated happy by all 8. Four needed help tapping the piano keys.'],
    ['5. Getting around the app', '8 of 8', '3 (3 to 4)', 'Most rated the mascot and the buttons "okay". One needed help moving between pages.'],
  ], [2, 0.8, 1.3, 3.2], { size: 18 }));
  const uat = {"A1": [8, 0, 0, 0], "A2": [8, 0, 0, 0], "A3": [8, 0, 0, 0], "A4": [8, 0, 0, 0], "A5": [3, 5, 0, 0], "A6": [5, 3, 0, 0], "A7": [8, 0, 0, 0], "A8": [6, 0, 0, 2], "A9": [8, 0, 0, 0], "A10": [8, 0, 0, 0], "A11": [8, 0, 0, 0], "A12": [3, 3, 0, 2], "A13": [8, 0, 0, 0], "A14": [3, 5, 0, 0], "A15": [8, 0, 0, 0], "A16": [2, 6, 0, 0], "A17": [8, 0, 0, 0], "A18": [2, 6, 0, 0], "A19": [2, 6, 0, 0], "A20": [5, 0, 0, 3], "A21": [8, 0, 0, 0], "A22": [3, 5, 0, 0]};
  const qs = JSON.parse(fs.readFileSync(__dirname + '/uat_q.json', 'utf8')).slice(1);
  add(T(9, 'UAT answers by question (number of participants, n = 8).', ['No.', 'Question', 'Positive', 'Neutral (Okay / Maybe)', 'Negative', 'Don\'t know'],
    qs.filter(r => uat[r[0]]).map(r => [r[0], r[3], ...uat[r[0]].map(String)]), [0.55, 3.3, 0.8, 1.0, 0.8, 0.8], { size: 17 }));
  add(P('Positive means Happy, Yes, Just right, Calm, or No for the questions where "no" is the good answer (A1 to A3, A7 and A20). No participant chose a sad face or a negative answer on any question. A "Don\'t know" usually meant the participant could not think of an answer or did not understand the question, so it is reported as given and not counted for or against the app.'));
  add(P('In the observations, none of the 9 covered their ears, startled, asked to stop or became more restless (B1 to B4), and all 9 looked calm during the music and stayed focused on the story (B5, B6). Four participants put a hand on their forehead or head while reading; with sound and in context this looked like a normal reading habit, not discomfort. Each participant who answered needed help 4 to 7 times (median 5). About four of these were the researcher introducing the three kinds of books and the piano. The rest were mostly tapping the piano keys and replaying a story or page. P9 was guided through every step (15 times) but was calm, focused and finished the story.'));
  add(H3('9.6.5 Open Answers and Discussion'));
  add(P('**What participants liked most (A23):** the audiobooks (4), the Al-Quran (3) and the piano (1).'));
  add(P('**What they did not like or found uncomfortable (A24):** no dislike was named. Two said no and six said they did not know.'));
  add(P('**What they would change (A25):** all eight said they did not know. This question was hard for the group.'));
  add(P('**Discussion:** the sensory-safety rules held up. The volume ceiling and fades kept the music comfortable, since no one found it too loud or surprising and no sign of distress was seen (A1 to A3, B1 to B4). Read-along and text size worked well: all 8 said the words were big enough, the highlight helped and the pages turned at a good speed (A9 to A11). Acceptance was high, with all 8 saying they liked the app and no one saying they would not use it again. Ease of use is the weakest area. The mascot, the buttons and choosing answers were mostly "okay" rather than "happy", and most help was needed with the piano keys and replaying. The caregiver made the same point (Section 9.7). Changes to consider are a clearer replay button, a hint on how to play the piano, and fewer items on the Stories screen (NFR1).'));
  add(H3('9.6.6 Limitations of the UAT'));
  add(bullets([
    'The group was small and from one pondok, so the results describe this group and cannot be generalised. P9 could not answer, so his results are observations only.',
    'The session was short (about 90 minutes for all participants), so it measures first use, not long-term benefit.',
    'Answers were simplified to three choices and some were given by pointing, so the researcher\'s interpretation matters; the videos were used to reduce this.',
    'The adaptive features (smart tips and recommendations) need several sessions of history, so they could not be judged in one session; Today\'s pick was seen only with default books.',
    'Music-taste tracking was not tested with participants, because most teenagers at the pondok do not have their own phones.',
  ]));

  add(H2('9.7 Caregiver Evaluation'));
  add(P('One caregiver tried the caregiver side of the app: an ustaz (teacher) at the pondok who looks after the autistic teenagers every day. He filled in the caregiver part of the shared testing instrument, which has 18 statements rated from 1 (strongly disagree) to 5 (strongly agree) and five open questions (Table 9.11). He did not wish to be photographed or recorded.'));
  add(T(9, 'Caregiver questionnaire answers (one caregiver, a teacher at the pondok).', ['Area', 'Statement', 'Score'], [
    ['Music safety', 'C1 to C6: comfortable volume, no sudden loud parts, gentle fades, music matched the story, helpful tags, trust in the loud-music warning.', '5 each'],
    ['Usefulness', 'C7 The app helps my child enjoy listening to stories.', '5'],
    ['', 'C8 Choosing or uploading calm background music is useful.', '5'],
    ['', 'C9 The AI-made audiobooks suit my child\'s age and reading level.', '5'],
    ['', 'C10 The listening insights and smart tips help me understand what works for my child.', '3'],
    ['Ease of use', 'C11 It was easy to set up a profile and change my child\'s settings.', '4'],
    ['', 'C12 It was easy to make or upload an audiobook.', '3'],
    ['', 'C13 The Guardian PIN made me feel in control of what my child can access.', '5'],
    ['', 'C14 I could use the app without help after the mascot tour.', '5'],
    ['Overall acceptance', 'C15 My child would want to use this app again.', '4'],
    ['', 'C16 I would use this app with my child at home.', '4'],
    ['', 'C17 I would recommend this app to other families of autistic children.', '5'],
    ['', 'C18 I feel my child\'s information is kept private.', '5'],
  ], [1.5, 4.5, 0.8], { size: 18 }));
  add(P('He agreed (4 or 5) with 16 of the 18 statements, and the median score was 5. The two neutral scores were on my modules: the insights and smart tips (C10) and making or uploading a book (C12). His open answers explain why. Nothing about the music bothered the children (C19), and they reacted best to the audiobooks, the Al-Quran and the piano (C20). He found the Al-Quran most useful and the community hub least useful so far, because he had not yet used it with other caregivers, although he could see it being useful later, like WhatsApp (C21). It was his first time using the app, so he could not yet say what would stop him using it regularly (C22), and the one change he suggested was a simpler interface (C23).'));
  add(P('These answers fit the design. Smart tips only appear after several listening sessions, and the community hub needs other families, so neither can show its value in one visit. The suggestion for a simpler interface matches what the UAT found about the buttons and the mascot. The result must still be read with care: it comes from one caregiver, who is a teacher rather than a parent and who knew the researchers. The larger study planned in AP1 is still needed:'));
  add(numbered([
    'Recruit 5 or more caregivers or teachers of autistic children through the supervisor\'s network.',
    'Each caregiver does five tasks: create a child profile and settings, upload or generate a book, open Child Mode and exit with the PIN, read insights and act on a smart tip, and start a community and share a book.',
    'Each caregiver fills in the System Usability Scale (Brooke, 1996). The score is SUS = 2.5 × [Σ(odd item − 1) + Σ(5 − even item)], from 0 to 100, and a score of 68 or more is above average (Lewis, 2018).',
    'A short interview asks whether the tips and recommendations were useful and trusted.',
  ]));

  add(H2('9.8 Requirements Validation Summary'));
  add(P('All 21 non-functional requirements were tested with a measurement, a test or an inspection (Table 9.12). Sixteen are met and five are partly met. The five gaps are small and each has a reason: keeping the child screens useful after the scope grew (NFR1, NFR3), Gemini narration giving no word timings (NFR4), Android only giving song titles, not genres (NFR17), and the cost of a second narration voice (NFR18). Timings were taken on a test server on the same computer, so a real phone on mobile data will be a little slower.'));
  add(T(9, 'Validation of the non-functional requirements.', ['NFR', 'Target', 'How it was checked', 'Result', 'Evidence'], [
    ["NFR1", "Large buttons, calm colours, few elements per screen", "Tappable elements counted and measured on the emulator", "Partly met", "Child Home and the player have 10 elements, all at least 60 dp tall, in a pastel palette. The Stories screen has 14 elements and a 40 dp Back button."],
    ["NFR2", "Create a profile and assign content in three steps or fewer", "Walk-through on the emulator with a new account, counting taps", "Met", "Two steps: tap Add your first child, fill in the details and tap Save."],
    ["NFR3", "Adjustable text size, touch targets of at least 48 dp", "Emulator measurement, adaptive_layout_test", "Partly met", "Text size is saved and the player has Smaller and Bigger buttons. The Stories Back button (40 dp) and two caregiver icons (36 dp) are below 48 dp."],
    ["NFR4", "Word-by-word read-along with the audio", "Timing of 3 narration clips against the real pauses", "Partly met", "The highlight follows the voice, on average 0.38 s off and at most 0.64 s, because Gemini narration gives no word timings."],
    ["NFR5", "Fade-in of at least 300 ms, no jump above the ceiling", "Unit tests (audio_safety_test) and code inspection", "Met", "Fades of 400 ms, and background music can never go above 60%."],
    ["NFR6", "Slow page transitions, no moving text with reduced motion", "Code inspection", "Met", "Pages change with a slow 480 ms eased slide."],
    ["NFR7", "Playback starts within 2 s", "6 timed runs on the emulator", "Met", "Median 0.77 s (0.73 to 0.79 s)."],
    ["NFR8", "Speed and volume changes within 250 ms", "20 speed and 20 volume changes timed in a test build", "Met", "All 40 applied within 1 ms."],
    ["NFR9", "Recover from network drops without abrupt audio", "Server link cut 2 s into a page on the emulator", "Met", "The playing page finished normally because its clip was already downloaded."],
    ["NFR10", "Hashed PIN, PIN to enter and exit Child Mode", "Automated tests and code inspection", "Met", "PINs are hashed with bcrypt and checked with Hash::check."],
    ["NFR11", "AI content private until shared", "Automated feature tests (AudiobookVisibilityTest, 10 tests)", "Met", "Other caregivers cannot see or change a book unless it is shared on purpose."],
    ["NFR12", "One Flutter codebase, Android release", "Building and running the app", "Met", "One Flutter codebase. A release APK was built and run on an Android emulator."],
    ["NFR13", "Code organised by module, tests for every new module", "Code inspection and a check of the test folders", "Met", "M8 to M13 each have automated tests."],
    ["NFR14", "English and Malay", "Automated count of the string tables", "Met", "818 English and 818 Malay entries, none missing."],
    ["NFR15", "No child details sent to AI", "Code inspection of every Gemini request", "Met", "Stories send only the topic, age group, page count and language. Tips send age, listening numbers and settings, never a name or ID."],
    ["NFR16", "Community content for members only, books private by default", "API calls and automated feature tests", "Met", "The Hub feed returned 401 without sign-in, and another community's feed, posts and people returned 404."],
    ["NFR17", "Music taste stores only genre counts", "Code and database inspection", "Partly met", "The server stores only child, day, genre and count. On the phone, titles wait in a small log until the app turns them into counts."],
    ["NFR18", "A fallback for every AI step", "Server started with no Gemini key, TipLearningTest", "Partly met", "Stories, tips, tagging and pictures all fall back. Narration has no backup voice."],
    ["NFR19", "A reason with every tip and recommendation", "API calls after 20 recorded listening sessions", "Met", "All tips and recommendations came with a reason in English and Malay."],
    ["NFR20", "Tips and recommendations in about 2 s, no external ML service", "10 timed calls of each", "Met", "Recommendations median 0.68 s, smart tips median 0.71 s, all in plain PHP."],
    ["NFR21", "Cloud deployment with HTTPS", "Requests to the live server from outside Railway", "Met", "Answered over HTTPS in 0.41 s with a valid certificate, and plain HTTP is redirected to HTTPS."],
  ], [0.6, 1.7, 1.6, 0.8, 2.3], { size: 16 }));
  return o;
}

function ch10() {
  const o = []; const add = (...x) => x.forEach(i => Array.isArray(i) ? o.push(...i) : o.push(i));
  add(H1('10.0 Conclusion'));
  add(H2('10.1 Achievement of Objectives'));
  add(T(10, 'Achievement of the project objectives.', ['Objective', 'Status', 'Evidence'], [
    ['Common 1: identify autism-friendly requirements', 'Achieved (AP1)', 'Literature review, product review and survey (Chapters 4 and 6).'],
    ['Common 2: design and develop the system', 'Achieved', '13 modules built, tested and deployed (Chapters 7 and 8).'],
    ['Common 3: evaluate usability and acceptance', 'Achieved (small sample)', '232 automated tests passed, 18 system test cases, UAT with 9 autistic teenagers (no signs of discomfort, all 8 who answered liked the app), and one caregiver who agreed with 16 of 18 statements. A larger caregiver study is still needed (Chapter 9).'],
    ['Subtitle 1: audio and visual design principles', 'Achieved (AP1)', 'Design drivers and rules (Sections 4.1.6 and 4.1.7) applied in Section 8.7.'],
    ['Subtitle 2: analyse existing apps', 'Achieved (AP1)', 'Tables 4.2 and 4.3.'],
    ['Subtitle 3: visual playlist, child navigation, caregiver personalisation', 'Achieved', 'M1, M2, M3, M7 and Child Mode, using the M5 player (Sections 7.8 and 8.5.1). UAT tasks 1, 2 and 5 with autistic teenagers (Section 9.6).'],
    ['Subtitle 4: adaptive and social features', 'Achieved', 'M10, M12 and M13 (Sections 8.5.2, 8.5.4 and 8.5.5) with their tests (Sections 9.2 to 9.4). Today\'s pick (M13) was used by the teenagers in UAT task 5.'],
  ], [2.6, 1.3, 3.4]));
  add(H2('10.2 Summary of the Work'));
  add(P('This project set out to build an audiobook app that is safe and comfortable for autistic users. AP1 found from 21 recent studies, four existing apps and 89 survey responses that autistic users need predictable sound and visuals, settings for each child, and caregivers in control, and that no existing app offers these together. AP2 turned the design into a working system of 13 modules, deployed to the cloud and used by autistic teenagers at a pondok in Nilai.'));
  add(P('Under the Visual Playlist subtitle, AP2 added three modules. The Community Hub lets each family start a private community and invite others with a code, a place to make friends, chat and share books, with books private by default and a private copy when saving a shared book. AI Adaptive Settings turns simple session signals into at most three setting tips, learns from the user\'s choices and from whether listening improved using Thompson sampling, and uses Gemini only to choose and word tips inside guardrails. Book Recommendations combines content-based and collaborative filtering, popularity, mood, difficulty, age and music taste, keeps the list varied with MMR and explains every pick. All parts are covered by automated tests, which passed (115 backend and 117 frontend).'));
  add(H2('10.3 Contributions'));
  add(bullets([
    'A complete, deployed audiobook system for autistic users in Malaysia that combines sensory-safe playback, a visual playlist, per-child settings, AI content and safe sharing in English and Malay.',
    'An explainable adaptive-settings method for autistic users that keeps the caregiver in control: rules, a Thompson-sampling learner that learns from both choices and outcomes, and an AI review step that cannot add tips or change values.',
    'A lightweight hybrid recommender with reasons that works from the first session and needs no external machine-learning service.',
    'A tested set of privacy rules for children\'s content in a community setting (private by default, members only, blocking, no names sent to AI, only genre counts for music taste).',
    'A simple UAT instrument for autistic teenagers in Malay and English, based on short tasks, observation and three-choice answers.',
  ]));
  add(H2('10.4 Limitations'));
  add(bullets([
    'Only one caregiver, a teacher at the pondok, evaluated the caregiver features, so his answers cannot be generalised to parents.',
    'The UAT group was small and the session short, so long-term effects on engagement or comprehension are not shown.',
    'Smart tips and recommendations were tested with unit and feature tests and sample data, but not yet with weeks of real listening.',
    'The release is Android only; music-taste tracking also needs Android and the user\'s own phone.',
    'The app depends on Gemini for new stories, pictures and narration, which has a running cost and may change.',
  ]));
  add(H2('10.5 Future Work'));
  add(bullets([
    'Run the caregiver evaluation with five or more parents, with SUS and interviews, and a longer study (for example four weeks) to see whether smart tips and recommendations improve completion and comfort.',
    'Use the UAT results to adjust default settings, wording and the tour.',
    'Release on the Google Play Store and build the iOS version.',
    'Add a teacher or centre account that manages a group of children, for schools and pondok.',
    'Let caregivers report or hide community posts, and add moderation tools before opening the community more widely.',
    'Allow the app to play saved books offline.',
  ]));
  add(H2('10.6 Commercialisation'));
  add(P('The app can be offered to three groups: families of autistic children, autistic teenagers who use it alone, and organisations such as special education classes, therapy centres, NGOs and pondok for OKU. A possible model is:'));
  add(T(10, 'Possible commercialisation model.', ['Item', 'Proposal'], [
    ['Free tier', 'The full player, Child Mode, settings, the 15 default books, the Al-Quran pack and the community, so every family can use the core app.'],
    ['Premium for families', 'A small monthly fee for AI books with pictures and narration, music upload and analysis, which have a real AI cost.'],
    ['Licence for organisations', 'A yearly licence per centre with a teacher account, group insights and support, possibly funded by CSR or grants for OKU.'],
    ['Partnerships', 'Work with autism associations and special education teachers to create and check Malay stories, which also grows the shared library.'],
    ['Costs', 'Cloud hosting and pay-per-use AI. Saving narration and pictures so they are made only once keeps the AI cost low.'],
    ['Strengths', 'Designed for autism, bilingual, explainable personalisation, members-only sharing.'],
    ['Risks', 'AI cost and policy changes, protecting children\'s data, and the need for research evidence before making claims about learning.'],
  ], [1.6, 5]));
  add(H2('10.7 Closing Remarks'));
  add(P('The project shows that one app can combine sensory safety, personalisation that adapts with the user, caregiver control and safe sharing for autistic users. With a larger caregiver evaluation and a longer study, the system can become a useful tool for inclusive learning for autistic children and teenagers in Malaysia.'));
  return o;
}

function refs() {
  const R = [
    'Abbott, N., Nip, I., & Love, T. (2024). Rate of speech affects the comprehension of pronouns in children with developmental language disorder. __Frontiers in Language Sciences, 3__, 1394742. https://doi.org/10.3389/flang.2024.1394742',
    'Agrawal, S., & Goyal, N. (2017). Near-optimal regret bounds for Thompson sampling. __Journal of the ACM, 64__(5), Article 30. https://doi.org/10.1145/3088510',
    'Bonifacci, P., Tobia, V., Bernabini, L., & Marzocchi, G. M. (2022). Text-to-speech applications to reduce mind wandering in students with dyslexia. __Journal of Learning Disabilities__. https://doi.org/10.1177/00222194211035225',
    'Brooke, J. (1996). SUS: A "quick and dirty" usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.), __Usability evaluation in industry__ (pp. 189–194). Taylor & Francis.',
    'Camino-Alarcón, J., Robles-Bello, M. A., Valencia-Naranjo, N., & Sarhani-Robles, A. (2024). A systematic review of treatment for children with autism spectrum disorder: The sensory processing and sensory integration approach. __Children, 11__(10), 1222. https://doi.org/10.3390/children11101222',
    'Carbonell, J., & Goldstein, J. (1998). The use of MMR, diversity-based reranking for reordering documents and producing summaries. In __Proceedings of the 21st Annual International ACM SIGIR Conference on Research and Development in Information Retrieval__ (pp. 335–336). https://doi.org/10.1145/290941.291025',
    'Clinton-Lisell, V. (2022). Reading and listening comprehension: A meta-analysis. __Review of Educational Research, 92__(4), 543–582. https://doi.org/10.3102/00346543211060871',
    'Constantin, A., Alexandru, C., Korte, J., Wilson, C., Fails, J. A., Sim, G., Read, J. C., & Eriksson, E. (2024). Designing interactive technology to support children with autism. In __Extended Abstracts of the CHI Conference on Human Factors in Computing Systems__ (Article 431). https://doi.org/10.1145/3613905.3638192',
    'Gemini Team, Google. (2023). __Gemini: A family of highly capable multimodal models__ (arXiv:2312.11805). arXiv. https://arxiv.org/abs/2312.11805',
    'Gonçalves, C. G., & Monteiro, R. A. (2023). Autism spectrum disorder and auditory sensory alterations: A systematic review on the integrity of cognitive and neuronal functions related to auditory processing. __Journal of Neural Transmission, 130__, 325–408. https://doi.org/10.1007/s00702-023-02595-9',
    'Google. (2024). __Gemini API documentation__. Google AI for Developers. https://ai.google.dev/',
    'Jaschke, A. C., Howlin, C., Pool, J., Greenberg, Y. D., Atkinson, R., Bamiou, D.-E., Vasil, J., Greasley, A., Hayward, A., Müllensiefen, D., Walton, A., & Bekinschtein, T. A. (2024). Study protocol of a randomized control trial on the effectiveness of improvisational music therapy for autistic children. __BMC Psychiatry, 24__, Article 637. https://doi.org/10.1186/s12888-024-06086-3',
    'Kadlaskar, G., Mao, P.-H., & Saron, C. D. (2023). Patterns of sensory processing in young children with autism: Differences in autism characteristics, adaptive skills, and attentional problems. __Autism, 27__(3), 723–736. https://doi.org/10.1177/13623613221115951',
    'Kasuya-Ueba, Y., Zhao, S., & Toichi, M. (2020). The effect of music intervention on attention in children: Experimental evidence. __Frontiers in Neuroscience, 14__, 757. https://doi.org/10.3389/fnins.2020.00757',
    'Ke, X., Song, W., Yang, M., Li, J., & Liu, W. (2022). Effectiveness of music therapy in children with autism spectrum disorder: A systematic review and meta-analysis. __Frontiers in Psychiatry, 13__, 905113. https://doi.org/10.3389/fpsyt.2022.905113',
    'Keelor, J. L., Creaghead, N. A., Silbert, N. H., Breit, A. D., & Horowitz-Kraus, T. (2023). Impact of text-to-speech features on the reading comprehension of children with reading and language difficulties. __Annals of Dyslexia, 73__(3), 469–486. https://doi.org/10.1007/s11881-023-00281-9',
    'Lewis, J. R. (2018). The System Usability Scale: Past, present, and future. __International Journal of Human–Computer Interaction, 34__(7), 577–590. https://doi.org/10.1080/10447318.2018.1455307',
    'McConachie, H., Livingstone, N., Morris, C., Beresford, B., Le Couteur, A., Gringras, P., & Parr, J. R. (2023). Piloting a home visual support intervention with families of autistic children and children with related needs aged 0–12. __International Journal of Environmental Research and Public Health, 20__(5), 4401. https://doi.org/10.3390/ijerph20054401',
    'Noetel, M., Griffith, S., Delaney, O., Harris, N. R., Sanders, T., Parker, P., del Pozo Cruz, B., & Lonsdale, C. (2022). Multimedia design for learning: An overview of reviews with meta-meta-analysis. __Review of Educational Research, 92__(3), 413–454. https://doi.org/10.3102/00346543211052329',
    'Perry, N., Boulton, K. A., Hankin, L., Roisenberg, B. B., & Guastella, A. J. (2026). A qualitative study investigating caregiver perspectives of an artificial intelligence assistive device to support daily activities in families with children with autism spectrum disorder. __Digital Health, 12__, 1–14. https://doi.org/10.1177/20552076251411228',
    'Poulsen, R., Williams, Z., Dwyer, P., Pellicano, E., Sowman, P. F., & McAlpine, D. (2025). Auditory environments influence the link between autistic traits and quality of life. __Scientific Reports, 15__. https://doi.org/10.1038/s41598-025-94585-y',
    'Ramirez-Melendez, R., Reyes-Lecuona, A., Mateu-Mollá, J., & Giraldo, S. (2022). Music-enhanced emotion identification of facial emotions in autistic children: A pilot EEG study. __Frontiers in Psychology__. https://pmc.ncbi.nlm.nih.gov/articles/PMC9221118/',
    'Ricci, F., Rokach, L., & Shapira, B. (Eds.). (2022). __Recommender systems handbook__ (3rd ed.). Springer. https://doi.org/10.1007/978-1-0716-2197-4',
    'Russo, D. J., Van Roy, B., Kazerouni, A., Osband, I., & Wen, Z. (2018). A tutorial on Thompson sampling. __Foundations and Trends in Machine Learning, 11__(1), 1–96. https://doi.org/10.1561/2200000070',
    'Schwaber, K., & Sutherland, J. (2020). __The Scrum guide__. https://scrumguides.org/scrum-guide.html',
    'Spiel, K., & Gerling, K. (2021). The purpose of play: How HCI games research fails neurodivergent populations. __ACM Transactions on Computer-Human Interaction, 28__(2), Article 11. https://doi.org/10.1145/3432245',
    'Syriopoulou-Delli, C. K., & Gkiolnta, E. (2022). Review of assistive technology in the training of children with autism spectrum disorders. __International Journal of Developmental Disabilities, 68__(2), 73–85. https://doi.org/10.1080/20473869.2019.1706333',
    'UCL Bartlett. (2021). __Impact of soundscape on people with autism spectrum condition__. University College London. https://www.ucl.ac.uk/bartlett/news/2021/dec/impact-noise-and-soundscape-children-autism-schools',
    'W3C. (2023). __Web Content Accessibility Guidelines (WCAG) 2.2__. World Wide Web Consortium. https://www.w3.org/TR/WCAG22/',
    'Zahari, S. S. A., Jindal, V., & Ansari, S. P. (2025). __Requirements engineering report for the Audiobook for Autism: A MoDoRE-based approach__. University of Malaya.',
    'Zangerle, E., & Bauer, C. (2022). Evaluating recommender systems: Survey and framework. __ACM Computing Surveys, 55__(8), Article 170. https://doi.org/10.1145/3556536',
  ];
  return [H1('Reference'), ...R.map(r => P(r, { align: d.AlignmentType.LEFT, indent: { left: 720, hanging: 720 }, after: 140 }))];
}

function appendix() {
  const o = []; const add = (...x) => x.forEach(i => Array.isArray(i) ? o.push(...i) : o.push(i));
  add(H1('Appendix'));
  add(H2('Appendix A: Source Code'));
  add(P('GitHub repository: https://github.com/scz912/audiobook_system', { align: d.AlignmentType.LEFT }));
  add(P('Backend API (Railway): https://audiobooksystem-production.up.railway.app/api', { align: d.AlignmentType.LEFT }));
  add(H2('Appendix B: User Manual'));
  add(P('A bilingual (English and Chinese) user manual with screenshots of every page, covering installation (Google Play Protect), the personal account, music access, the caregiver account and Child Mode, is provided as a PDF (User_Manual.pdf, 39 pages) in the project deliverables folder. [[Add the shared link to the user manual.]]', { align: d.AlignmentType.LEFT }));
  add(H2('Appendix C: UAT Instrument (English and Malay)'));
  const qs = JSON.parse(fs.readFileSync(__dirname + '/uat_q.json', 'utf8')).slice(1);
  add(table(['No.', 'Task', 'Question (English)', 'Soalan (Bahasa Melayu)', 'Answer options'], qs.map(r => [r[0], r[1], r[3], r[4], r[5] + ' / ' + r[6]]), [0.5, 1.4, 2.1, 2.3, 1.6], { size: 16 }));
  add(H2('Appendix D: Collaboration Letter'));
  add(P('https://drive.google.com/drive/folders/1nfV9x0o46KqdMiSvi-Kcm76ehFzcoHT5?usp=drive_link', { align: d.AlignmentType.LEFT }));
  add(H2('Appendix E: Automated Test Run Output'));
  add(P('Final lines of the backend test run (php artisan test --testdox, 2 January 2027):', { align: d.AlignmentType.LEFT }));
  add(code(['Communities (Tests\\Feature\\Communities)', ' ✔ Starting a community makes you its owner', ' ✔ Two families who start their own communities do not see each other', ' ✔ An invite code lets a family into that community only', ' ✔ A code works once and not for yourself', ' ✔ Outsiders cannot reach posts people or books', ' ✔ Leaving a community', ' ✔ Members list shows the owner first', '...', 'OK (115 tests, 860 assertions)']));
  add(P(' ', { after: 120 }));
  add(P('Final lines of the frontend test run (flutter test, 2 January 2027):', { align: d.AlignmentType.LEFT }));
  add(code(['00:16 +116: test/child_guide_test.dart: a child who has seen it is not shown it again', '00:16 +117: All tests passed!']));
  add(P('Compared with the 19 December 2026 run (108 backend and 101 frontend tests), the 2 January 2027 runs added the 13 Al-Quran pack tests (quran_pack_test) and the private community tests (7 in CommunitiesTest and 3 in community_model_test). All 117 frontend tests and all 115 backend tests (860 assertions) passed, 232 in total. The full test lists are in backend_tests.txt and frontend_tests.txt.', { align: d.AlignmentType.LEFT }));
  add(P(' ', { after: 120 }));
  add(P('The full outputs are saved as backend_tests.txt and frontend_tests.txt next to this report.', { align: d.AlignmentType.LEFT }));
  add(H2('Appendix F: Consent and Privacy Note for the UAT'));
  add(P('[[State who gave permission for the session and the recording (pondok management and/or guardians), how the videos are stored, and that they will be deleted after the project. Attach the permission letter if there is one.]]', { align: d.AlignmentType.LEFT }));
  return o;
}

module.exports = { ch8, ch9, ch10, refs, appendix };
