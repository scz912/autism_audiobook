from dio import *

def seq(path, title, parts, steps, gap=200, pw=130):
    """parts: list of (key, label, is_actor). steps: list of tuples:
       ('m', a, b, text)   request (solid)       ('r', a, b, text) response (dashed)
       ('s', a, text)      self call             ('alt', [a..b], text) / ('else', text) / ('end',)"""
    D = Diagram(title)
    x0 = 40
    xs = {k: x0 + 60 + i * gap for i, (k, _, _) in enumerate(parts)}
    top = 50
    head_h = 50
    y = top + head_h + 40
    rows = []
    for s in steps:
        rows.append((s, y))
        y += 26 if s[0] in ('else', 'end') else (50 if s[0] == 's' else 40)
        if s[0] == 'alt':
            y += 6
    bottom = y + 20
    right = xs[parts[-1][0]] + pw / 2 + 40
    D.v(f'sd {title}', x0 - 20, 10, right - x0 + 20, bottom + 70, 'shape=umlFrame;whiteSpace=wrap;html=1;pointerEvents=0;width=220;height=26;fontFamily=Helvetica;fontSize=12;align=left;spacingLeft=8;')
    # participants and lifelines
    for k, label, actor in parts:
        cx = xs[k]
        if actor:
            D.v(label, cx - 15, top - 10, 30, 50, ACTOR)
            ly = top + 60
        else:
            D.v(label, cx - pw / 2, top, pw, head_h, BOX)
            ly = top + head_h
        D.e(None, None, '', 'endArrow=none;dashed=1;html=1;rounded=0;', src_pt=(cx, ly), tgt_pt=(cx, bottom))
    # activation bars from first to last involvement
    span = {}
    for s, yy in rows:
        if s[0] in ('m', 'r'):
            ks = [s[1], s[2]]
        elif s[0] == 's':
            ks = [s[1]]
        else:
            continue
        for k in ks:
            a, b = span.get(k, (yy, yy))
            span[k] = (min(a, yy), max(b, yy + (20 if s[0] == 's' else 0)))
    for k, (a, b) in span.items():
        D.v('', xs[k] - 5, a - 8, 10, b - a + 16, 'rounded=0;whiteSpace=wrap;html=1;')
    # messages
    alt_stack = []
    for s, yy in rows:
        if s[0] in ('m', 'r'):
            a, b, txt = s[1], s[2], s[3]
            dx = 5 if xs[b] > xs[a] else -5
            st = ('endArrow=block;endFill=1;html=1;rounded=0;verticalAlign=bottom;fontFamily=Helvetica;fontSize=11;labelBackgroundColor=#ffffff;' if s[0] == 'm'
                  else 'endArrow=open;endFill=0;dashed=1;html=1;rounded=0;verticalAlign=bottom;fontFamily=Helvetica;fontSize=11;labelBackgroundColor=#ffffff;')
            D.e(None, None, txt, st, src_pt=(xs[a] + dx, yy), tgt_pt=(xs[b] - dx, yy))
        elif s[0] == 's':
            a, txt = s[1], s[2]
            D.e(None, None, '', 'endArrow=block;endFill=1;html=1;rounded=0;', src_pt=(xs[a] + 5, yy), tgt_pt=(xs[a] + 5, yy + 20),
                points=[(xs[a] + 35, yy), (xs[a] + 35, yy + 20)])
            D.v(txt, xs[a] + 40, yy - 6, 220, 30, 'text;html=1;align=left;verticalAlign=middle;whiteSpace=wrap;fontFamily=Helvetica;fontSize=11;')
        elif s[0] == 'alt':
            ks, txt = s[1], s[2]
            alt_stack.append([min(xs[k] for k in ks) - pw / 2 - 10, max(xs[k] for k in ks) + pw / 2 + 10, yy - 14, txt, []])
        elif s[0] == 'else':
            alt_stack[-1][4].append((yy, s[1]))
        elif s[0] == 'end':
            l, r, y1, txt, elses = alt_stack.pop()
            D.v('alt', l, y1, r - l, yy - y1, 'shape=umlFrame;whiteSpace=wrap;html=1;pointerEvents=0;width=40;height=20;fillColor=none;fontFamily=Helvetica;fontSize=11;')
            D.v(f'[{txt}]', l + 44, y1, 260, 20, 'text;html=1;align=left;verticalAlign=middle;fontFamily=Helvetica;fontSize=11;labelBackgroundColor=#ffffff;')
            for ey, et in elses:
                D.e(None, None, '', 'endArrow=none;dashed=1;html=1;rounded=0;', src_pt=(l, ey - 4), tgt_pt=(r, ey - 4))
                D.v(f'[{et}]', l + 6, ey - 2, 260, 18, 'text;html=1;align=left;verticalAlign=middle;fontFamily=Helvetica;fontSize=11;labelBackgroundColor=#ffffff;')
    # legend (as in FYP 1)
    ly = bottom + 40
    D.e(None, None, 'Request', 'endArrow=block;endFill=1;html=1;verticalAlign=bottom;fontFamily=Helvetica;fontSize=12;', src_pt=(x0 + 20, ly), tgt_pt=(x0 + 140, ly))
    D.e(None, None, 'Response', 'endArrow=open;endFill=0;dashed=1;html=1;verticalAlign=bottom;fontFamily=Helvetica;fontSize=12;', src_pt=(x0 + 180, ly), tgt_pt=(x0 + 300, ly))
    D.save(path)


def build_all(out):
    seq(out + 'seq_join.drawio', 'join community and invite a family',
        [('A', 'Caregiver A', True), ('APP', 'Flutter App', False), ('API', 'Laravel API', False), ('DB', 'MySQL DB', False), ('B', 'Caregiver B', True)],
        [('m', 'A', 'APP', 'Tap Join the community'),
         ('m', 'APP', 'API', 'POST /community/join'),
         ('m', 'API', 'DB', 'UPDATE is_community_member = true'),
         ('r', 'DB', 'API', 'OK'),
         ('r', 'API', 'APP', '200 OK'),
         ('m', 'A', 'APP', 'Create a new code'),
         ('m', 'APP', 'API', 'POST /community/invites/create'),
         ('m', 'API', 'DB', 'INSERT community_invites (8-letter code)'),
         ('r', 'API', 'APP', '201 Created + code'),
         ('r', 'APP', 'A', 'Show code to share'),
         ('r', 'A', 'B', 'Share the code outside the app'),
         ('m', 'B', 'APP', 'Redeem code'),
         ('m', 'APP', 'API', 'POST /community/invites/accept {code}'),
         ('m', 'API', 'DB', 'SELECT invite by code'),
         ('alt', ['APP', 'DB'], 'code valid and unused'),
         ('m', 'API', 'DB', 'Mark used, make B a member'),
         ('m', 'API', 'DB', 'INSERT accepted friendship A-B, open direct chat'),
         ('r', 'API', 'APP', '200 OK: now friends'),
         ('else', 'not found / used / own code'),
         ('r', 'API', 'APP', '404 / 409 / 422 error message'),
         ('end',),
         ('r', 'APP', 'B', 'Show result'),
         ], gap=190)

    seq(out + 'seq_share.drawio', 'share a book and save a copy',
        [('A', 'Member A', True), ('APP', 'Flutter App', False), ('API', 'Laravel API', False), ('DB', 'MySQL DB', False), ('B', 'Member B', True)],
        [('m', 'A', 'APP', 'Share story (book + caption)'),
         ('m', 'APP', 'API', 'POST /hub/create'),
         ('m', 'API', 'DB', 'Check membership and editableBy(A)'),
         ('m', 'API', 'DB', 'INSERT hub_posts'),
         ('r', 'API', 'APP', '201 Created'),
         ('m', 'B', 'APP', 'Open Hub'),
         ('m', 'APP', 'API', 'POST /hub/feed'),
         ('m', 'API', 'DB', 'SELECT posts of members, minus blocked'),
         ('r', 'DB', 'API', 'Posts'),
         ('r', 'API', 'APP', 'Feed (book openableBy B)'),
         ('r', 'APP', 'B', 'Show feed'),
         ('m', 'B', 'APP', 'Tap Save to my library'),
         ('m', 'APP', 'API', 'POST /content/{id}/save-copy'),
         ('alt', ['APP', 'DB'], 'openableBy(B)'),
         ('m', 'API', 'DB', 'Copy book and pages as private, keep source id'),
         ('r', 'API', 'APP', '201 Created: private copy'),
         ('else', 'not shared with B'),
         ('r', 'API', 'APP', '404 Not found'),
         ('end',),
         ('r', 'APP', 'B', 'Show result'),
         ], gap=190)

    seq(out + 'seq_tips.drawio', 'view, apply or skip smart tips',
        [('U', 'Caregiver / Teen', True), ('APP', 'Flutter App', False), ('API', 'Laravel API', False), ('SVC', 'SettingsAdvisor + TipLearner', False), ('G', 'Gemini AI', False), ('DB', 'MySQL DB', False)],
        [('m', 'U', 'APP', 'Open Insights, pick child'),
         ('m', 'APP', 'API', 'POST /insights/{child}/analyse'),
         ('m', 'API', 'SVC', 'evaluateOutcomes(child)'),
         ('m', 'SVC', 'DB', 'Read sessions after applied tips'),
         ('m', 'SVC', 'DB', 'UPDATE tip_learning (alpha, beta)'),
         ('m', 'API', 'SVC', 'advise(last 30 days, settings)'),
         ('s', 'SVC', 'Rules + guardrails'),
         ('m', 'API', 'SVC', 'rank(child, candidates)'),
         ('s', 'SVC', 'Thompson sampling'),
         ('r', 'SVC', 'API', 'Ranked tips'),
         ('alt', ['API', 'G'], 'Gemini available'),
         ('m', 'API', 'G', 'Shortlist (numbers, age, no names)'),
         ('r', 'G', 'API', 'Chosen ids + simple reasons'),
         ('s', 'API', 'Keep known ids, max 3'),
         ('else', 'Gemini off or failed'),
         ('s', 'API', 'Use learned top 3'),
         ('end',),
         ('m', 'API', 'DB', 'INSERT ai_suggestions'),
         ('r', 'API', 'APP', 'Tips with reason and helped count'),
         ('r', 'APP', 'U', 'Show smart tips'),
         ('m', 'U', 'APP', 'Apply / Edit / Skip'),
         ('m', 'APP', 'API', 'POST /suggestions/apply or /dismiss'),
         ('m', 'API', 'DB', 'UPDATE child_settings (apply only)'),
         ('m', 'API', 'SVC', 'recordFeedback, startOutcome'),
         ('r', 'API', 'APP', '200 OK'),
         ], gap=175, pw=140)

    seq(out + 'seq_recs.drawio', "recommendations and today's pick",
        [('U', 'Child / Teen / Caregiver', True), ('APP', 'Flutter App', False), ('API', 'Laravel API', False), ('R', 'BookRecommender', False), ('DB', 'MySQL DB', False)],
        [('m', 'U', 'APP', 'Open Home or Insights'),
         ('s', 'APP', "Read today's mood and music taste (if allowed)"),
         ('m', 'APP', 'API', 'POST /insights/{child}/recommendations'),
         ('s', 'API', 'Check child belongs to caller'),
         ('m', 'API', 'DB', 'Family library + track tags'),
         ('m', 'API', 'DB', 'Sessions of last 90 days'),
         ('r', 'DB', 'API', 'Books and sessions'),
         ('m', 'API', 'R', 'recommend(books, sessions, context)'),
         ('s', 'R', 'Ratings, TF-IDF, item-item, popularity'),
         ('s', 'R', 'Mood, fit, taste, novelty, MMR'),
         ('r', 'R', 'API', 'Picks with score and reason'),
         ('r', 'API', 'APP', 'Recommendations'),
         ('r', 'APP', 'U', "Show list or Today's pick"),
         ], gap=200, pw=140)

if __name__ == '__main__':
    build_all('')
