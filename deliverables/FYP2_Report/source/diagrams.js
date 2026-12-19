// Diagram sources for the FYP 2 report (Mermaid). Rendered by render.js.
module.exports = {
usecase: `flowchart LR
  CG([Caregiver]):::actor
  TU([Independent user<br/>teenager]):::actor
  CH([Child]):::actor
  GM([Gemini AI]):::ext
  subgraph SYS[Modules added in AP2]
    direction TB
    subgraph M10[M10 Community Hub]
      U101([UC10.1 Join community and invite a family])
      U102([UC10.2 Manage friends])
      U103([UC10.3 Chat with friends])
      U104([UC10.4 Post and react in the feed])
      U105([UC10.5 Save a shared audiobook])
    end
    subgraph M11[M11 Accounts]
      U111([UC11.1 Register caregiver account])
      U112([UC11.2 Register independent account])
      U113([UC11.3 Take the first-run tour])
      U115([UC11.5 Skip or replay the tour])
    end
    subgraph M12[M12 AI Adaptive Settings]
      U121([UC12.1 Listen to a book: session recorded])
      U122([UC12.2 View smart tips])
      U123([UC12.3 Apply a tip])
      U124([UC12.4 Edit or skip a tip])
    end
    subgraph M13[M13 Book Recommendations]
      U131([UC13.1 Finish or stop a book])
      U132([UC13.2 View recommended books])
      U133([UC13.3 Open Today's pick])
      U134([UC13.4 Choose today's mood])
    end
  end
  CG --- U101 & U102 & U103 & U104 & U105 & U111 & U113 & U122 & U123 & U124 & U132
  U101 & U103 & U104 & U112 & U113 & U115 & U122 & U132 & U133 & U134 --- TU
  U121 & U131 & U133 & U134 --- CH
  U122 -.- GM
  classDef actor fill:#fff7d6,stroke:#26215c,stroke-width:2px,color:#26215c
  classDef ext fill:#e8f0fe,stroke:#26215c,color:#26215c`,

classes: `classDiagram
  direction LR
  class Caregiver { +uuid caregiver_id
    +string name
    +string account_type
    +string pin_hash
    +bool is_community_member
    +verifyPin(pin) bool }
  class ChildProfile { +uuid child_id
    +string name
    +int age
    +string avatar_emoji }
  class ChildSettings { +string narrator_voice
    +float reading_speed
    +float text_scale
    +bool read_along
    +bool auto_play_next
    +bool reduced_animations }
  class Audiobook { +uuid audiobook_id
    +string title
    +string visibility
    +string book_format
    +uuid source_audiobook_id
    +visibleTo(caregiver)
    +openableBy(caregiver)
    +editableBy(caregiver) }
  class ListeningHistory { +int duration_seconds
    +bool completed
    +string mood
    +int pause_count
    +int back_count
    +int pages_reached
    +float speed_used }
  class Friendship { +string status }
  class Conversation { +string type
    +string title }
  class Message { +string body
    +uuid audiobook_id }
  class HubPost { +string caption }
  class CommunityInvite { +string code
    +string status }
  class AiSuggestion { +json items
    +string confidence }
  class TipLearning { +string scope
    +string arm
    +float alpha
    +float beta }
  class TipOutcome { +string arm
    +json baseline
    +string result }
  class SettingsAdvisor { +advise(sessions, settings) tips
    +summarize(sessions) stats }
  class TipLearner { +rank(child, candidates)
    +recordFeedback(child, arm, status)
    +evaluateOutcomes(child) }
  class BookRecommender { +recommend(books, sessions, context) picks }
  class GeminiService { +reviewSettingTips(context, shortlist)
    +generateStory(prompt) }
  Caregiver "1" --> "*" ChildProfile
  ChildProfile "1" --> "1" ChildSettings
  ChildProfile "1" --> "*" ListeningHistory
  Caregiver "1" --> "*" Audiobook : owns
  ListeningHistory "*" --> "1" Audiobook
  Caregiver "1" --> "*" Friendship
  Conversation "1" --> "*" Message
  Caregiver "1" --> "*" HubPost
  HubPost "*" --> "0..1" Audiobook
  Caregiver "1" --> "*" CommunityInvite
  ChildProfile "1" --> "0..1" AiSuggestion
  ChildProfile "1" --> "*" TipOutcome
  SettingsAdvisor ..> ListeningHistory : reads
  TipLearner ..> TipLearning : updates
  TipLearner ..> TipOutcome : judges
  BookRecommender ..> ListeningHistory : reads
  GeminiService ..> AiSuggestion : words tips`,

seq_tips: `sequenceDiagram
  autonumber
  actor C as Caregiver / Teen
  participant A as Flutter app (Insights)
  participant API as Laravel InsightsController
  participant SA as SettingsAdvisor (rules)
  participant TL as TipLearner (Thompson sampling)
  participant G as Gemini
  participant DB as MySQL
  C->>A: Open Insights and pick a child
  A->>API: POST /insights/child/analyse
  API->>TL: evaluateOutcomes(child)
  TL->>DB: read sessions after applied tips, update Beta beliefs
  API->>DB: last 30 days of listening_history
  API->>SA: advise(sessions, current settings)
  SA-->>API: candidate tips with strength and reason
  API->>API: guardrails: known settings, safe ranges, real changes only
  API->>TL: rank(child, candidates)
  TL-->>API: ranked tips with trust and helped counts
  alt Gemini available
    API->>G: shortlist with ids, numbers and age, no names
    G-->>API: chosen ids with simple reasons
    API->>API: keep only known ids, at most 3, values unchanged
  else Gemini off or fails
    API->>API: use learned order (top 3)
  end
  API->>DB: save ai_suggestions row
  API-->>A: tips with setting, now, new, reason, helped n of m
  C->>A: Apply, Edit or Skip a tip
  A->>API: POST /insights/child/suggestions/apply or dismiss
  API->>DB: update child_settings, apply only
  API->>TL: recordFeedback and startOutcome`,

seq_recs: `sequenceDiagram
  autonumber
  actor U as Child / Teen / Caregiver
  participant A as Flutter app (Home, Insights)
  participant API as RecommendationController
  participant R as BookRecommender
  participant DB as MySQL
  U->>A: Open Home (Today's pick) or Insights
  A->>A: read today's mood and, if allowed, music taste (M8)
  A->>API: POST /insights/{child}/recommendations {mood, taste, limit}
  API->>API: check the child belongs to this caregiver
  API->>DB: family library (visibleTo) and track tags
  API->>DB: everyone's sessions from the last 90 days
  API->>R: recommend(books, sessions, context)
  R->>R: implicit ratings, TF-IDF content score, item-item score
  R->>R: popularity (cold start), mood, difficulty and age fit, music taste
  R->>R: novelty penalty, MMR re-ranking, reason for each pick
  R-->>API: picks with score and reason
  API-->>A: items
  A-->>U: Recommended for you list, or Today's pick card`,

seq_share: `sequenceDiagram
  autonumber
  actor M as Member A
  actor F as Member B
  participant A as Flutter app (Community)
  participant API as Laravel API
  participant DB as MySQL
  M->>A: Share a story (caption and own book)
  A->>API: POST /hub/create {audiobook_id, caption}
  API->>DB: is M a member? is the book editableBy(M)?
  API->>DB: insert hub_posts
  API-->>A: post created
  F->>A: Open Hub
  A->>API: POST /hub/feed
  API->>DB: posts from members, minus blocked people
  API-->>A: feed with shared book (openableBy B)
  F->>A: Tap Save to my library
  A->>API: POST /content/{book}/save-copy
  API->>DB: openableBy(B)? copy book and pages as private, source_audiobook_id = original
  API-->>A: private copy in B's library`,

seq_join: `sequenceDiagram
  autonumber
  actor A1 as Caregiver A
  actor B1 as Caregiver B
  participant APP as Flutter app
  participant API as InviteController / FriendshipController
  participant DB as MySQL
  A1->>APP: Join the community
  APP->>API: POST /community/join
  API->>DB: is_community_member = true
  A1->>APP: Create a new code
  APP->>API: POST /community/invites/create
  API->>DB: insert community_invites (code)
  API-->>APP: code, for example PAIGE7K2
  A1-->>B1: shares the code outside the app
  B1->>APP: Redeem code
  APP->>API: POST /community/invites/accept {code}
  API->>DB: mark invite used, make B a member, accepted friendship A-B, open a direct chat
  API-->>APP: A and B are friends`,

erd_core: `erDiagram
  CAREGIVERS ||--o{ CHILD_PROFILES : has
  CHILD_PROFILES ||--|| CHILD_SETTINGS : uses
  CHILD_PROFILES ||--o{ LISTENING_HISTORY : records
  AUDIOBOOKS ||--o{ LISTENING_HISTORY : played_in
  CAREGIVERS ||--o{ AUDIOBOOKS : owns
  AUDIOBOOKS |o--o{ AUDIOBOOKS : copied_from
  CHILD_PROFILES ||--o| AI_SUGGESTIONS : gets
  CHILD_PROFILES ||--o{ TIP_OUTCOMES : tracks
  CHILD_PROFILES ||--o{ MUSIC_TASTE_COUNTS : counts
  CAREGIVERS { uuid caregiver_id PK
    string name
    string account_type
    string pin
    bool is_community_member }
  CHILD_PROFILES { uuid child_id PK
    uuid caregiver_id FK
    string name
    int age }
  CHILD_SETTINGS { uuid child_id FK
    string narrator_voice
    decimal reading_speed
    decimal text_scale
    bool read_along }
  LISTENING_HISTORY { uuid history_id PK
    uuid child_id FK
    uuid audiobook_id FK
    int duration_seconds
    bool completed
    string mood
    int pause_count
    int back_count
    int pages_reached
    decimal speed_used }
  AUDIOBOOKS { uuid audiobook_id PK
    uuid caregiver_id FK
    uuid source_audiobook_id FK
    string visibility
    string book_format }
  AI_SUGGESTIONS { uuid suggestion_id PK
    uuid child_id FK
    json items
    string confidence }
  TIP_OUTCOMES { uuid outcome_id PK
    uuid child_id FK
    string arm
    json baseline
    string result }
  TIP_LEARNING { bigint id PK
    string scope
    string arm
    double alpha
    double beta }
  MUSIC_TASTE_COUNTS { bigint id PK
    uuid child_id FK
    date day
    string genre
    int plays }`,
erd_comm: `erDiagram
  CAREGIVERS ||--o{ COMMUNITY_INVITES : creates
  CAREGIVERS ||--o{ FRIENDSHIPS : requests
  CAREGIVERS ||--o{ CONVERSATION_PARTICIPANTS : joins
  CONVERSATIONS ||--o{ CONVERSATION_PARTICIPANTS : has
  CONVERSATIONS ||--o{ MESSAGES : holds
  AUDIOBOOKS |o--o{ MESSAGES : shared_in
  CAREGIVERS ||--o{ HUB_POSTS : posts
  AUDIOBOOKS |o--o{ HUB_POSTS : shared_in
  HUB_POSTS ||--o{ HUB_COMMENTS : has
  HUB_POSTS ||--o{ HUB_REACTIONS : has
  CAREGIVERS ||--o{ CONTACT_SETTINGS : sets
  COMMUNITY_INVITES { uuid invite_id PK
    uuid inviter_id FK
    string code
    string status }
  FRIENDSHIPS { uuid friendship_id PK
    uuid requester_id FK
    uuid addressee_id FK
    string status }
  CONVERSATIONS { uuid conversation_id PK
    string type
    string title }
  MESSAGES { uuid message_id PK
    uuid conversation_id FK
    uuid sender_id FK
    text body
    uuid audiobook_id FK }
  HUB_POSTS { uuid post_id PK
    uuid shared_by FK
    uuid audiobook_id FK
    string caption }
  HUB_REACTIONS { uuid post_id FK
    uuid caregiver_id FK
    string emoji }
  CONTACT_SETTINGS { uuid caregiver_id FK
    uuid contact_id FK
    bool is_muted
    bool is_blocked }`,

activity: `flowchart TD
  S([Child or teen finishes a session]) --> R[Save session signals: pages, going back, pauses, Next taps, speed, text size, voice]
  R --> O[Caregiver or teen opens Insights]
  O --> E{Applied tips with 3 or more sessions since?}
  E -- yes --> J[Compare listening wellbeing before and after]
  J --> U[Update Beta belief: helped +1.5 alpha, worse +1.5 beta]
  E -- no --> C
  U --> C[Rules find candidate tips from last 30 days, recent days weigh more]
  C --> G[Guardrails: allowed settings, safe ranges, real changes]
  G --> T[Thompson sampling ranks candidates: score = 0.5 rule strength + 0.5 sampled trust]
  T --> X{Gemini available?}
  X -- yes --> Y[Gemini picks up to 3 and rewrites reasons; unknown ids ignored]
  X -- no --> Z[Keep learned top 3]
  Y --> D[Show tips with reason and helped count]
  Z --> D
  D --> Q{User choice}
  Q -- Apply --> A1[Change only that setting; accepted: alpha +1; start outcome check]
  Q -- Edit --> A2[Apply edited value; edited: alpha +0.5]
  Q -- Skip --> A3[Setting unchanged; dismissed: beta +1]
  A1 --> F([Next session])
  A2 --> F
  A3 --> F`,

architecture: `flowchart LR
  subgraph PHONE[Android phone - Flutter app]
    UI[Caregiver, Child Mode and Personal account screens]
    ST[provider state: Auth, Profiles, Settings, Language]
    AU[just_audio + audio_session: fades, volume ceiling]
    ML[MediaListenerService: YouTube now playing, with permission]
  end
  subgraph RW[Railway cloud]
    API[Laravel 11 REST API, session-token middleware]
    SV[Services: SettingsAdvisor, TipLearner, BookRecommender, GeminiService, StarterLibrary]
    Q[Queue worker: draws pictures]
    DB[(MySQL)]
    VOL[(Volume: covers, pages, narration, music)]
  end
  GEM[Google Gemini: text, image, TTS]
  IT[Apple iTunes Search: song genre lookup]
  UI --> ST --> API
  AU --> VOL
  ML --> IT
  ML --> API
  API --> SV --> DB
  SV --> GEM
  Q --> GEM
  Q --> VOL
  API --> VOL`,

deployment: `flowchart TB
  subgraph DEV[Device: Android 6.0 or later]
    APK[autism_audiobook APK: Flutter release build]
  end
  subgraph CLOUD[Railway project]
    WEB[Web service: start.sh runs migrate, storage link, queue worker, picture jobs, php artisan serve]
    MYSQL[(MySQL plugin)]
    VOLUME[(Persistent volume: storage/app/public)]
  end
  EXT1[Gemini API]
  EXT2[iTunes Search API]
  APK -- HTTPS JSON with Bearer token --> WEB
  WEB --> MYSQL
  WEB --> VOLUME
  WEB -- HTTPS --> EXT1
  APK -- HTTPS song lookup --> EXT2`,

gantt: `gantt
  dateFormat YYYY-MM-DD
  axisFormat %d %b
  todayMarker off
  title AP2 two-week sprints
  section Sprint 1
  Community hub core          :done, s1, 2026-09-14, 14d
  section Sprint 2
  Private books and save copy :done, s2, 2026-10-26, 14d
  section Sprint 3
  Accounts, tours, smart tips, recommendations :done, s3, 2026-11-09, 14d
  section Sprint 4
  Default books, deployment, pondok testing :done, s4, 2026-11-23, 21d
  section Sprint 5
  Results, report, viva :crit, s5, 2026-12-14, 14d`,
};
