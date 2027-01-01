from dio import *

def build(path):
    D = Diagram('Use case (my modules)')
    BX, BW = 250, 560
    PX, PW = 290, 480
    EW, EH, STEP = 300, 44, 60
    ex = PX + (PW - EW) / 2
    mods = [
        ('Community Hub Module (M10)', [('U101', 'UC10.1 Join Community and Invite a Family'), ('U102', 'UC10.2 Manage Friends'),
                                        ('U103', 'UC10.3 Chat with Friends'), ('U104', 'UC10.4 Post and React in the Feed'),
                                        ('U105', 'UC10.5 Save a Shared Audiobook'), ('U106', 'UC10.6 Favourite, Mute or Block a Member')]),
        ('AI Adaptive Settings Module (M12)', [('U122', 'UC12.2 View Smart Tips'), ('U123', 'UC12.3 Apply a Tip'),
                                               ('U124', 'UC12.4 Edit or Skip a Tip'), ('U125', 'UC12.5 See Whether Tips Helped'),
                                               ('U121', 'UC12.1 Listen to a Book (Session Recorded)')]),
        ('Book Recommendations Module (M13)', [('U132', 'UC13.2 View Recommended Books'), ('U135', 'UC13.5 Get Picks for a New Child'),
                                               ('U131', 'UC13.1 Finish or Stop a Book'), ('U133', "UC13.3 Open Today's Pick"),
                                               ('U134', "UC13.4 Choose Today's Mood")]),
    ]
    y, pos, pk = 60, {}, []
    for title, ucs in mods:
        h = 36 + len(ucs) * STEP + 6
        pk.append((title, y, h))
        for k, (i, lab) in enumerate(ucs):
            pos[i] = y + 36 + k * STEP + EH / 2
        y += h + 22
    D.v('Audiobook for Autism: Visual Playlist (M10, M12, M13)', BX, 20, BW, y - 10,
        'rounded=0;whiteSpace=wrap;html=1;verticalAlign=top;fillColor=none;' + F)
    for title, yy, h in pk:
        D.v(title, PX, yy, PW, h, PKG + 'fillColor=none;')
    for title, ucs in mods:
        for i, lab in ucs:
            D.v(lab, ex, pos[i] - EH / 2, EW, EH, UC, id=i)

    # actors
    ry = (pos['U106'] + pos['U122']) / 2
    D.v('Registered User<br>(Caregiver or Teenager)', 110, ry - 30, 30, 60, ACTOR.replace('verticalLabelPosition=bottom;verticalAlign=top;', 'labelPosition=left;verticalLabelPosition=middle;align=right;verticalAlign=middle;'), id='RU')
    D.v('Caregiver', 20, ry + 200, 30, 60, ACTOR, id='CG')
    D.v('Gemini AI', 900, pos['U122'] - 30, 30, 60, ACTOR, id='GM')
    D.v('Independent User<br>(Teenager)', 900, (pos['U121'] + pos['U131']) / 2 - 30, 30, 60, ACTOR, id='TU')
    D.v('Child', 900, (pos['U131'] + pos['U133']) / 2 + 40, 30, 60, ACTOR, id='CH')

    L = LINE + 'entryX=0;entryY=0.5;'
    R = LINE + 'entryX=1;entryY=0.5;'
    for u in ['U101', 'U102', 'U103', 'U104', 'U106', 'U122', 'U125', 'U132']:
        D.e('RU', u, style=L)
    for u in ['U121', 'U131', 'U133']:
        D.e('TU', u, style=R)
        D.e('CH', u, style=R)
    D.e('GM', 'U122', style=R)
    D.e('CG', 'RU', style=GEN + 'exitX=0.5;exitY=0;entryX=0;entryY=1;entryPerimeter=0;')
    yb = y + 40
    D.e('TU', 'RU', style=GEN + 'exitX=1;exitY=0.5;exitPerimeter=0;entryX=0.5;entryY=1;entryPerimeter=0;edgeStyle=orthogonalEdgeStyle;',
        points=[(990, (pos['U121'] + pos['U131']) / 2), (990, yb), (125, yb)])

    def extend(a, b, side='left'):
        if side == 'left':
            D.e(a, b, '', DASH_OPEN + 'exitX=0.1;exitY=0.2;exitPerimeter=0;entryX=0.1;entryY=0.8;entryPerimeter=0;')
            D.v('&lt;&lt;extend&gt;&gt;', ex + 0.1 * EW - 78, (pos[a] + pos[b]) / 2 - 8, 72, 16,
                'text;html=1;align=right;verticalAlign=middle;fontSize=10;fontFamily=Helvetica;')
        else:
            xr = ex + EW + 22
            D.e(a, b, '', DASH_OPEN + 'exitX=1;exitY=0.5;exitPerimeter=0;entryX=1;entryY=0.75;entryPerimeter=0;',
                points=[(xr, pos[a]), (xr, pos[b] + EH * 0.25)])
            D.v('&lt;&lt;extend&gt;&gt;', xr + 4, (pos[a] + pos[b]) / 2 - 8, 72, 16,
                'text;html=1;align=left;verticalAlign=middle;fontSize=10;fontFamily=Helvetica;')
    extend('U105', 'U104')
    extend('U123', 'U122')
    extend('U124', 'U122', side='right')
    extend('U135', 'U132')
    extend('U134', 'U133')
    D.save(path)

if __name__ == '__main__':
    build('usecase_v2.drawio')
