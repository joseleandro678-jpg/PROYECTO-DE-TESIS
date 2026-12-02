const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, Table, TableRow, TableCell, WidthType, ShadingType,
  ImageRun, Header, Footer, PageNumber, LevelFormat, BorderStyle, VerticalAlign, HeadingLevel, PageBreak,
} = require("docx");
const { PARTE1, PARTE2 } = require("./content.js");

const IMG = path.join(__dirname, "..", "img");
const OUTDIR = process.argv[2] || path.join(__dirname, "..");
fs.mkdirSync(OUTDIR, { recursive: true });
const FONT = "Arial", ACC = "1F4E79", CW = 10000; // A4, márgenes 2 cm ≈ 10 000 DXA de ancho útil

function imgSize(f) {
  const b = fs.readFileSync(path.join(IMG, f));
  if (f.endsWith(".png")) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  return [1200, 1600]; // foto de la consola
}

// ---------------- DOCX ----------------
function runs(text, base = {}) {
  const out = []; const re = /(\*\*[^*]+\*\*|`[^`]+`)/g; let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    const t = m[0];
    if (t.startsWith("**")) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...base }));
    else out.push(new TextRun({ text: t.slice(1, -1), font: "Consolas", color: "8B1A1A", ...base, size: (base.size || 22) - 2 }));
    last = m.index + t.length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out;
}
const bd = { style: BorderStyle.SINGLE, size: 4, color: "A6A6A6" };
const NB = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
let numInst = 0;
const imgPara = (f, w) => { const [iw, ih] = imgSize(f); const h = Math.round(w * ih / iw);
  return new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 120 },
    children: [new ImageRun({ type: f.endsWith(".png") ? "png" : "jpg", data: fs.readFileSync(path.join(IMG, f)), transformation: { width: w, height: h } })] }); };
const cap = (t) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 60, after: 200 }, children: [new TextRun({ text: t, italics: true, size: 18, color: "555555" })] });

function toDocx(blocks) {
  const out = [];
  for (const b of blocks) {
    if (b.t === "h1") out.push(new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun(b.x)] }));
    else if (b.t === "h2") out.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(b.x)] }));
    else if (b.t === "p") out.push(new Paragraph({ children: runs(b.x), alignment: AlignmentType.JUSTIFIED, spacing: { after: 120, line: 288 } }));
    else if (b.t === "ul") b.x.forEach(i => out.push(new Paragraph({ children: runs(i), numbering: { reference: "bul", level: 0 }, spacing: { after: 60, line: 276 } })));
    else if (b.t === "ol") { numInst++; b.x.forEach(i => out.push(new Paragraph({ children: runs(i), numbering: { reference: "num", level: 0, instance: numInst }, spacing: { after: 60, line: 276 } }))); }
    else if (b.t === "img") { out.push(imgPara(b.f, b.w)); out.push(cap(b.cap)); }
    else if (b.t === "imgs") {
      const cw = CW / 2;
      out.push(new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: [cw, cw], rows: [new TableRow({ children: b.f.map(f => new TableCell({ width: { size: cw, type: WidthType.DXA }, borders: { top: NB, bottom: NB, left: NB, right: NB }, children: [imgPara(f, b.w)] })) })] }));
      out.push(cap(b.cap));
    }
    else if (b.t === "code") b.x.forEach((l, i) => out.push(new Paragraph({ children: [new TextRun({ text: l || " ", font: "Consolas", size: 19 })], shading: { type: ShadingType.CLEAR, fill: "F2F2F2", color: "auto" }, indent: { left: 284 }, spacing: { after: 0, before: i === 0 ? 80 : 0, line: 252 }, keepLines: true, keepNext: i < b.x.length - 1 })));
    else if (b.t === "table") {
      out.push(new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: b.w,
        rows: b.x.map((r, ri) => new TableRow({ tableHeader: ri === 0, cantSplit: true, children: r.map((c, ci) => new TableCell({
          borders: { top: bd, bottom: bd, left: bd, right: bd }, width: { size: b.w[ci], type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER,
          margins: { top: 50, bottom: 50, left: 100, right: 100 },
          shading: ri === 0 ? { type: ShadingType.CLEAR, fill: ACC, color: "auto" } : (ri % 2 === 0 ? { type: ShadingType.CLEAR, fill: "F2F6FB", color: "auto" } : undefined),
          children: [new Paragraph({ spacing: { after: 0 }, children: runs(c, ri === 0 ? { bold: true, color: "FFFFFF", size: 20 } : { size: 20 }) })] })) })) }));
      out.push(new Paragraph({ spacing: { after: 120 }, children: [] }));
    }
    else if (b.t === "note") {
      const color = b.k === "Consejo" ? "2E7D32" : (b.k === "Recomendación" ? ACC : "C55A11");
      const fill = b.k === "Consejo" ? "EDF7EE" : (b.k === "Recomendación" ? "EAF1F8" : "FDF0E6");
      out.push(new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: [CW], rows: [new TableRow({ cantSplit: true, children: [new TableCell({
        width: { size: CW, type: WidthType.DXA }, borders: { top: NB, bottom: NB, right: NB, left: { style: BorderStyle.SINGLE, size: 24, color } },
        shading: { type: ShadingType.CLEAR, fill, color: "auto" }, margins: { top: 90, bottom: 90, left: 180, right: 140 },
        children: [new Paragraph({ spacing: { after: 0, line: 276 }, children: [new TextRun({ text: b.k.toUpperCase() + ": ", bold: true, color }), ...runs(b.x, { size: 21 })] })] })] })] }));
      out.push(new Paragraph({ spacing: { after: 120 }, children: [] }));
    }
  }
  return out;
}

const cover = [
  new Paragraph({ spacing: { before: 500 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Universidad Tecnológica Nacional – Facultad Regional Tucumán", size: 24, bold: true })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 500 }, children: [new TextRun({ text: "Licenciatura en Tecnología Educativa · Robótica Educativa", size: 22, color: "555555" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [new TextRun({ text: "MANUAL DE USUARIO", size: 52, bold: true, color: ACC })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: "Recurso Educativo Interactivo Aplicando Sistemas de Inteligencia Embebida", size: 28, bold: true })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 300 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: ACC, space: 10 } }, children: [new TextRun({ text: "“Arcade Quiz”", size: 28, italics: true })] }),
  imgPara("00_consola.jpg", 240),
  new Paragraph({ spacing: { before: 300 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Parte 1: Manual del docente  ·  Parte 2: Guía técnica", size: 24, bold: true, color: ACC })] }),
  new Paragraph({ spacing: { before: 400 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Prof. Juárez José Leandro", size: 22 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Versión 1.0 · Diciembre de 2026", size: 22, color: "555555" })] }),
  new Paragraph({ children: [new PageBreak()] }),
  new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Índice")] }),
  ...[["PARTE 1 — MANUAL DEL DOCENTE", PARTE1], ["PARTE 2 — GUÍA TÉCNICA", PARTE2]].flatMap(([t, bl]) => [
    new Paragraph({ spacing: { before: 160, after: 80 }, children: [new TextRun({ text: t, bold: true, color: ACC })] }),
    ...bl.filter(b => b.t === "h2").map(b => new Paragraph({ indent: { left: 400 }, spacing: { after: 40 }, children: [new TextRun({ text: b.x, size: 21 })] })),
  ]),
  new Paragraph({ spacing: { before: 300, after: 120 }, children: [new TextRun({ text: "Cómo usar este manual", bold: true, color: ACC, size: 26 })] }),
  new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { line: 288, after: 120 }, children: runs("La **Parte 1** es para cualquier docente que quiera usar el recurso en el aula: cómo encenderlo, cargar las preguntas, tomar la evaluación y descargar los resultados en Excel. La **Parte 2** es para quien instala o repara el sistema: cómo cargar el programa en la consola y conectarla a una red WiFi nueva. Los recuadros **IMPORTANTE** señalan pasos que no hay que saltear y los recuadros **CONSEJO**, ayudas para trabajar más cómodo.") }),
];

const PAGE = { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 953, right: 953 } };
const doc = new Document({
  creator: "Juárez, José Leandro", title: "Manual de usuario – Arcade Quiz",
  styles: { default: { document: { run: { font: FONT, size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 34, bold: true, color: ACC },
        paragraph: { spacing: { before: 0, after: 200 }, keepNext: true, outlineLevel: 0, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: ACC, space: 6 } } } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 27, bold: true, color: ACC },
        paragraph: { spacing: { before: 300, after: 120 }, keepNext: true, keepLines: true, outlineLevel: 1 } },
    ] },
  numbering: { config: [
    { reference: "bul", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 567, hanging: 283 } } } }] },
    { reference: "num", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 567, hanging: 340 } } } }] },
  ] },
  sections: [
    { properties: { page: PAGE }, children: cover },
    { properties: { page: { ...PAGE, pageNumbers: { start: 1 } } },
      headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF", space: 4 } }, children: [new TextRun({ text: "Manual de usuario – Arcade Quiz · Licenciatura en Tecnología Educativa", italics: true, size: 16, color: "777777" })] })] }) },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ children: [PageNumber.CURRENT], size: 18, color: "777777" })] })] }) },
      children: [...toDocx(PARTE1), ...toDocx(PARTE2)] },
  ],
});

// ---------------- MARKDOWN ----------------
function toMd(blocks) {
  let md = ""; let fig = 0;
  for (const b of blocks) {
    if (b.t === "h1") md += `\n# ${b.x}\n\n`;
    else if (b.t === "h2") md += `\n## ${b.x}\n\n`;
    else if (b.t === "p") md += b.x + "\n\n";
    else if (b.t === "ul") md += b.x.map(i => "- " + i).join("\n") + "\n\n";
    else if (b.t === "ol") md += b.x.map((i, k) => `${k + 1}. ${i}`).join("\n") + "\n\n";
    else if (b.t === "img") md += `<p align="center"><img src="img/${b.f}" width="${Math.round(b.w * 1.15)}" alt="${b.cap}"><br><em>${b.cap}</em></p>\n\n`;
    else if (b.t === "imgs") md += `<p align="center">${b.f.map(f => `<img src="img/${f}" width="${Math.round(b.w * 1.15)}">`).join(" ")}<br><em>${b.cap}</em></p>\n\n`;
    else if (b.t === "code") md += "```text\n" + b.x.join("\n") + "\n```\n\n";
    else if (b.t === "table") { const [h, ...r] = b.x; md += `| ${h.join(" | ")} |\n|${h.map(() => "---").join("|")}|\n` + r.map(x => `| ${x.join(" | ")} |`).join("\n") + "\n\n"; }
    else if (b.t === "note") md += `> **${b.k.toUpperCase()}:** ${b.x}\n\n`;
  }
  return md;
}
const mdHead = (t) => `# ${t}\n\n**Recurso Educativo Interactivo Aplicando Sistemas de Inteligencia Embebida — “Arcade Quiz”**  \nUTN – FRT · Licenciatura en Tecnología Educativa · Robótica Educativa · Prof. Juárez José Leandro\n\n`;
fs.writeFileSync(path.join(OUTDIR, "01_MANUAL_DOCENTE.md"), mdHead("Manual del docente") + "> Versión en Word (con portada e índice): [Manual_de_Usuario_Arcade_Quiz.docx](Manual_de_Usuario_Arcade_Quiz.docx) · Guía técnica: [02_GUIA_TECNICA.md](02_GUIA_TECNICA.md)\n\n" + toMd(PARTE1.slice(1)).replace(/^\n/, ""));
fs.writeFileSync(path.join(OUTDIR, "02_GUIA_TECNICA.md"), mdHead("Guía técnica") + "> Para el uso en el aula ver el [Manual del docente](01_MANUAL_DOCENTE.md).\n\n" + toMd(PARTE2.slice(1)).replace(/^\n/, ""));

Packer.toBuffer(doc).then(buf => { fs.writeFileSync(path.join(OUTDIR, "Manual_de_Usuario_Arcade_Quiz.docx"), buf); console.log("ok", OUTDIR); });
