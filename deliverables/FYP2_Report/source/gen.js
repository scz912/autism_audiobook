const fs = require('fs');
const h = require('./h.js');
const { d, FONT } = h;
const c1 = require('./c1.js');
const { ch7 } = require('./c2.js');
const c3 = require('./c3.js');

const body = [
  ...c1.front(),
  ...c1.ch1(), ...c1.ch2(), ...c1.ch3(), ...c1.ch4(), ...c1.ch5(), ...c1.ch6(),
  ...ch7(),
  ...c3.ch8(), ...c3.ch9(), ...c3.ch10(), ...c3.refs(), ...c3.appendix(),
];

const footer = new d.Footer({ children: [new d.Paragraph({ alignment: d.AlignmentType.CENTER, children: [new d.TextRun({ children: [d.PageNumber.CURRENT], size: 18 })] })] });
const page = { size: { width: 11906, height: 16838 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } };

const doc = new d.Document({
  creator: 'Soh Chang Zheng', title: 'Audiobook for Autism: Visual Playlist - FYP 2 Report',
  features: { updateFields: true },
  styles: {
    default: { document: { run: { font: FONT, size: 22 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 28, bold: true }, paragraph: { spacing: { before: 120, after: 200 }, keepNext: true, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 24, bold: true }, paragraph: { spacing: { before: 280, after: 140 }, keepNext: true, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 22, bold: true }, paragraph: { spacing: { before: 220, after: 120 }, keepNext: true, outlineLevel: 2 } },
      { id: 'FigCaption', name: 'Figure Caption', basedOn: 'Normal', next: 'Normal', run: { font: FONT, size: 19, italics: false }, paragraph: { alignment: d.AlignmentType.CENTER, spacing: { before: 60, after: 240 } } },
      { id: 'TabCaption', name: 'Table Caption', basedOn: 'Normal', next: 'Normal', run: { font: FONT, size: 19 }, paragraph: { alignment: d.AlignmentType.CENTER, spacing: { before: 100, after: 240 } } },
    ],
  },
  numbering: { config: h.numberingConfigs },
  sections: [
    { properties: { page }, children: c1.cover() },
    { properties: { page, pageNumbers: { start: 1 } }, footers: { default: footer }, children: body },
  ],
});

d.Packer.toBuffer(doc).then(b => {
  const out = process.argv[2] || 'FYP2_Report.docx';
  fs.writeFileSync(out, b); console.log('wrote', out, b.length);
});
