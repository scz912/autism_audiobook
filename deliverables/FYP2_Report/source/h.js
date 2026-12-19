// Formatting helpers for the FYP 2 report (docx-js). Mirrors the FYP 1 look:
// Arial, A4, bold numbered headings, centred captions, page numbers at the bottom.
const fs = require('fs');
const d = require('docx');
const FONT = 'Arial';
const W = 9026; // A4 content width in DXA with 1" margins

const numberingConfigs = [{
  reference: 'bul',
  levels: [
    { level: 0, format: d.LevelFormat.BULLET, text: '\u2022', alignment: d.AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
    { level: 1, format: d.LevelFormat.BULLET, text: '\u25E6', alignment: d.AlignmentType.LEFT, style: { paragraph: { indent: { left: 1440, hanging: 360 } } } },
  ],
}];
let numCount = 0;

// **bold** and _italic_ inline markup
function runs(text, base = {}) {
  if (Array.isArray(text)) return text;
  const out = [];
  const re = /(\*\*[^*]+\*\*|__[^_]+__|\[\[[^\]]+\]\])/g;
  let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new d.TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith('**')) out.push(new d.TextRun({ text: t.slice(2, -2), bold: true, ...base }));
    else if (t.startsWith('[[')) out.push(new d.TextRun({ text: '[' + t.slice(2, -2) + ']', highlight: 'yellow', ...base }));
    else out.push(new d.TextRun({ text: t.slice(2, -2), italics: true, ...base }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new d.TextRun({ text: text.slice(last), ...base }));
  return out;
}

const P = (text, o = {}) => new d.Paragraph({
  children: runs(text, o.run || {}),
  alignment: o.align || d.AlignmentType.JUSTIFIED,
  spacing: { after: o.after ?? 160, line: o.line ?? 300 },
  keepNext: o.keepNext,
  indent: o.indent,
});
const H1 = (t, o = {}) => new d.Paragraph({ heading: d.HeadingLevel.HEADING_1, pageBreakBefore: o.noBreak ? false : true, children: [new d.TextRun(t)] });
const H2 = (t) => new d.Paragraph({ heading: d.HeadingLevel.HEADING_2, children: [new d.TextRun(t)] });
const H3 = (t) => new d.Paragraph({ heading: d.HeadingLevel.HEADING_3, children: [new d.TextRun(t)] });
const H4 = (t) => new d.Paragraph({ children: [new d.TextRun({ text: t, bold: true, italics: true })], spacing: { before: 160, after: 80 }, keepNext: true });

const bullets = (items, level = 0) => items.map(it => new d.Paragraph({
  children: runs(it), numbering: { reference: 'bul', level },
  alignment: d.AlignmentType.LEFT, spacing: { after: 80, line: 290 },
}));
function numbered(items) {
  const ref = 'num' + (++numCount);
  numberingConfigs.push({ reference: ref, levels: [{ level: 0, format: d.LevelFormat.DECIMAL, text: '%1.', alignment: d.AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] });
  return items.map(it => new d.Paragraph({ children: runs(it), numbering: { reference: ref, level: 0 }, alignment: d.AlignmentType.LEFT, spacing: { after: 80, line: 290 } }));
}

// ---- captions (numbered per chapter) ----
const counters = { Figure: {}, Table: {} };
function nextNo(kind, ch) { counters[kind][ch] = (counters[kind][ch] || 0) + 1; return `${ch}.${counters[kind][ch]}`; }
const caption = (kind, ch, text) => new d.Paragraph({
  style: kind === 'Figure' ? 'FigCaption' : 'TabCaption',
  children: [new d.TextRun({ text: `${kind} ${nextNo(kind, ch)}: ${text}` })],
});

// ---- tables ----
const border = { style: d.BorderStyle.SINGLE, size: 4, color: '808080' };
const borders = { top: border, bottom: border, left: border, right: border };
function cell(text, width, o = {}) {
  const paras = (Array.isArray(text) ? text : [text]).map(t => new d.Paragraph({
    children: runs(String(t), { size: o.size || 19, bold: o.bold }),
    alignment: o.center ? d.AlignmentType.CENTER : d.AlignmentType.LEFT,
    spacing: { after: 40, line: 260 },
  }));
  return new d.TableCell({
    borders, width: { size: width, type: d.WidthType.DXA },
    shading: o.fill ? { fill: o.fill, type: d.ShadingType.CLEAR, color: 'auto' } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    verticalAlign: o.vcenter ? d.VerticalAlign.CENTER : undefined,
    columnSpan: o.span,
    children: paras,
  });
}
// cols: relative widths; rows: arrays of strings (or arrays for multi-paragraph cells)
function table(headers, rows, cols, o = {}) {
  const total = o.width || W;
  const sum = cols.reduce((a, b) => a + b, 0);
  const widths = cols.map(c => Math.floor(c / sum * total));
  widths[widths.length - 1] += total - widths.reduce((a, b) => a + b, 0);
  const trs = [];
  if (headers) trs.push(new d.TableRow({ tableHeader: true, cantSplit: true, children: headers.map((h, i) => cell(h, widths[i], { bold: true, fill: o.headFill || 'D9E2F3', size: o.size })) }));
  rows.forEach(r => trs.push(new d.TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, widths[i], { size: o.size, bold: o.firstBold && i === 0, fill: o.firstFill && i === 0 ? 'F2F2F2' : undefined })) })));
  return new d.Table({ width: { size: total, type: d.WidthType.DXA }, columnWidths: widths, rows: trs });
}
// table + caption below (FYP 1 style) + spacer
const T = (ch, cap, headers, rows, cols, o) => [table(headers, rows, cols, o), caption('Table', ch, cap)];

// ---- images ----
function imgSize(file) {
  const b = fs.readFileSync(file);
  if (b[0] === 0x89) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), type: 'png', b };
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xFF) { i++; continue; }
    const m = b[i + 1], len = b.readUInt16BE(i + 2);
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7), type: 'jpg', b };
    i += 2 + len;
  }
  throw new Error('size? ' + file);
}
function imgRun(file, maxWIn = 6.2, maxHIn = 8.2) {
  const s = imgSize(file);
  let w = maxWIn * 96, h = w * s.h / s.w;
  if (h > maxHIn * 96) { h = maxHIn * 96; w = h * s.w / s.h; }
  return new d.ImageRun({ type: s.type, data: s.b, transformation: { width: Math.round(w), height: Math.round(h) } });
}
const F = (ch, file, cap, maxW = 6.2, maxH = 8.0) => [
  new d.Paragraph({ children: [imgRun(file, maxW, maxH)], alignment: d.AlignmentType.CENTER, keepNext: true, spacing: { before: 120, after: 60 } }),
  caption('Figure', ch, cap),
];
// several images side by side with one caption
function Frow(ch, files, cap, eachW, maxH = 5.0) {
  const n = files.length; const cw = Math.floor(W / n);
  const nb = { style: d.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const nbs = { top: nb, bottom: nb, left: nb, right: nb };
  const t = new d.Table({
    width: { size: cw * n, type: d.WidthType.DXA }, columnWidths: files.map(() => cw), alignment: d.AlignmentType.CENTER,
    rows: [new d.TableRow({ cantSplit: true, children: files.map(f => new d.TableCell({ borders: nbs, width: { size: cw, type: d.WidthType.DXA }, children: [new d.Paragraph({ alignment: d.AlignmentType.CENTER, children: [imgRun(f, eachW, maxH)] })] })) })],
  });
  return [t, caption('Figure', ch, cap)];
}
const PB = () => new d.Paragraph({ children: [new d.PageBreak()] });
const blank = () => new d.Paragraph({ children: [], spacing: { after: 60 } });

module.exports = { d, FONT, W, P, H1, H2, H3, H4, bullets, numbered, caption, table, T, F, Frow, PB, blank, runs, numberingConfigs, imgRun, cell };
