from dio import *

LH = 15  # line height in class boxes

def cls_h(attrs, methods, stereo=False):
    return 30 + (14 if stereo else 0) + len(attrs) * LH + (len(methods) * LH + 10 if methods else 0) + 8

def classes(path):
    D = Diagram('Class diagram AP2')
    C = {
        'Caregiver': (['- caregiver_id: UUID', '- name: String', '- email: String [0..1]', '- account_type: Enum', '- pin: String (bcrypt)', '- is_community_member: Boolean'],
                      ['+ register(name, pin, type): Caregiver', '+ login(name, pin): Token', '+ joinCommunity(): void']),
        'CommunityInvite': (['- invite_id: UUID', '- inviter_id: UUID', '- code: String', '- status: Enum', '- accepted_by: UUID'], ['+ create(): String', '+ accept(code): Friendship']),
        'Friendship': (['- friendship_id: UUID', '- requester_id: UUID', '- addressee_id: UUID', '- status: Enum'], ['+ request(): void', '+ respond(accept): void']),
        'ContactSetting': (['- caregiver_id: UUID', '- contact_id: UUID', '- is_favorite: Boolean', '- is_muted: Boolean', '- is_blocked: Boolean'], []),
        'Conversation': (['- conversation_id: UUID', '- type: Enum (direct, group)', '- title: String'], ['+ send(body, audiobook): Message', '+ unreadFor(caregiver): Integer']),
        'Message': (['- message_id: UUID', '- sender_id: UUID', '- body: Text', '- audiobook_id: UUID [0..1]'], []),
        'HubPost': (['- post_id: UUID', '- shared_by: UUID', '- audiobook_id: UUID [0..1]', '- caption: String'], ['+ react(emoji): void', '+ comment(body): HubComment']),
        'HubReaction': (['- post_id: UUID', '- caregiver_id: UUID', '- emoji: String'], []),
        'HubComment': (['- comment_id: UUID', '- post_id: UUID', '- body: Text'], []),
        'Audiobook': (['- audiobook_id: UUID', '- caregiver_id: UUID', '- source_audiobook_id: UUID', '- title: String', '- visibility: Enum', '- book_format: Enum', '- difficulty: Enum'],
                      ['+ visibleTo(c): Boolean', '+ openableBy(c): Boolean', '+ editableBy(c): Boolean', '+ saveCopyFor(c): Audiobook']),
        'ChildProfile': (['- child_id: UUID', '- caregiver_id: UUID', '- name: String', '- age: Integer', '- avatar_emoji: String'], ['+ settings(): ChildSettings', '+ history(): List']),
        'ChildSettings': (['- narrator_voice: String', '- reading_speed: Float', '- text_scale: Float', '- read_along: Boolean', '- auto_play_next: Boolean', '- reduced_animations: Boolean'], []),
        'ListeningHistory': (['- history_id: UUID', '- child_id: UUID', '- audiobook_id: UUID', '- duration_seconds: Integer', '- completed: Boolean', '- mood: String',
                              '- pages_total / pages_reached: Integer', '- back_count: Integer', '- pause_count: Integer', '- skip_count: Integer', '- speed_used: Float',
                              '- text_scale_used: Float', '- voice_used: String'], []),
        'MusicTasteCount': (['- child_id: UUID', '- day: Date', '- genre: String', '- plays: Integer'], []),
        'AiSuggestion': (['- suggestion_id: UUID', '- child_id: UUID', '- items: JSON', '- confidence: String'], ['+ apply(item): void', '+ dismiss(item): void']),
        'TipLearning': (['- scope: String (child or global)', '- arm: String', '- alpha: Double', '- beta: Double'], []),
        'TipOutcome': (['- outcome_id: UUID', '- child_id: UUID', '- arm: String', '- baseline: JSON', '- result: Enum'], []),
        'SettingsAdvisor': ([], ['+ advise(sessions, settings): List', '+ summarize(sessions): Stats', '+ wellbeing(stats): Float'], 'service'),
        'TipLearner': ([], ['+ rank(child, candidates): List', '+ recordFeedback(child, arm, status)', '+ startOutcome(child, arm, stats)', '+ evaluateOutcomes(child): Integer'], 'service'),
        'BookRecommender': ([], ['+ recommend(books, sessions, context): List'], 'service'),
        'GeminiService': ([], ['+ reviewSettingTips(context, tips): List', '+ generateStory(prompt): Story'], 'service'),
    }
    cols = [
        (20, ['Caregiver', 'CommunityInvite', 'Friendship', 'ContactSetting']),
        (290, ['Conversation', 'Message', 'HubPost', 'HubReaction', 'HubComment']),
        (560, ['Audiobook', 'ChildProfile', 'ChildSettings', 'MusicTasteCount']),
        (830, ['ListeningHistory', 'AiSuggestion', 'TipLearning', 'TipOutcome']),
    ]
    W = 230
    ids = {}
    for x, names in cols:
        y = 20
        for n in names:
            a, m = C[n][0], C[n][1]
            h = cls_h(a, m)
            ids[n] = D.v(CLASS(n, a, m), x, y, W, h, CLASS_STYLE, id=n)
            y += h + 34
    # services row
    y = 1010
    for i, n in enumerate(['SettingsAdvisor', 'TipLearner', 'BookRecommender', 'GeminiService']):
        a, m, st = C[n]
        D.v(CLASS(n, a, m, st), 20 + i * 270, y, W + 10, cls_h(a, m, True), CLASS_STYLE, id=n)

    A = 'endArrow=none;html=1;rounded=0;edgeStyle=orthogonalEdgeStyle;fontFamily=Helvetica;'
    def assoc(a, b, m1, m2, extra=''):
        D.e(a, b, '', A + extra, end_labels=[(m1, -0.85), (m2, 0.85)])
    assoc('Caregiver', 'CommunityInvite', '1', '0..*', 'exitX=0.15;exitY=1;entryX=0.15;entryY=0;')
    assoc('Caregiver', 'Friendship', '1', '0..*', 'exitX=0;exitY=0.7;entryX=0;entryY=0.5;')
    assoc('Caregiver', 'ContactSetting', '1', '0..*', 'exitX=0;exitY=0.9;entryX=0;entryY=0.5;')
    assoc('Caregiver', 'Conversation', '1..*', '0..*', 'exitX=1;exitY=0.2;entryX=0;entryY=0.3;')
    assoc('Conversation', 'Message', '1', '0..*', 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    assoc('Caregiver', 'HubPost', '1', '0..*', 'exitX=1;exitY=0.8;entryX=0;entryY=0.3;')
    assoc('HubPost', 'HubReaction', '1', '0..*', 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    assoc('HubReaction', 'HubComment', '', '', 'exitX=1;exitY=1;entryX=1;entryY=0;strokeColor=none;')
    D.e('HubPost', 'HubComment', '', A + 'exitX=0;exitY=0.8;entryX=0;entryY=0.5;', points=[(275, 0), (275, 0)][:0], end_labels=[('1', -0.85), ('0..*', 0.85)])
    assoc('Caregiver', 'Audiobook', '1', '0..*', 'exitX=0.5;exitY=0;entryX=0.5;entryY=0;')
    assoc('Audiobook', 'HubPost', '0..1', '0..*', 'exitX=0;exitY=0.85;entryX=1;entryY=0.5;')
    assoc('Audiobook', 'Message', '0..1', '0..*', 'exitX=0;exitY=0.6;entryX=1;entryY=0.5;')
    assoc('Caregiver', 'ChildProfile', '1', '0..*', 'exitX=1;exitY=0.5;entryX=0;entryY=0.5;')
    assoc('ChildProfile', 'ChildSettings', '1', '1', 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    assoc('ChildProfile', 'MusicTasteCount', '1', '0..*', 'exitX=0;exitY=0.8;entryX=0;entryY=0.5;')
    assoc('ChildProfile', 'ListeningHistory', '1', '0..*', 'exitX=1;exitY=0.3;entryX=0;entryY=0.7;')
    assoc('Audiobook', 'ListeningHistory', '1', '0..*', 'exitX=1;exitY=0.3;entryX=0;entryY=0.3;')
    assoc('ChildProfile', 'AiSuggestion', '1', '0..1', 'exitX=1;exitY=0.6;entryX=0;entryY=0.5;')
    assoc('ChildProfile', 'TipOutcome', '1', '0..*', 'exitX=1;exitY=0.9;entryX=0;entryY=0.5;')
    DEP = 'endArrow=open;endFill=0;dashed=1;html=1;rounded=0;edgeStyle=orthogonalEdgeStyle;fontFamily=Helvetica;fontSize=10;labelBackgroundColor=#ffffff;'
    D.e('SettingsAdvisor', 'ListeningHistory', 'reads', DEP + 'exitX=0.5;exitY=0;entryX=0.5;entryY=1;')
    D.e('TipLearner', 'TipLearning', 'updates', DEP + 'exitX=0.5;exitY=0;entryX=0;entryY=0.7;')
    D.e('BookRecommender', 'ChildSettings', 'uses context', DEP + 'exitX=0.5;exitY=0;entryX=0.5;entryY=1;')
    D.e('GeminiService', 'AiSuggestion', 'words tips', DEP + 'exitX=0.5;exitY=0;entryX=1;entryY=0.5;')
    D.e('TipLearner', 'SettingsAdvisor', 'ranks tips of', DEP + 'exitX=0;exitY=0.5;entryX=1;entryY=0.5;')
    D.save(path)


def erd_core(path):
    D = Diagram('ERD core')
    T = {
        'caregivers': [('PK', 'caregiver_id'), ('', 'name'), ('', 'email'), ('', 'account_type'), ('', 'pin'), ('', 'is_community_member')],
        'audiobooks': [('PK', 'audiobook_id'), ('FK1', 'caregiver_id'), ('FK2', 'source_audiobook_id'), ('FK3', 'track_id'), ('', 'title'), ('', 'visibility'), ('', 'book_format'), ('', 'difficulty'), ('', 'language')],
        'child_profiles': [('PK', 'child_id'), ('FK', 'caregiver_id'), ('', 'name'), ('', 'age'), ('', 'avatar_emoji')],
        'child_settings': [('PK', 'setting_id'), ('FK', 'child_id'), ('', 'narrator_voice'), ('', 'reading_speed'), ('', 'text_scale'), ('', 'read_along'), ('', 'auto_play_next'), ('', 'reduced_animations')],
        'listening_history': [('PK', 'history_id'), ('FK1', 'child_id'), ('FK2', 'audiobook_id'), ('', 'duration_seconds'), ('', 'completed'), ('', 'mood'), ('', 'pages_total'), ('', 'pages_reached'), ('', 'back_count'), ('', 'pause_count'), ('', 'skip_count'), ('', 'speed_used'), ('', 'text_scale_used'), ('', 'voice_used')],
        'ai_suggestions': [('PK', 'suggestion_id'), ('FK', 'child_id'), ('', 'source_stats'), ('', 'items'), ('', 'confidence'), ('', 'generated_at')],
        'tip_outcomes': [('PK', 'outcome_id'), ('FK', 'child_id'), ('', 'arm'), ('', 'applied_at'), ('', 'baseline'), ('', 'result'), ('', 'change')],
        'tip_learning': [('PK', 'id'), ('', 'scope'), ('', 'arm'), ('', 'alpha'), ('', 'beta'), ('', 'accepted / edited / dismissed'), ('', 'helped / not_helped')],
        'music_taste_counts': [('PK', 'id'), ('FK', 'child_id'), ('', 'day'), ('', 'genre'), ('', 'plays')],
    }
    pos = {'caregivers': (20, 20), 'audiobooks': (20, 260), 'child_profiles': (300, 20), 'child_settings': (300, 230),
           'listening_history': (580, 20), 'music_taste_counts': (300, 460), 'ai_suggestions': (580, 380), 'tip_outcomes': (580, 560), 'tip_learning': (860, 20)}
    for n, rows in T.items():
        x, y = pos[n]
        D.v(ER(n, rows), x, y, 200, 28 + len(rows) * 20, ER_STYLE, id=n)
    R = 'edgeStyle=entityRelationEdgeStyle;html=1;endArrow=ERmany;startArrow=ERmandOne;endFill=0;startFill=0;rounded=0;'
    O = 'edgeStyle=orthogonalEdgeStyle;html=1;endArrow=ERmany;startArrow=ERmandOne;endFill=0;startFill=0;rounded=0;'
    D.e('caregivers', 'child_profiles', '', R)
    D.e('caregivers', 'audiobooks', '', O + 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    D.e('child_profiles', 'child_settings', '', O.replace('ERmany', 'ERmandOne') + 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    D.e('child_profiles', 'listening_history', '', R)
    O2 = 'edgeStyle=orthogonalEdgeStyle;html=1;endArrow=ERmany;startArrow=ERmandOne;endFill=0;startFill=0;rounded=0;'
    D.e('audiobooks', 'listening_history', '', O2 + 'exitX=1;exitY=0.87;entryX=0;entryY=0.9;', points=[(550, 441), (550, 297)])
    D.e('audiobooks', 'audiobooks', 'copied from', O.replace('ERmandOne', 'ERzeroToOne') + 'exitX=0;exitY=0.3;entryX=0;entryY=0.6;fontSize=10;', points=[(-25, 330), (-25, 380)])
    D.e('child_profiles', 'music_taste_counts', '', O + 'exitX=0;exitY=0.85;entryX=0;entryY=0.3;', points=[(285, 0)][:0])
    D.e('child_profiles', 'ai_suggestions', '', O2.replace('ERmany', 'ERzeroToOne') + 'exitX=1;exitY=0.75;entryX=0;entryY=0.5;', points=[(515, 116), (515, 454)])
    D.e('child_profiles', 'tip_outcomes', '', O2 + 'exitX=1;exitY=0.88;entryX=0;entryY=0.5;', points=[(532, 133), (532, 644)])
    D.v('scope = child_id, or "global" for what all children taught the learner', 860, 190, 200, 50, 'text;html=1;whiteSpace=wrap;fontSize=10;fontFamily=Helvetica;fontStyle=2;')
    D.save(path)


def erd_comm(path):
    D = Diagram('ERD community')
    T = {
        'caregivers': [('PK', 'caregiver_id'), ('', 'name'), ('', 'is_community_member'), ('', 'bio')],
        'community_invites': [('PK', 'invite_id'), ('FK1', 'inviter_id'), ('FK2', 'accepted_by'), ('', 'code'), ('', 'status')],
        'friendships': [('PK', 'friendship_id'), ('FK1', 'requester_id'), ('FK2', 'addressee_id'), ('', 'status')],
        'contact_settings': [('PK', 'id'), ('FK1', 'caregiver_id'), ('FK2', 'contact_id'), ('', 'is_favorite'), ('', 'is_muted'), ('', 'is_blocked')],
        'conversations': [('PK', 'conversation_id'), ('FK', 'created_by'), ('', 'type'), ('', 'title')],
        'conversation_participants': [('PK', 'id'), ('FK1', 'conversation_id'), ('FK2', 'caregiver_id'), ('', 'role'), ('', 'last_read_at')],
        'messages': [('PK', 'message_id'), ('FK1', 'conversation_id'), ('FK2', 'sender_id'), ('FK3', 'audiobook_id'), ('', 'body')],
        'hub_posts': [('PK', 'post_id'), ('FK1', 'shared_by'), ('FK2', 'audiobook_id'), ('', 'caption')],
        'hub_reactions': [('PK', 'id'), ('FK1', 'post_id'), ('FK2', 'caregiver_id'), ('', 'emoji')],
        'hub_comments': [('PK', 'comment_id'), ('FK1', 'post_id'), ('FK2', 'caregiver_id'), ('', 'body')],
        'hub_likes': [('PK', 'id'), ('FK1', 'post_id'), ('FK2', 'caregiver_id')],
        'audiobooks': [('PK', 'audiobook_id'), ('FK', 'caregiver_id'), ('', 'visibility')],
    }
    pos = {'community_invites': (20, 20), 'friendships': (20, 170), 'contact_settings': (20, 300),
           'caregivers': (300, 170), 'audiobooks': (300, 360),
           'conversation_participants': (580, 20), 'conversations': (860, 20), 'messages': (860, 170),
           'hub_posts': (580, 330), 'hub_reactions': (860, 330), 'hub_comments': (860, 460), 'hub_likes': (580, 480)}
    for n, rows in T.items():
        x, y = pos[n]
        D.v(ER(n, rows), x, y, 200, 28 + len(rows) * 20, ER_STYLE, id=n)
    R = 'edgeStyle=entityRelationEdgeStyle;html=1;endArrow=ERmany;startArrow=ERmandOne;endFill=0;startFill=0;rounded=0;'
    Z = R.replace('ERmandOne', 'ERzeroToOne')
    for a, b, s in [('caregivers', 'community_invites', R), ('caregivers', 'friendships', R), ('caregivers', 'contact_settings', R),
                    ('caregivers', 'conversation_participants', R), ('conversations', 'conversation_participants', R),
                    ('conversations', 'messages', R + 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;edgeStyle=orthogonalEdgeStyle;'),
                    ('caregivers', 'hub_posts', R), ('audiobooks', 'hub_posts', Z), ('hub_posts', 'hub_reactions', R),
                    ('hub_posts', 'hub_comments', R), ('hub_posts', 'hub_likes', R + 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;edgeStyle=orthogonalEdgeStyle;'),
                    ('caregivers', 'audiobooks', R + 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;edgeStyle=orthogonalEdgeStyle;')]:
        D.e(a, b, '', s)
    D.e('audiobooks', 'messages', '', 'edgeStyle=orthogonalEdgeStyle;html=1;endArrow=ERmany;startArrow=ERzeroToOne;endFill=0;startFill=0;rounded=0;exitX=1;exitY=0.25;entryX=0;entryY=0.75;',
        points=[(545, 390), (545, 300), (830, 300), (830, 252)])
    D.save(path)


def deployment(path):
    D = Diagram('Deployment')
    NODE = 'shape=cube;whiteSpace=wrap;html=1;boundedLbl=1;backgroundOutline=1;darkOpacity=0.05;darkOpacity2=0.1;size=18;verticalAlign=top;align=left;spacingLeft=10;spacingTop=6;fontFamily=Helvetica;fontSize=12;'
    ART = BOX + 'fontSize=11;'
    D.v('&lt;&lt;device&gt;&gt;<br>Android phone (Android 6.0 or later)', 20, 40, 300, 470, NODE, id='phone')
    for i, t_ in enumerate(['&lt;&lt;artifact&gt;&gt;<br>autism_audiobook APK (Flutter)', '&lt;&lt;artifact&gt;&gt;<br>Shared Preferences / secure storage',
                            '&lt;&lt;artifact&gt;&gt;<br>just_audio engine', '&lt;&lt;artifact&gt;&gt;<br>MediaListenerService (music taste)', '&lt;&lt;artifact&gt;&gt;<br>Downloaded Al-Quran pack']):
        D.v(t_, 60, 110 + i * 76, 220, 56, ART)
    D.v('&lt;&lt;cloud&gt;&gt;<br>Railway project', 420, 20, 520, 640, NODE, id='rw')
    D.v('&lt;&lt;execution environment&gt;&gt;<br>Web service (start.sh)', 450, 90, 460, 230, NODE.replace('size=18', 'size=12'))
    for i, t_ in enumerate(['&lt;&lt;artifact&gt;&gt;<br>Laravel 11 API', '&lt;&lt;artifact&gt;&gt;<br>Queue worker (pictures)',
                            '&lt;&lt;artifact&gt;&gt;<br>Session-token middleware', '&lt;&lt;artifact&gt;&gt;<br>music:analyse, books:draw-defaults']):
        D.v(t_, 480 + (i % 2) * 210, 150 + (i // 2) * 76, 190, 56, ART)
    D.v('&lt;&lt;database&gt;&gt;<br>MySQL', 450, 340, 220, 290, NODE.replace('size=18', 'size=12'))
    for i, t_ in enumerate(['caregivers', 'child_profiles', 'audiobooks', 'listening_history', 'hub_posts, messages', 'tip_learning, ai_suggestions']):
        D.v(t_, 470, 395 + i * 38, 180, 30, ART)
    D.v('&lt;&lt;storage&gt;&gt;<br>Persistent volume', 690, 340, 220, 290, NODE.replace('size=18', 'size=12'))
    for i, t_ in enumerate(['Cover and page pictures', 'Narration clips (WAV)', 'Background music (MP3)', 'Uploaded audio']):
        D.v(t_, 710, 395 + i * 50, 180, 38, ART)
    D.v('&lt;&lt;cloud&gt;&gt;<br>Google Gemini API', 1040, 40, 260, 330, NODE, id='gem')
    for i, t_ in enumerate(['&lt;&lt;artifact&gt;&gt;<br>Text generation', '&lt;&lt;artifact&gt;&gt;<br>Image generation', '&lt;&lt;artifact&gt;&gt;<br>TTS generation']):
        D.v(t_, 1080, 110 + i * 76, 190, 56, ART)
    D.v('&lt;&lt;cloud&gt;&gt;<br>Apple iTunes Search API', 1040, 430, 260, 140, NODE, id='itunes')
    D.v('&lt;&lt;artifact&gt;&gt;<br>Song genre lookup', 1080, 495, 190, 50, ART)
    L = 'endArrow=none;html=1;rounded=0;fontFamily=Helvetica;fontSize=12;labelBackgroundColor=#ffffff;'
    D.e('phone', 'rw', 'HTTPS (JSON + Bearer token)', L + 'exitX=1;exitY=0.3;entryX=0;entryY=0.3;')
    D.e('rw', 'gem', 'HTTPS', L + 'exitX=1;exitY=0.3;entryX=0;entryY=0.5;')
    D.e('phone', 'itunes', 'HTTPS (song title only)', L + 'exitX=0.5;exitY=1;entryX=0.5;entryY=1;', points=[(170, 700), (1170, 700)])
    D.save(path)


def architecture(path):
    D = Diagram('Architecture')
    COMP = BOX + 'fillColor=#dae8fc;strokeColor=#6c8ebf;fontSize=11;'
    GRP = 'rounded=0;whiteSpace=wrap;html=1;verticalAlign=top;align=center;fillColor=none;fontStyle=1;fontFamily=Helvetica;fontSize=12;dashed=0;'
    D.v('Android phone: Flutter app', 20, 20, 300, 420, GRP, id='phoneG')
    for i, t_ in enumerate(['&lt;&lt;component&gt;&gt;<br>Caregiver, Child Mode and Personal screens', '&lt;&lt;component&gt;&gt;<br>State (Auth, Profiles, Settings, Language)',
                            '&lt;&lt;component&gt;&gt;<br>Audio player (fades, volume ceiling)', '&lt;&lt;component&gt;&gt;<br>Paige guide engine', '&lt;&lt;component&gt;&gt;<br>Music taste listener (YouTube)']):
        D.v(t_, 50, 60 + i * 74, 240, 56, COMP, id=f'f{i}')
    D.v('Railway cloud: Laravel backend', 420, 20, 520, 420, GRP, id='beG')
    comps = ['&lt;&lt;component&gt;&gt;<br>Auth + session middleware', '&lt;&lt;component&gt;&gt;<br>Content, Player, Insights controllers',
             '&lt;&lt;component&gt;&gt;<br>Community controllers (Invite, Friendship, Conversation, Hub)', '&lt;&lt;component&gt;&gt;<br>SettingsAdvisor + TipLearner (M12)',
             '&lt;&lt;component&gt;&gt;<br>BookRecommender (M13)', '&lt;&lt;component&gt;&gt;<br>GeminiService + queue worker']
    for i, t_ in enumerate(comps):
        D.v(t_, 450 + (i % 2) * 240, 60 + (i // 2) * 80, 220, 60, COMP, id=f'b{i}')
    D.v('&lt;&lt;database&gt;&gt;<br>MySQL', 450, 320, 220, 90, 'shape=cylinder3;whiteSpace=wrap;html=1;boundedLbl=1;backgroundOutline=1;size=12;fontFamily=Helvetica;fontSize=11;', id='db')
    D.v('&lt;&lt;storage&gt;&gt;<br>Volume: pictures, narration, music', 690, 320, 220, 90, 'shape=cylinder3;whiteSpace=wrap;html=1;boundedLbl=1;backgroundOutline=1;size=12;fontFamily=Helvetica;fontSize=11;', id='vol')
    D.v('Google Gemini API<br>(text, image, TTS)', 1040, 120, 200, 70, BOX, id='gem')
    D.v('Apple iTunes Search API<br>(song genre)', 1040, 330, 200, 70, BOX, id='it')
    A = 'endArrow=block;endFill=1;startArrow=block;startFill=1;html=1;rounded=0;fontFamily=Helvetica;fontSize=11;labelBackgroundColor=#ffffff;edgeStyle=orthogonalEdgeStyle;'
    D.e('phoneG', 'beG', 'REST / HTTPS (JSON, Bearer token)', A + 'exitX=1;exitY=0.25;entryX=0;entryY=0.25;')
    D.e('phoneG', 'beG', 'stream pictures and audio', A + 'exitX=1;exitY=0.75;entryX=0;entryY=0.75;')
    D.e('beG', 'gem', 'HTTPS', A + 'exitX=1;exitY=0.35;entryX=0;entryY=0.5;')
    D.e('f4', 'it', 'look up genre', A + 'exitX=0.5;exitY=1;entryX=0.5;entryY=1;', points=[(170, 470), (1140, 470)])
    D.save(path)


def activity(path):
    D = Diagram('Activity tip loop')
    lanes = [('Flutter app (user)', '#dae8fc', '#6c8ebf'), ('Laravel API', '#d5e8d4', '#82b366'), ('Gemini AI', '#ffe6cc', '#d79b00'), ('MySQL', '#e1d5e7', '#9673a6')]
    LW, H = 230, 1330
    for i, (n, f, s) in enumerate(lanes):
        D.v(n, 20 + i * LW, 20, LW, H, f'swimlane;html=1;startSize=26;fillColor={f};strokeColor={s};fontStyle=1;fontFamily=Helvetica;swimlaneFillColor=#ffffff;')
    cx = lambda lane: 20 + lane * LW + LW / 2
    def act(id, lane, y, text, w=170, h=44):
        f, s = lanes[lane][1], lanes[lane][2]
        return D.v(text, cx(lane) - w / 2, y, w, h, f'rounded=1;whiteSpace=wrap;html=1;fillColor={f};strokeColor={s};fontFamily=Helvetica;fontSize=11;', id=id)
    def dec(id, lane, y, text):
        return D.v(text, cx(lane) - 80, y, 160, 70, 'rhombus;whiteSpace=wrap;html=1;fontFamily=Helvetica;fontSize=10;', id=id)
    D.v('', cx(0) - 12, 60, 24, 24, 'ellipse;html=1;fillColor=#000000;', id='start')
    act('a1', 0, 110, 'Child or teen finishes or closes a book')
    act('a2', 1, 110, 'Validate session signals (pages, back, pauses, Next taps, speed, text size, voice)', 190, 60)
    act('a3', 3, 110, 'INSERT listening_history')
    act('a4', 0, 220, 'Caregiver or teen opens Insights')
    dec('d1', 1, 210, 'Applied tips with 3+ sessions since?')
    act('a5', 1, 320, 'Compare wellbeing before and after')
    act('a6', 3, 320, 'UPDATE tip_learning (helped: alpha + 1.5, worse: beta + 1.5)', 190, 56)
    act('a7', 1, 420, 'Rules find candidate tips (30 days, 7-day half-life)', 190, 50)
    act('a8', 1, 500, 'Guardrails: known settings, safe ranges, real changes', 190, 50)
    act('a9', 1, 580, 'Rank with Thompson sampling: 0.5 strength + 0.5 theta', 190, 50)
    dec('d2', 1, 660, 'Gemini available?')
    act('a10', 2, 665, 'Pick at most 3 tips, rewrite reasons simply', 180, 56)
    act('a11', 1, 770, 'Keep known ids and suggested values, max 3', 190, 50)
    act('a12', 3, 770, 'INSERT ai_suggestions')
    act('a13', 0, 860, 'Show tips with reason and helped count', 180, 50)
    dec('d3', 0, 950, 'User choice')
    act('a14', 1, 1060, 'Apply: alpha + 1, start outcome check', 190, 44)
    act('a15', 1, 1120, 'Edit then apply: alpha + 0.5', 190, 40)
    act('a16', 1, 1175, 'Skip: beta + 1, setting unchanged', 190, 40)
    act('a17', 3, 1080, 'UPDATE child_settings (one setting only)', 190, 50)
    act('a18', 3, 1175, 'UPDATE tip_learning', 170, 40)
    D.v('', cx(0) - 14, 1262, 28, 28, 'ellipse;html=1;shape=endState;fillColor=#000000;', id='end')
    A = 'endArrow=block;endFill=1;html=1;rounded=0;edgeStyle=orthogonalEdgeStyle;fontFamily=Helvetica;fontSize=10;labelBackgroundColor=#ffffff;'
    for a, b, l in [('start', 'a1', ''), ('a1', 'a2', ''), ('a2', 'a3', ''), ('a1', 'a4', 'later'), ('a4', 'd1', ''), ('d1', 'a5', 'yes'),
                    ('a5', 'a6', ''), ('a5', 'a7', ''), ('a7', 'a8', ''), ('a8', 'a9', ''), ('a9', 'd2', ''),
                    ('a11', 'a12', ''), ('a13', 'd3', ''), ('a17', 'a18', '')]:
        D.e(a, b, l, A)
    D.e('d1', 'a7', 'no', A + 'exitX=1;exitY=0.5;entryX=1;entryY=0.5;', points=[(475, 245), (475, 445)])
    D.e('d2', 'a10', 'yes', A + 'exitX=1;exitY=0.5;entryX=0;entryY=0.5;')
    D.e('a10', 'a11', 'chosen ids', A + 'exitX=0.5;exitY=1;entryX=0.85;entryY=0;')
    D.e('d2', 'a11', 'no: learned top 3', A + 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    D.e('a11', 'a13', '', A + 'exitX=0;exitY=0.5;entryX=0.5;entryY=0;')
    D.e('d3', 'a14', 'Apply', A + 'exitX=1;exitY=0.5;entryX=0;entryY=0.5;', points=[(245, 985), (245, 1082)])
    D.e('d3', 'a15', 'Edit', A + 'exitX=0.75;exitY=0.75;entryX=0;entryY=0.5;exitPerimeter=0;', points=[(175, 1140)])
    D.e('d3', 'a16', 'Skip', A + 'exitX=0.5;exitY=1;entryX=0;entryY=0.5;', points=[(135, 1195)])
    D.e('a14', 'a17', '', A + 'exitX=1;exitY=0.5;entryX=0;entryY=0.4;')
    D.e('a15', 'a17', '', A + 'exitX=1;exitY=0.5;entryX=0;entryY=0.8;')
    D.e('a16', 'a18', '', A + 'exitX=1;exitY=0.5;entryX=0;entryY=0.5;')
    D.e('a18', 'end', '', A + 'exitX=0.5;exitY=1;entryX=1;entryY=0.5;')
    D.save(path)


def gantt(path):
    D = Diagram('Sprints')
    weeks = ['14 Sep', '21 Sep', '28 Sep', '5 Oct', '12 Oct', '19 Oct', '26 Oct', '2 Nov', '9 Nov', '16 Nov', '23 Nov', '30 Nov', '7 Dec', '14 Dec', '21 Dec']
    X0, CW, RH = 230, 52, 34
    D.v('<b>Sprint</b>', 20, 20, X0 - 20, 30, BOX + 'align=left;spacingLeft=6;')
    for i, w in enumerate(weeks):
        D.v(w, X0 + i * CW, 20, CW, 30, BOX + 'fontSize=10;')
    rows = [('Sprint 1: Community Hub core', 0, 2), ('Sprint 2: Private books, save a copy', 6, 2),
            ('Sprint 3: Accounts, tours, tips, recommendations', 8, 2), ('Sprint 4: Default books, deployment, pondok UAT', 10, 3), ('Sprint 5: Results, report, viva', 13, 2)]
    for r, (n, s, l) in enumerate(rows):
        y = 50 + r * RH
        D.v(n, 20, y, X0 - 20, RH, BOX + 'align=left;spacingLeft=6;fontSize=11;')
        for i in range(len(weeks)):
            D.v('', X0 + i * CW, y, CW, RH, BOX)
        D.v('', X0 + s * CW + 3, y + 7, l * CW - 6, RH - 14, 'rounded=0;html=1;fillColor=#999999;strokeColor=#000000;')
    D.v('UAT 11 Dec', X0 + 12.6 * CW - 40, 50 + 5 * RH + 4, 80, 18, 'text;html=1;align=center;fontSize=10;fontFamily=Helvetica;')
    D.e(None, None, '', 'endArrow=none;dashed=1;html=1;', src_pt=(X0 + 12.6 * CW, 50), tgt_pt=(X0 + 12.6 * CW, 50 + 5 * RH + 4))
    D.save(path)

if __name__ == '__main__':
    classes('classes.drawio'); erd_core('erd_core.drawio'); erd_comm('erd_comm.drawio')
    deployment('deployment.drawio'); architecture('architecture.drawio'); activity('activity.drawio'); gantt('gantt.drawio')
