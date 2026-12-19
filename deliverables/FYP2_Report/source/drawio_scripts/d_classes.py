from dio import *
from d_struct import cls_h

W = 230
A = 'endArrow=none;html=1;rounded=0;edgeStyle=orthogonalEdgeStyle;fontFamily=Helvetica;'
DEP = 'endArrow=open;endFill=0;dashed=1;html=1;rounded=0;edgeStyle=orthogonalEdgeStyle;fontFamily=Helvetica;fontSize=10;labelBackgroundColor=#ffffff;'

def box(D, name, x, y, attrs, methods=(), stereo=None):
    D.v(CLASS(name, attrs, methods, stereo), x, y, W, cls_h(attrs, methods, bool(stereo)), CLASS_STYLE, id=name)

def assoc(D, a, b, m1, m2, st, points=None):
    D.e(a, b, '', A + st, points=points, end_labels=[(m1, -0.8), (m2, 0.8)])

def community(path):
    D = Diagram('Class diagram community')
    box(D, 'CommunityInvite', 20, 20, ['- invite_id: UUID', '- inviter_id: UUID', '- code: String', '- status: Enum', '- accepted_by: UUID'], ['+ create(): String', '+ accept(code): Friendship'])
    box(D, 'Friendship', 20, 205, ['- friendship_id: UUID', '- requester_id: UUID', '- addressee_id: UUID', '- status: Enum'], ['+ request(): void', '+ respond(accept): void'])
    box(D, 'ContactSetting', 20, 380, ['- caregiver_id: UUID', '- contact_id: UUID', '- is_favorite: Boolean', '- is_muted: Boolean', '- is_blocked: Boolean'])
    box(D, 'Caregiver', 320, 120, ['- caregiver_id: UUID', '- name: String', '- email: String [0..1]', '- account_type: Enum', '- pin: String (bcrypt)', '- is_community_member: Boolean'],
        ['+ register(name, pin, type)', '+ login(name, pin): Token', '+ joinCommunity(): void'])
    box(D, 'Audiobook', 320, 400, ['- audiobook_id: UUID', '- caregiver_id: UUID', '- source_audiobook_id: UUID', '- title: String', '- visibility: Enum', '- book_format: Enum'],
        ['+ visibleTo(c): Boolean', '+ openableBy(c): Boolean', '+ editableBy(c): Boolean', '+ saveCopyFor(c): Audiobook'])
    box(D, 'Conversation', 620, 20, ['- conversation_id: UUID', '- type: Enum (direct, group)', '- title: String'], ['+ send(body, book): Message', '+ unreadFor(c): Integer'])
    box(D, 'Message', 620, 185, ['- message_id: UUID', '- sender_id: UUID', '- body: Text', '- audiobook_id: UUID [0..1]'])
    box(D, 'HubPost', 620, 330, ['- post_id: UUID', '- shared_by: UUID', '- audiobook_id: UUID [0..1]', '- caption: String'], ['+ react(emoji): void', '+ comment(body): HubComment'])
    box(D, 'HubReaction', 620, 510, ['- post_id: UUID', '- caregiver_id: UUID', '- emoji: String'])
    box(D, 'HubComment', 620, 630, ['- comment_id: UUID', '- post_id: UUID', '- body: Text'])
    assoc(D, 'Caregiver', 'CommunityInvite', '1', '0..*', 'exitX=0;exitY=0.15;entryX=1;entryY=0.6;')
    assoc(D, 'Caregiver', 'Friendship', '1', '0..*', 'exitX=0;exitY=0.55;entryX=1;entryY=0.5;')
    assoc(D, 'Caregiver', 'ContactSetting', '1', '0..*', 'exitX=0;exitY=0.92;entryX=1;entryY=0.35;')
    assoc(D, 'Caregiver', 'Conversation', '1..*', '0..*', 'exitX=1;exitY=0.12;entryX=0;entryY=0.6;')
    assoc(D, 'Conversation', 'Message', '1', '0..*', 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    assoc(D, 'Caregiver', 'HubPost', '1', '0..*', 'exitX=1;exitY=0.8;entryX=0;entryY=0.25;', points=[(575, 266), (575, 364)])
    assoc(D, 'Caregiver', 'Audiobook', '1', '0..*', 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    assoc(D, 'Audiobook', 'Message', '0..1', '0..*', 'exitX=1;exitY=0.1;entryX=0;entryY=0.75;', points=[(600, 421), (600, 258)])
    assoc(D, 'Audiobook', 'HubPost', '0..1', '0..*', 'exitX=1;exitY=0.5;entryX=0;entryY=0.85;')
    assoc(D, 'HubPost', 'HubReaction', '1', '0..*', 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    assoc(D, 'HubPost', 'HubComment', '1', '0..*', 'exitX=1;exitY=0.7;entryX=1;entryY=0.5;', points=[(880, 427), (880, 671)])
    D.save(path)

def personal(path):
    D = Diagram('Class diagram personalisation')
    box(D, 'Caregiver', 20, 20, ['- caregiver_id: UUID', '- name: String', '- account_type: Enum'])
    box(D, 'ChildProfile', 20, 150, ['- child_id: UUID', '- caregiver_id: UUID', '- name: String', '- age: Integer', '- avatar_emoji: String'], ['+ settings(): ChildSettings', '+ history(): List'])
    box(D, 'ChildSettings', 20, 345, ['- narrator_voice: String', '- reading_speed: Float', '- text_scale: Float', '- read_along: Boolean', '- auto_play_next: Boolean', '- reduced_animations: Boolean'])
    box(D, 'MusicTasteCount', 20, 520, ['- child_id: UUID', '- day: Date', '- genre: String', '- plays: Integer'])
    box(D, 'Audiobook', 320, 20, ['- audiobook_id: UUID', '- title: String', '- difficulty: Enum', '- book_format: Enum', '- language: String'])
    box(D, 'ListeningHistory', 320, 180, ['- history_id: UUID', '- child_id: UUID', '- audiobook_id: UUID', '- duration_seconds: Integer', '- completed: Boolean', '- mood: String',
                                          '- pages_total: Integer', '- pages_reached: Integer', '- back_count: Integer', '- pause_count: Integer', '- skip_count: Integer (Next taps)',
                                          '- speed_used: Float', '- text_scale_used: Float', '- voice_used: String'])
    box(D, 'AiSuggestion', 320, 480, ['- suggestion_id: UUID', '- child_id: UUID', '- items: JSON', '- confidence: String'], ['+ apply(item): void', '+ dismiss(item): void'])
    box(D, 'BookRecommender', 620, 20, [], ['+ recommend(books, sessions, context): List'], 'service')
    box(D, 'SettingsAdvisor', 620, 130, [], ['+ advise(sessions, settings): List', '+ summarize(sessions): Stats', '+ wellbeing(stats): Float'], 'service')
    box(D, 'TipLearner', 620, 275, [], ['+ rank(child, candidates): List', '+ recordFeedback(child, arm, status)', '+ startOutcome(child, arm, stats)', '+ evaluateOutcomes(child): Integer'], 'service')
    box(D, 'TipLearning', 620, 440, ['- scope: String (child or global)', '- arm: String', '- alpha: Double', '- beta: Double'])
    box(D, 'TipOutcome', 620, 575, ['- outcome_id: UUID', '- child_id: UUID', '- arm: String', '- baseline: JSON', '- result: Enum'])
    box(D, 'GeminiService', 620, 730, [], ['+ reviewSettingTips(context, tips): List', '+ generateStory(prompt): Story'], 'service')
    assoc(D, 'Caregiver', 'ChildProfile', '1', '0..*', 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    assoc(D, 'ChildProfile', 'ChildSettings', '1', '1', 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    assoc(D, 'ChildProfile', 'MusicTasteCount', '1', '0..*', 'exitX=0;exitY=0.8;entryX=0;entryY=0.5;', points=[(8, 272), (8, 569)])
    assoc(D, 'ChildProfile', 'ListeningHistory', '1', '0..*', 'exitX=1;exitY=0.3;entryX=0;entryY=0.12;')
    assoc(D, 'Audiobook', 'ListeningHistory', '1', '0..*', 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    assoc(D, 'ChildProfile', 'AiSuggestion', '1', '0..1', 'exitX=1;exitY=0.85;entryX=0;entryY=0.4;', points=[(285, 280), (285, 529)])
    assoc(D, 'ChildProfile', 'TipOutcome', '1', '0..*', 'exitX=0;exitY=0.95;entryX=1;entryY=0.5;', points=[(-6, 295), (-6, 850), (885, 850), (885, 632)])
    D.e('SettingsAdvisor', 'ListeningHistory', 'reads', DEP + 'exitX=0;exitY=0.6;entryX=1;entryY=0.1;')
    D.e('BookRecommender', 'Audiobook', 'ranks', DEP + 'exitX=0;exitY=0.5;entryX=1;entryY=0.3;')
    D.e('TipLearner', 'SettingsAdvisor', 'ranks tips of', DEP + 'exitX=0.5;exitY=0;entryX=0.5;entryY=1;')
    D.e('TipLearner', 'TipLearning', 'updates', DEP + 'exitX=0.5;exitY=1;entryX=0.5;entryY=0;')
    D.e('TipLearner', 'TipOutcome', 'judges', DEP + 'exitX=1;exitY=0.8;entryX=1;entryY=0.2;', points=[(870, 372), (870, 598)])
    D.e('GeminiService', 'AiSuggestion', 'words tips', DEP + 'exitX=0;exitY=0.5;entryX=1;entryY=0.7;')
    D.save(path)

if __name__ == '__main__':
    community('classes_comm.drawio'); personal('classes_pers.drawio')
