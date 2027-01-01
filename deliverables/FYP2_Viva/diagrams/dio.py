"""Tiny helper to write draw.io (.drawio) files by hand, in the plain UML style of the FYP 1 report."""
from xml.sax.saxutils import escape, quoteattr
import html

def H(s):
    """Escape text for an html=1 label (keeps <br>, <b>, <hr>, <u> tags we add ourselves)."""
    return s

def t(s):
    return html.escape(s, quote=False)

class Diagram:
    def __init__(self, name):
        self.name = name
        self.cells = []
        self.n = 1

    def _id(self, i=None):
        if i:
            return i
        self.n += 1
        return f"c{self.n}"

    def v(self, label, x, y, w, h, style, id=None, parent='1'):
        i = self._id(id)
        self.cells.append(f'<mxCell id="{i}" value={quoteattr(label)} style={quoteattr(style)} vertex="1" parent="{parent}">'
                          f'<mxGeometry x="{x}" y="{y}" width="{w}" height="{h}" as="geometry"/></mxCell>')
        return i

    def e(self, src, tgt, label='', style='endArrow=none;html=1;', points=None, src_pt=None, tgt_pt=None,
          end_labels=None, id=None):
        i = self._id(id)
        a = f' source="{src}"' if src else ''
        b = f' target="{tgt}"' if tgt else ''
        geo = '<mxGeometry relative="1" as="geometry">'
        if src_pt:
            geo += f'<mxPoint x="{src_pt[0]}" y="{src_pt[1]}" as="sourcePoint"/>'
        if tgt_pt:
            geo += f'<mxPoint x="{tgt_pt[0]}" y="{tgt_pt[1]}" as="targetPoint"/>'
        if points:
            geo += '<Array as="points">' + ''.join(f'<mxPoint x="{p[0]}" y="{p[1]}"/>' for p in points) + '</Array>'
        geo += '</mxGeometry>'
        self.cells.append(f'<mxCell id="{i}" value={quoteattr(label)} style={quoteattr(style)} edge="1" parent="1"{a}{b}>{geo}</mxCell>')
        # multiplicity / role labels at the two ends
        for k, (txt, pos) in enumerate(end_labels or []):
            j = f"{i}l{k}"
            al = 'left' if pos < 0 else 'right'
            self.cells.append(f'<mxCell id="{j}" value={quoteattr(txt)} style="edgeLabel;resizable=0;html=1;align={al};verticalAlign=bottom;fontSize=11;" vertex="1" connectable="0" parent="{i}">'
                              f'<mxGeometry x="{pos}" relative="1" as="geometry"><mxPoint as="offset"/></mxGeometry></mxCell>')
        return i

    def save(self, path):
        body = ''.join(self.cells)
        xml = ('<mxfile host="drawio"><diagram name=' + quoteattr(self.name) + '>'
               '<mxGraphModel dx="1200" dy="800" grid="0" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" '
               'fold="1" page="0" pageScale="1" pageWidth="827" pageHeight="1169" math="0" shadow="0">'
               '<root><mxCell id="0"/><mxCell id="1" parent="0"/>' + body + '</root></mxGraphModel></diagram></mxfile>')
        open(path, 'w').write(xml)

# ---------- shared styles (black and white, Helvetica like draw.io defaults) ----------
F = 'fontFamily=Helvetica;fontSize=12;'
ACTOR = 'shape=umlActor;verticalLabelPosition=bottom;verticalAlign=top;html=1;outlineConnect=0;' + F
UC = 'ellipse;whiteSpace=wrap;html=1;' + F
PKG = 'shape=folder;fontStyle=0;spacingTop=12;tabWidth=40;tabHeight=14;tabPosition=left;html=1;whiteSpace=wrap;verticalAlign=top;' + F
BOX = 'rounded=0;whiteSpace=wrap;html=1;' + F
LINE = 'endArrow=none;html=1;rounded=0;'
DASH_OPEN = 'endArrow=open;dashed=1;html=1;endFill=0;rounded=0;' + F
GEN = 'endArrow=block;endFill=0;endSize=12;html=1;rounded=0;'

def CLASS(name, attrs, methods=(), stereo=None):
    head = (f'<p style="margin:0px;margin-top:4px;text-align:center;">' + (f'<i>&lt;&lt;{stereo}&gt;&gt;</i><br>' if stereo else '') +
            f'<b>{t(name)}</b></p><hr size="1" style="border-style:solid;">')
    a = '<p style="margin:0px;margin-left:4px;">' + '<br>'.join(t(x) for x in attrs) + '</p>' if attrs else ''
    m = ('<hr size="1" style="border-style:solid;"><p style="margin:0px;margin-left:4px;">' + '<br>'.join(t(x) for x in methods) + '</p>') if methods else ''
    return head + a + m

CLASS_STYLE = 'verticalAlign=top;align=left;overflow=fill;html=1;whiteSpace=wrap;fontFamily=Helvetica;fontSize=11;'

def ER(name, rows):
    """rows: list of (key, field) e.g. ('PK','child_id'), ('FK','caregiver_id'), ('','name')"""
    s = (f'<table style="width:100%;border-collapse:collapse;font-size:11px;" cellpadding="3">'
         f'<tr><td colspan="2" style="text-align:center;border-bottom:1px solid black;"><b>{t(name)}</b></td></tr>')
    for k, f in rows:
        fld = f'<u>{t(f)}</u>' if k.startswith('PK') else t(f)
        fld = f'<b>{fld}</b>' if k else fld
        s += f'<tr><td style="width:30px;border-right:1px solid black;"><b>{k}</b></td><td>{fld}</td></tr>'
    return s + '</table>'

ER_STYLE = 'verticalAlign=top;align=left;overflow=fill;html=1;whiteSpace=wrap;rounded=0;fontFamily=Helvetica;fontSize=11;'
