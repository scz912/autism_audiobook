from dio import *

def build(path):
    D = Diagram('Use case AP2')
    BX, BW = 250, 520            # system boundary
    PX, PW = 300, 420            # packages
    EW, EH, STEP = 270, 44, 62   # ellipses
    ex = PX + (PW - EW) / 2
    mods = [
        ('Community Hub Module (M10)', [('U101', 'UC10.1 Join Community and Invite a Family'), ('U102', 'UC10.2 Manage Friends'),
                                        ('U103', 'UC10.3 Chat with Friends'), ('U104', 'UC10.4 Post and React in the Feed'),
                                        ('U105', 'UC10.5 Save a Shared Audiobook'), ('U106', 'UC10.6 Favourite, Mute or Block a Member')]),
        ('Accounts and Onboarding Module (M11)', [('U111', 'UC11.1 Register Caregiver Account'), ('U112', 'UC11.2 Register Independent Account'),
                                                  ('U113', 'UC11.3 Take the First-run Tour'), ('U115', 'UC11.5 Skip or Replay the Tour'),
                                                  ('U114', 'UC11.4 Follow the Upload Guide')]),
        ('AI Adaptive Settings Module (M12)', [('U121', 'UC12.1 Listen to a Book (Session Recorded)'), ('U122', 'UC12.2 View Smart Tips'),
                                               ('U123', 'UC12.3 Apply a Tip'), ('U124', 'UC12.4 Edit or Skip a Tip'),
                                               ('U125', 'UC12.5 See Whether Tips Helped')]),
        ('Book Recommendations Module (M13)', [('U131', 'UC13.1 Finish or Stop a Book'), ('U132', 'UC13.2 View Recommended Books'),
                                               ('U135', 'UC13.5 Get Picks for a New Child'), ('U133', "UC13.3 Open Today's Pick"),
                                               ('U134', "UC13.4 Choose Today's Mood")]),
    ]
    y = 60
    pos = {}
    pk = []
    for title, ucs in mods:
        h = 36 + len(ucs) * STEP + 6
        pk.append((title, y, h))
        for k, (i, lab) in enumerate(ucs):
            yy = y + 36 + k * STEP
            pos[i] = yy + EH / 2
        y += h + 22
    total = y
    D.v('Audiobook for Autism (modules added in AP2)', BX, 20, BW, total - 10, 'rounded=0;whiteSpace=wrap;html=1;verticalAlign=top;fillColor=none;' + F)
    for title, yy, h in pk:
        D.v(title, PX, yy, PW, h, PKG + 'fillColor=none;')
    for title, ucs in mods:
        for i, lab in ucs:
            D.v(lab, ex, pos[i] - EH / 2, EW, EH, UC, id=i)

    # actors
    D.v('Member', 70, pos['U103'] - 30, 30, 60, ACTOR, id='MEM')
    D.v('Caregiver', 70, (pos['U111'] + pos['U132']) / 2 - 30, 30, 60, ACTOR, id='CG')
    D.v('Independent user<br>(teenager)', 900, (pos['U112'] + pos['U124']) / 2 - 30, 30, 60, ACTOR, id='TU')
    D.v('Child', 900, (pos['U131'] + pos['U134']) / 2 - 30, 30, 60, ACTOR, id='CH')
    D.v('Gemini AI', 1010, pos['U122'] - 30, 30, 60, ACTOR, id='GM')

    L = LINE + 'entryX=0;entryY=0.5;'
    R = LINE + 'entryX=1;entryY=0.5;'
    for u in ['U101', 'U102', 'U103', 'U104', 'U105', 'U106']:
        D.e('MEM', u, style=L)
    for u in ['U111', 'U113', 'U114', 'U115', 'U122', 'U123', 'U124', 'U125', 'U132', 'U135']:
        D.e('CG', u, style=L)
    for u in ['U112', 'U113', 'U114', 'U115', 'U121', 'U122', 'U123', 'U124', 'U125', 'U131', 'U132', 'U133', 'U134']:
        D.e('TU', u, style=R)
    for u in ['U113', 'U121', 'U131', 'U133', 'U134']:
        D.e('CH', u, style=R)
    D.e('GM', 'U122', style=R)
    # a caregiver or a teenager becomes a Member when they join (generalisation)
    D.e('CG', 'MEM', style=GEN)
    D.e('TU', 'MEM', style=GEN, points=[(915, 6), (85, 6)])

    # <<extend>> between neighbouring use cases, drawn on the left inside the package
    def extend(a, b):
        D.e(a, b, '', DASH_OPEN + 'exitX=0.1;exitY=0.2;exitPerimeter=0;entryX=0.1;entryY=0.8;entryPerimeter=0;')
        D.v('&lt;&lt;extend&gt;&gt;', ex + 0.1 * EW - 78, (pos[a] + pos[b]) / 2 - 8, 72, 16, 'text;html=1;align=right;verticalAlign=middle;fontSize=10;fontFamily=Helvetica;')
    extend('U105', 'U104')
    extend('U115', 'U113')
    extend('U123', 'U122')
    extend('U135', 'U132')
    extend('U134', 'U133')
    D.save(path)

if __name__ == '__main__':
    build('usecase.drawio')
