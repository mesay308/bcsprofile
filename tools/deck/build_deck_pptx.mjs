import path from "node:path";
import PptxGenJS from "pptxgenjs";
import { BRAND, SLIDES } from "./content.mjs";

const root = path.resolve(import.meta.dirname, "..", "..");
const logoPath = path.join(root, BRAND.logoRel);
const FONT = "Segoe UI";

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pptx.author = "BCS | Banking and Corporate Services";
pptx.company = BRAND.legalName;
pptx.title = "BCS Company Profile - Enterprise ERP Solutions (2026)";
pptx.subject = "Enterprise ERP (Odoo & Oracle), Implementation Methodology, Banking & Payments";

const C = {
  header: BRAND.headerHex,
  blue: BRAND.blueHex,
  navy: BRAND.navyHex,
  slate: BRAND.slateHex,
  yellow: BRAND.yellowHex,
  gold: BRAND.goldHex,
  cream: BRAND.creamHex,
  bg: BRAND.bgHex,
  text: BRAND.textHex,
  muted: BRAND.mutedHex,
  line: BRAND.lineHex,
  white: BRAND.whiteHex,
};

// Shared Master Slide for Content Slides (02-14)
pptx.defineSlideMaster({
  title: "BCS_CONTENT",
  background: { color: C.bg },
  objects: [
    // Header white band
    { rect: { x: 0, y: 0, w: 13.333, h: 0.96, fill: { color: C.white } } },
    // Subtle header divider line
    { rect: { x: 0, y: 0.95, w: 13.333, h: 0.02, fill: { color: C.line } } },
    // Logo pill container top-right
    {
      roundRect: {
        x: 11.15,
        y: 0.16,
        w: 1.75,
        h: 0.62,
        rectRadius: 0.08,
        fill: { color: C.header },
        line: { color: C.yellow, width: 1 },
      },
    },
    { image: { path: logoPath, x: 11.28, y: 0.23, w: 1.49, h: 0.48, sizing: { type: "contain", w: 1.49, h: 0.48 } } },
    // Footer dark blue bar with yellow top accent
    { rect: { x: 0, y: 7.08, w: 13.333, h: 0.03, fill: { color: C.yellow } } },
    { rect: { x: 0, y: 7.11, w: 13.333, h: 0.39, fill: { color: C.header } } },
    {
      text: {
        text: `${BRAND.legalName} · ${BRAND.brandName}`,
        options: { x: 0.55, y: 7.15, w: 5.5, h: 0.28, fontFace: FONT, fontSize: 8.5, color: "D9E5EC" },
      },
    },
    {
      text: {
        text: BRAND.website,
        options: { x: 5.5, y: 7.15, w: 2.33, h: 0.28, fontFace: FONT, fontSize: 8.5, color: "C3D6E2", align: "center" },
      },
    },
  ],
});

const addContentSlide = (s) => {
  const slide = pptx.addSlide({ masterName: "BCS_CONTENT" });
  slide.addNotes(s.notes);
  slide.addText(s.kicker.toUpperCase(), {
    x: 0.55,
    y: 0.14,
    w: 10.3,
    h: 0.22,
    fontFace: FONT,
    fontSize: 9,
    bold: true,
    color: C.gold,
    charSpacing: 1.2,
    margin: 0,
  });
  slide.addText(s.title, {
    x: 0.55,
    y: 0.36,
    w: 10.4,
    h: 0.48,
    fontFace: FONT,
    fontSize: 20,
    bold: true,
    color: C.navy,
    margin: 0,
  });
  slide.addText(`${String(s.id).padStart(2, "0")} / ${String(SLIDES.length).padStart(2, "0")}`, {
    x: 11.4,
    y: 7.15,
    w: 1.4,
    h: 0.28,
    fontFace: FONT,
    fontSize: 9,
    bold: true,
    color: C.yellow,
    align: "right",
    margin: 0,
  });
  if (s.lead) {
    slide.addText(s.lead, {
      x: 0.55,
      y: 1.08,
      w: 12.23,
      h: 0.42,
      fontFace: FONT,
      fontSize: 11,
      color: "334E5E",
      margin: 0,
    });
  }
  return slide;
};

const addCard = (slide, { x, y, w, h, fill = C.white, border = C.line, topBar = null, leftBar = null }) => {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.06,
    fill: { color: fill },
    line: { color: border, width: 1 },
  });
  if (topBar) {
    slide.addShape(pptx.ShapeType.rect, { x: x + 0.04, y, w: w - 0.08, h: 0.06, fill: { color: topBar } });
  }
  if (leftBar) {
    slide.addShape(pptx.ShapeType.rect, { x, y: y + 0.05, w: 0.06, h: h - 0.1, fill: { color: leftBar } });
  }
};

// ---------------- SLIDE 01: COVER ----------------
{
  const s = SLIDES[0];
  const slide = pptx.addSlide();
  slide.background = { color: C.navy };
  slide.addNotes(s.notes);

  // Subtle geometric decorative rings on right (native editable ovals)
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 9.25,
    y: 1.35,
    w: 3.6,
    h: 3.6,
    fill: { color: C.blue, transparency: 55 },
    line: { color: C.yellow, width: 1, dashType: "dash", transparency: 40 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 10.0,
    y: 2.1,
    w: 2.1,
    h: 2.1,
    fill: { color: C.slate, transparency: 45 },
    line: { color: C.white, width: 1, transparency: 65 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 10.68,
    y: 2.78,
    w: 0.74,
    h: 0.74,
    fill: { color: C.yellow, transparency: 20 },
    line: { color: C.yellow, width: 1.5 },
  });

  // Top brand header band matching exact logo background
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.95, fill: { color: C.header } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0.95, w: 13.333, h: 0.04, fill: { color: C.yellow } });
  slide.addImage({ path: logoPath, x: 0.65, y: 0.17, w: 2.1, h: 0.62, sizing: { type: "contain", w: 2.1, h: 0.62 } });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 9.65,
    y: 0.27,
    w: 3.05,
    h: 0.42,
    rectRadius: 0.2,
    fill: { color: C.blue },
    line: { color: C.yellow, width: 1 },
  });
  slide.addText(`EXECUTIVE PRESENTATION · ${s.year}`, {
    x: 9.65,
    y: 0.27,
    w: 3.05,
    h: 0.42,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.yellow,
    align: "center",
    valign: "middle",
  });

  // Cover pill + two-color split title
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.65,
    y: 1.42,
    w: 6.45,
    h: 0.36,
    rectRadius: 0.18,
    fill: { color: C.blue },
    line: { color: "4A758E", width: 1 },
  });
  slide.addText(s.kicker.toUpperCase(), {
    x: 0.65,
    y: 1.42,
    w: 6.45,
    h: 0.36,
    fontFace: FONT,
    fontSize: 9,
    bold: true,
    color: C.yellow,
    align: "center",
    valign: "middle",
  });

  slide.addText(s.title, {
    x: 0.65,
    y: 1.98,
    w: 8.4,
    h: 0.72,
    fontFace: FONT,
    fontSize: 32,
    bold: true,
    color: C.white,
    margin: 0,
  });
  slide.addText(s.subtitle, {
    x: 0.65,
    y: 2.74,
    w: 8.8,
    h: 0.55,
    fontFace: FONT,
    fontSize: 23,
    bold: true,
    color: C.yellow,
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.65, y: 3.44, w: 1.3, h: 0.08, rectRadius: 0.04, fill: { color: C.yellow } });
  slide.addText(s.tagline, {
    x: 0.65,
    y: 3.72,
    w: 8.1,
    h: 1.3,
    fontFace: FONT,
    fontSize: 13.5,
    color: "E4EEF3",
    lineSpacingMultiple: 1.25,
    margin: 0,
  });

  // Bottom KPI Band
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 5.72, w: 13.333, h: 0.04, fill: { color: C.yellow } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 5.76, w: 13.333, h: 1.74, fill: { color: C.bg } });
  s.kpis.forEach((k, i) => {
    const x = 0.65 + i * 4.1;
    addCard(slide, { x, y: 6.02, w: 3.83, h: 1.15, fill: C.white, border: C.line });
    slide.addShape(pptx.ShapeType.rect, { x: x + 0.04, y: 7.11, w: 3.75, h: 0.06, fill: { color: C.yellow } });
    slide.addText(k.value, {
      x: x + 0.2,
      y: 6.14,
      w: 1.55,
      h: 0.85,
      fontFace: FONT,
      fontSize: 26,
      bold: true,
      color: C.navy,
      valign: "middle",
      margin: 0,
    });
    slide.addText(k.label, {
      x: x + 1.78,
      y: 6.14,
      w: 1.9,
      h: 0.85,
      fontFace: FONT,
      fontSize: 10.5,
      color: "466070",
      valign: "middle",
      margin: 0,
    });
  });
}

// ---------------- SLIDE 02: OVERVIEW HUB ----------------
{
  const s = SLIDES[1];
  const slide = addContentSlide(s);

  // Left: Native 5-Spoke Hub Diagram
  const cx = 2.85, cy = 4.25;
  slide.addShape(pptx.ShapeType.ellipse, {
    x: cx - 1.95,
    y: cy - 1.95,
    w: 3.9,
    h: 3.9,
    fill: { color: C.white },
    line: { color: C.line, width: 1.5, dashType: "dash" },
  });
  const spokeCoords = [
    { x: cx, y: cy - 1.75, n: "01", lbl: "ERP" },
    { x: cx + 1.66, y: cy - 0.54, n: "02", lbl: "Banking" },
    { x: cx + 1.03, y: cy + 1.42, n: "03", lbl: "10+ Yrs" },
    { x: cx - 1.03, y: cy + 1.42, n: "04", lbl: "WB / IMF" },
    { x: cx - 1.66, y: cy - 0.54, n: "05", lbl: "Region" },
  ];
  spokeCoords.forEach((pt) => {
    const x1 = Math.min(cx, pt.x), y1 = Math.min(cy, pt.y);
    const dx = pt.x - cx, dy = pt.y - cy;
    slide.addShape(pptx.ShapeType.line, {
      x: x1,
      y: y1,
      w: Math.max(0.01, Math.abs(dx)),
      h: Math.max(0.01, Math.abs(dy)),
      flipH: dx < 0,
      flipV: dy < 0,
      line: { color: C.blue, width: 1.8 },
    });
  });
  // Center hub
  slide.addShape(pptx.ShapeType.ellipse, {
    x: cx - 0.82,
    y: cy - 0.82,
    w: 1.64,
    h: 1.64,
    fill: { color: C.header },
    line: { color: C.yellow, width: 3 },
  });
  slide.addText("BCS CORE\nERP & Banking", {
    x: cx - 0.78,
    y: cy - 0.5,
    w: 1.56,
    h: 1.0,
    fontFace: FONT,
    fontSize: 12,
    bold: true,
    color: C.yellow,
    align: "center",
    valign: "middle",
  });
  spokeCoords.forEach((pt) => {
    slide.addShape(pptx.ShapeType.ellipse, {
      x: pt.x - 0.44,
      y: pt.y - 0.44,
      w: 0.88,
      h: 0.88,
      fill: { color: C.white },
      line: { color: C.blue, width: 2 },
    });
    slide.addText(`${pt.n}\n${pt.lbl}`, {
      x: pt.x - 0.42,
      y: pt.y - 0.36,
      w: 0.84,
      h: 0.72,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: C.navy,
      align: "center",
      valign: "middle",
    });
  });

  // Right: 5 detail cards
  s.spokes.forEach((sp, i) => {
    const y = 1.68 + i * 1.02;
    addCard(slide, { x: 5.55, y, w: 7.23, h: 0.9, fill: C.white, border: C.line, leftBar: C.yellow });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 5.75,
      y: y + 0.22,
      w: 0.46,
      h: 0.46,
      rectRadius: 0.08,
      fill: { color: C.blue },
    });
    slide.addText(`0${i + 1}`, {
      x: 5.75,
      y: y + 0.22,
      w: 0.46,
      h: 0.46,
      fontFace: FONT,
      fontSize: 10,
      bold: true,
      color: C.yellow,
      align: "center",
      valign: "middle",
    });
    slide.addText(sp.title, {
      x: 6.35,
      y: y + 0.1,
      w: 6.25,
      h: 0.28,
      fontFace: FONT,
      fontSize: 12,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(sp.desc, {
      x: 6.35,
      y: y + 0.38,
      w: 6.25,
      h: 0.44,
      fontFace: FONT,
      fontSize: 9.8,
      color: "466070",
      margin: 0,
    });
  });
}

// ---------------- SLIDE 03: MISSION, VISION, CORE VALUES ----------------
{
  const s = SLIDES[2];
  const slide = addContentSlide(s);

  s.pillars.forEach((p, i) => {
    const x = 0.55 + i * 4.15;
    addCard(slide, { x, y: 1.72, w: 3.92, h: 4.15, fill: C.white, border: C.line });
    slide.addShape(pptx.ShapeType.rect, { x, y: 1.72, w: 3.92, h: 1.08, fill: { color: C.header } });
    slide.addShape(pptx.ShapeType.rect, { x, y: 2.8, w: 3.92, h: 0.07, fill: { color: C.yellow } });
    slide.addText(p.tag, {
      x: x + 0.24,
      y: 1.86,
      w: 3.4,
      h: 0.25,
      fontFace: FONT,
      fontSize: 9,
      bold: true,
      color: C.yellow,
      charSpacing: 1.5,
      margin: 0,
    });
    slide.addText(p.title, {
      x: x + 0.24,
      y: 2.15,
      w: 3.45,
      h: 0.55,
      fontFace: FONT,
      fontSize: 14,
      bold: true,
      color: C.white,
      margin: 0,
    });
    slide.addText(p.text, {
      x: x + 0.24,
      y: 3.1,
      w: 3.44,
      h: 2.55,
      fontFace: FONT,
      fontSize: 12,
      color: C.text,
      lineSpacingMultiple: 1.28,
      valign: "top",
      margin: 0,
    });
  });

  // Pedestal base
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.55,
    y: 6.12,
    w: 12.23,
    h: 0.68,
    rectRadius: 0.08,
    fill: { color: C.navy },
    line: { color: C.yellow, width: 1.5 },
  });
  slide.addText(s.foundation.toUpperCase(), {
    x: 0.55,
    y: 6.12,
    w: 12.23,
    h: 0.68,
    fontFace: FONT,
    fontSize: 11.5,
    bold: true,
    color: C.white,
    align: "center",
    valign: "middle",
  });
}

// ---------------- SLIDE 04: CORE VALUE PROPOSITION ----------------
{
  const s = SLIDES[3];
  const slide = addContentSlide(s);

  // Bridge Banner
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.55,
    y: 1.56,
    w: 12.23,
    h: 0.62,
    rectRadius: 0.08,
    fill: { color: C.navy },
  });
  slide.addShape(pptx.ShapeType.rect, { x: 0.55, y: 1.56, w: 0.08, h: 0.62, fill: { color: C.yellow } });
  slide.addText("Bridging Both Gaps:", {
    x: 0.8,
    y: 1.66,
    w: 2.2,
    h: 0.4,
    fontFace: FONT,
    fontSize: 11.5,
    bold: true,
    color: C.yellow,
    valign: "middle",
  });
  // Native bridge pill diagram
  slide.addShape(pptx.ShapeType.roundRect, { x: 3.1, y: 1.68, w: 2.8, h: 0.38, rectRadius: 0.08, fill: { color: C.slate } });
  slide.addText("Business Process Depth", { x: 3.1, y: 1.68, w: 2.8, h: 0.38, fontFace: FONT, fontSize: 10.5, bold: true, color: C.white, align: "center", valign: "middle" });
  slide.addText("+", { x: 5.95, y: 1.66, w: 0.4, h: 0.4, fontFace: FONT, fontSize: 16, bold: true, color: C.yellow, align: "center", valign: "middle" });
  slide.addShape(pptx.ShapeType.roundRect, { x: 6.4, y: 1.68, w: 2.8, h: 0.38, rectRadius: 0.08, fill: { color: C.slate } });
  slide.addText("Banking-Grade Rigor", { x: 6.4, y: 1.68, w: 2.8, h: 0.38, fontFace: FONT, fontSize: 10.5, bold: true, color: C.white, align: "center", valign: "middle" });
  slide.addShape(pptx.ShapeType.rightArrow, { x: 9.32, y: 1.74, w: 0.42, h: 0.26, fill: { color: C.yellow } });
  slide.addShape(pptx.ShapeType.roundRect, { x: 9.85, y: 1.68, w: 2.7, h: 0.38, rectRadius: 0.08, fill: { color: C.yellow } });
  slide.addText("Successful Enterprise ERP", { x: 9.85, y: 1.68, w: 2.7, h: 0.38, fontFace: FONT, fontSize: 10.5, bold: true, color: C.navy, align: "center", valign: "middle" });

  // Left: 6 Business Experience cards (2x3)
  slide.addText(s.leftTitle.toUpperCase(), {
    x: 0.55,
    y: 2.34,
    w: 7.2,
    h: 0.28,
    fontFace: FONT,
    fontSize: 10,
    bold: true,
    color: C.blue,
    margin: 0,
  });
  s.leftItems.forEach((it, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.55 + col * 3.68;
    const y = 2.66 + row * 1.42;
    addCard(slide, { x, y, w: 3.52, h: 1.28, fill: C.white, border: C.line, topBar: C.blue });
    slide.addText(`0${idx + 1}. ${it.title}`, {
      x: x + 0.16,
      y: y + 0.16,
      w: 3.2,
      h: 0.38,
      fontFace: FONT,
      fontSize: 10.5,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(it.desc, {
      x: x + 0.16,
      y: y + 0.58,
      w: 3.2,
      h: 0.6,
      fontFace: FONT,
      fontSize: 9.2,
      color: "466070",
      margin: 0,
    });
  });

  // Right: 4 Banking-Grade Standards
  slide.addText(s.rightTitle.toUpperCase(), {
    x: 8.12,
    y: 2.34,
    w: 4.65,
    h: 0.28,
    fontFace: FONT,
    fontSize: 10,
    bold: true,
    color: C.blue,
    margin: 0,
  });
  s.rightItems.forEach((it, idx) => {
    const y = 2.66 + idx * 1.07;
    addCard(slide, { x: 8.12, y, w: 4.66, h: 0.95, fill: C.cream, border: C.yellow, leftBar: C.blue });
    slide.addText(it.title, {
      x: 8.32,
      y: y + 0.1,
      w: 4.3,
      h: 0.28,
      fontFace: FONT,
      fontSize: 11,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(it.desc, {
      x: 8.32,
      y: y + 0.39,
      w: 4.3,
      h: 0.48,
      fontFace: FONT,
      fontSize: 9.2,
      color: C.text,
      margin: 0,
    });
  });
}

// ---------------- SLIDE 05: WHY CHOOSE BCS ----------------
{
  const s = SLIDES[4];
  const slide = addContentSlide(s);

  slide.addText("FIVE MEASURABLE CLIENT OUTCOMES", {
    x: 0.55,
    y: 1.58,
    w: 7.2,
    h: 0.26,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.gold,
    margin: 0,
  });
  s.outcomes.forEach((o, i) => {
    const y = 1.9 + i * 0.85;
    addCard(slide, { x: 0.55, y, w: 7.15, h: 0.74, fill: C.white, border: C.line });
    slide.addShape(pptx.ShapeType.ellipse, { x: 0.74, y: y + 0.16, w: 0.42, h: 0.42, fill: { color: C.yellow } });
    slide.addText(`0${i + 1}`, {
      x: 0.74,
      y: y + 0.16,
      w: 0.42,
      h: 0.42,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: C.navy,
      align: "center",
      valign: "middle",
    });
    slide.addText(o.title, {
      x: 1.32,
      y: y + 0.1,
      w: 6.2,
      h: 0.26,
      fontFace: FONT,
      fontSize: 11.5,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(o.desc, {
      x: 1.32,
      y: y + 0.37,
      w: 6.2,
      h: 0.3,
      fontFace: FONT,
      fontSize: 9.5,
      color: "466070",
      margin: 0,
    });
  });

  slide.addText("HOW WE ENGAGE", {
    x: 8.05,
    y: 1.58,
    w: 4.7,
    h: 0.26,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.gold,
    margin: 0,
  });
  s.lenses.forEach((l, i) => {
    const y = 1.9 + i * 1.16;
    addCard(slide, { x: 8.05, y, w: 4.73, h: 1.03, fill: C.white, border: C.line, leftBar: C.blue });
    slide.addText(l.title, {
      x: 8.26,
      y: y + 0.12,
      w: 4.35,
      h: 0.28,
      fontFace: FONT,
      fontSize: 11.5,
      bold: true,
      color: C.blue,
      margin: 0,
    });
    slide.addText(l.desc, {
      x: 8.26,
      y: y + 0.42,
      w: 4.35,
      h: 0.52,
      fontFace: FONT,
      fontSize: 9.8,
      color: "466070",
      margin: 0,
    });
  });
  addCard(slide, { x: 8.05, y: 5.4, w: 4.73, h: 0.64, fill: C.cream, border: C.yellow });
  slide.addText("Multinational Partners: Odoo · Oracle · IDEMIA · Advancing with Ethio telecom", {
    x: 8.22,
    y: 5.46,
    w: 4.4,
    h: 0.52,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.navy,
    valign: "middle",
    margin: 0,
  });

  // Closing Banner
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.55, y: 6.26, w: 12.23, h: 0.58, rectRadius: 0.08, fill: { color: C.header } });
  slide.addShape(pptx.ShapeType.rect, { x: 0.55, y: 6.26, w: 0.09, h: 0.58, fill: { color: C.yellow } });
  slide.addText(s.valueBanner, {
    x: 0.8,
    y: 6.26,
    w: 11.8,
    h: 0.58,
    fontFace: FONT,
    fontSize: 11.5,
    bold: true,
    color: C.yellow,
    valign: "middle",
    margin: 0,
  });
}

// ---------------- SLIDE 06: DUAL ERP ECOSYSTEM ----------------
{
  const s = SLIDES[5];
  const slide = addContentSlide(s);

  // Top Discovery Gateway box + branching arrows
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 3.35,
    y: 1.62,
    w: 6.63,
    h: 0.78,
    rectRadius: 0.1,
    fill: { color: C.header },
    line: { color: C.yellow, width: 2 },
  });
  slide.addText(s.gateway.title.toUpperCase(), {
    x: 3.35,
    y: 1.68,
    w: 6.63,
    h: 0.3,
    fontFace: FONT,
    fontSize: 11.5,
    bold: true,
    color: C.yellow,
    align: "center",
    margin: 0,
  });
  slide.addText(s.gateway.sub, {
    x: 3.35,
    y: 2.0,
    w: 6.63,
    h: 0.3,
    fontFace: FONT,
    fontSize: 10,
    color: "E3EEF4",
    align: "center",
    margin: 0,
  });

  // Branch lines
  slide.addShape(pptx.ShapeType.line, { x: 6.66, y: 2.4, w: 0.01, h: 0.22, line: { color: C.blue, width: 2 } });
  slide.addShape(pptx.ShapeType.line, { x: 3.55, y: 2.62, w: 6.22, h: 0.01, line: { color: C.blue, width: 2 } });
  slide.addShape(pptx.ShapeType.downArrow, { x: 3.43, y: 2.62, w: 0.24, h: 0.32, fill: { color: C.yellow } });
  slide.addShape(pptx.ShapeType.downArrow, { x: 9.65, y: 2.62, w: 0.24, h: 0.32, fill: { color: C.blue } });

  // Two platform cards
  s.platforms.forEach((p, idx) => {
    const x = 0.55 + idx * 6.26;
    addCard(slide, {
      x,
      y: 3.04,
      w: 5.97,
      h: 3.78,
      fill: p.highlight ? C.cream : C.white,
      border: p.highlight ? C.yellow : C.line,
      topBar: p.highlight ? C.yellow : C.blue,
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.28,
      y: 3.24,
      w: 2.45,
      h: 0.3,
      rectRadius: 0.14,
      fill: { color: p.highlight ? C.yellow : C.blue },
    });
    slide.addText(p.badge, {
      x: x + 0.28,
      y: 3.24,
      w: 2.45,
      h: 0.3,
      fontFace: FONT,
      fontSize: 8.5,
      bold: true,
      color: p.highlight ? C.navy : C.yellow,
      align: "center",
      valign: "middle",
    });
    slide.addText(p.name, {
      x: x + 0.28,
      y: 3.64,
      w: 5.4,
      h: 0.42,
      fontFace: FONT,
      fontSize: 18,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(p.audience, {
      x: x + 0.28,
      y: 4.1,
      w: 5.4,
      h: 0.45,
      fontFace: FONT,
      fontSize: 11,
      bold: true,
      color: C.blue,
      margin: 0,
    });
    slide.addShape(pptx.ShapeType.rect, { x: x + 0.28, y: 4.6, w: 5.4, h: 0.015, fill: { color: C.line } });
    const bullets = p.points.map((pt) => ({
      text: pt,
      options: { bullet: true, breakLine: true, paraSpaceAfter: 6, color: C.text },
    }));
    slide.addText(bullets, {
      x: x + 0.28,
      y: 4.74,
      w: 5.4,
      h: 1.9,
      fontFace: FONT,
      fontSize: 10.8,
      margin: 0,
    });
  });
}

// ---------------- SLIDE 07: ODOO FOR ETHIOPIAN ENTERPRISES ----------------
{
  const s = SLIDES[6];
  const slide = addContentSlide(s);

  // KPI strip
  s.stats.forEach((st, i) => {
    const x = 0.55 + i * 4.15;
    slide.addShape(pptx.ShapeType.roundRect, { x, y: 1.56, w: 3.92, h: 0.72, rectRadius: 0.08, fill: { color: C.header } });
    slide.addShape(pptx.ShapeType.rect, { x: x + 0.04, y: 2.23, w: 3.84, h: 0.05, fill: { color: C.yellow } });
    slide.addText(st.value, {
      x: x + 0.2,
      y: 1.62,
      w: 1.45,
      h: 0.56,
      fontFace: FONT,
      fontSize: 20,
      bold: true,
      color: C.yellow,
      valign: "middle",
      margin: 0,
    });
    slide.addText(st.label, {
      x: x + 1.68,
      y: 1.62,
      w: 2.1,
      h: 0.56,
      fontFace: FONT,
      fontSize: 10.5,
      color: C.white,
      valign: "middle",
      margin: 0,
    });
  });

  // 10 Advantages (2 columns x 5 rows)
  s.advantages.forEach((a, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.55 + col * 6.24;
    const y = 2.46 + row * 0.89;
    const special = a.num === "05" || a.num === "06";
    addCard(slide, {
      x,
      y,
      w: 5.99,
      h: 0.78,
      fill: special ? C.cream : C.white,
      border: special ? C.yellow : C.line,
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.15,
      y: y + 0.18,
      w: 0.42,
      h: 0.42,
      rectRadius: 0.08,
      fill: { color: special ? C.yellow : C.blue },
    });
    slide.addText(a.num, {
      x: x + 0.15,
      y: y + 0.18,
      w: 0.42,
      h: 0.42,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: special ? C.navy : C.yellow,
      align: "center",
      valign: "middle",
    });
    slide.addText(a.title, {
      x: x + 0.7,
      y: y + 0.09,
      w: 5.12,
      h: 0.25,
      fontFace: FONT,
      fontSize: 11,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(a.desc, {
      x: x + 0.7,
      y: y + 0.36,
      w: 5.12,
      h: 0.36,
      fontFace: FONT,
      fontSize: 9.3,
      color: "466070",
      margin: 0,
    });
  });
}

// ---------------- SLIDE 08: ODOO BUSINESS FLOW & SECTORS ----------------
{
  const s = SLIDES[7];
  const slide = addContentSlide(s);

  slide.addText("SIX CONNECTED CORE MODULE DOMAINS", {
    x: 0.55,
    y: 1.56,
    w: 12,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.gold,
    margin: 0,
  });
  s.domains.forEach((d, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 0.55 + col * 4.16;
    const y = 1.88 + row * 1.58;
    addCard(slide, { x, y, w: 3.91, h: 1.42, fill: C.white, border: C.line, topBar: C.blue });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.16,
      y: y + 0.18,
      w: 0.38,
      h: 0.38,
      rectRadius: 0.06,
      fill: { color: C.blue },
    });
    slide.addText(d.code, {
      x: x + 0.16,
      y: y + 0.18,
      w: 0.38,
      h: 0.38,
      fontFace: FONT,
      fontSize: 10.5,
      bold: true,
      color: C.yellow,
      align: "center",
      valign: "middle",
    });
    slide.addText(d.title, {
      x: x + 0.64,
      y: y + 0.2,
      w: 3.12,
      h: 0.34,
      fontFace: FONT,
      fontSize: 11.5,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(d.items, {
      x: x + 0.16,
      y: y + 0.64,
      w: 3.58,
      h: 0.66,
      fontFace: FONT,
      fontSize: 9.5,
      color: "466070",
      margin: 0,
    });
  });

  slide.addText("TARGET ETHIOPIAN INDUSTRIES & ENTERPRISES", {
    x: 0.55,
    y: 5.14,
    w: 12,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.gold,
    margin: 0,
  });
  s.industries.forEach((ind, i) => {
    const x = 0.55 + i * 2.48;
    addCard(slide, {
      x,
      y: 5.44,
      w: 2.31,
      h: 1.42,
      fill: i === 0 ? C.cream : C.white,
      border: i === 0 ? C.yellow : C.line,
      leftBar: C.yellow,
    });
    slide.addText(ind.name, {
      x: x + 0.16,
      y: 5.58,
      w: 2.02,
      h: 0.38,
      fontFace: FONT,
      fontSize: 10.5,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(ind.sub, {
      x: x + 0.16,
      y: 6.0,
      w: 2.02,
      h: 0.76,
      fontFace: FONT,
      fontSize: 9.2,
      color: "466070",
      margin: 0,
    });
  });
}

// ---------------- SLIDE 09: ORACLE GLOBAL ARCHITECTURE ----------------
{
  const s = SLIDES[8];
  const slide = addContentSlide(s);

  // Left: Stack + Sectors
  slide.addText("CORE ORACLE MODULES & CLOUD CAPABILITIES", {
    x: 0.55,
    y: 1.56,
    w: 7.0,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.gold,
    margin: 0,
  });
  s.stack.forEach((st, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.55 + col * 3.55;
    const y = 1.88 + row * 0.72;
    addCard(slide, { x, y, w: 3.38, h: 0.6, fill: C.white, border: C.line, leftBar: C.blue });
    slide.addText(`0${i + 1}  ${st}`, {
      x: x + 0.16,
      y: y + 0.08,
      w: 3.1,
      h: 0.44,
      fontFace: FONT,
      fontSize: 10,
      bold: true,
      color: C.navy,
      valign: "middle",
      margin: 0,
    });
  });

  slide.addText("TARGET ENTERPRISE SECTORS", {
    x: 0.55,
    y: 4.18,
    w: 7.0,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.gold,
    margin: 0,
  });
  s.sectors.forEach((sec, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.55 + col * 3.55;
    const y = 4.48 + row * 0.78;
    addCard(slide, { x, y, w: 3.38, h: 0.66, fill: C.white, border: C.line });
    slide.addShape(pptx.ShapeType.ellipse, { x: x + 0.14, y: y + 0.26, w: 0.12, h: 0.12, fill: { color: C.yellow } });
    slide.addText(sec, {
      x: x + 0.34,
      y: y + 0.08,
      w: 2.94,
      h: 0.5,
      fontFace: FONT,
      fontSize: 9.4,
      color: C.text,
      valign: "middle",
      margin: 0,
    });
  });

  // Right: Dark Blue Global Support Panel with 4-center orbital diagram
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 7.9,
    y: 1.56,
    w: 4.88,
    h: 5.28,
    rectRadius: 0.1,
    fill: { color: C.header },
  });
  slide.addShape(pptx.ShapeType.rect, { x: 7.9, y: 1.56, w: 4.88, h: 0.08, fill: { color: C.yellow } });
  slide.addText("ORACLE PARTNER NETWORK · GLOBAL REACH", {
    x: 8.15,
    y: 1.78,
    w: 4.4,
    h: 0.24,
    fontFace: FONT,
    fontSize: 8.5,
    bold: true,
    color: C.yellow,
    margin: 0,
  });
  slide.addText("24/7 Support in 24 Languages", {
    x: 8.15,
    y: 2.04,
    w: 4.4,
    h: 0.38,
    fontFace: FONT,
    fontSize: 15,
    bold: true,
    color: C.white,
    margin: 0,
  });

  // Orbital diagram (native shapes)
  const gx = 10.34, gy = 3.85;
  slide.addShape(pptx.ShapeType.ellipse, {
    x: gx - 1.9,
    y: gy - 1.05,
    w: 3.8,
    h: 2.1,
    fill: { color: C.blue, transparency: 70 },
    line: { color: C.yellow, width: 1.2, dashType: "dash" },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: gx - 0.55,
    y: gy - 0.55,
    w: 1.1,
    h: 1.1,
    fill: { color: C.yellow },
  });
  slide.addText("24 / 7\n24 Langs", {
    x: gx - 0.52,
    y: gy - 0.4,
    w: 1.04,
    h: 0.8,
    fontFace: FONT,
    fontSize: 10,
    bold: true,
    color: C.navy,
    align: "center",
    valign: "middle",
  });
  const centers = [
    { x: 8.2, y: 2.66, name: "Buenos Aires", reg: "Americas" },
    { x: 10.75, y: 2.66, name: "Bucharest", reg: "EMEA" },
    { x: 8.2, y: 4.65, name: "Bangalore", reg: "South Asia" },
    { x: 10.75, y: 4.65, name: "Beijing", reg: "Asia-Pacific" },
  ];
  centers.forEach((ct) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: ct.x,
      y: ct.y,
      w: 1.78,
      h: 0.54,
      rectRadius: 0.08,
      fill: { color: C.navy },
      line: { color: C.yellow, width: 1 },
    });
    slide.addText(`${ct.name}\n${ct.reg}`, {
      x: ct.x + 0.05,
      y: ct.y + 0.04,
      w: 1.68,
      h: 0.46,
      fontFace: FONT,
      fontSize: 9,
      bold: true,
      color: C.white,
      align: "center",
      valign: "middle",
    });
  });

  slide.addShape(pptx.ShapeType.rect, { x: 8.15, y: 5.42, w: 4.38, h: 0.015, fill: { color: "4A758E" } });
  slide.addText(s.integrationNote, {
    x: 8.15,
    y: 5.56,
    w: 4.38,
    h: 1.1,
    fontFace: FONT,
    fontSize: 9.8,
    color: "DCE9F0",
    lineSpacingMultiple: 1.2,
    margin: 0,
  });
}

// ---------------- SLIDE 10: PROJECT APPROACH & GOVERNANCE ----------------
{
  const s = SLIDES[9];
  const slide = addContentSlide(s);

  // Left: "3 A's" Triangle Diagram
  slide.addText("THE THREE PILLARS (\"THE 3 A'S\")", {
    x: 0.55,
    y: 1.56,
    w: 5.1,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.gold,
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.triangle, {
    x: 1.15,
    y: 2.02,
    w: 3.9,
    h: 2.35,
    fill: { color: C.white },
    line: { color: C.blue, width: 2.2 },
  });
  slide.addShape(pptx.ShapeType.triangle, {
    x: 1.85,
    y: 2.6,
    w: 2.5,
    h: 1.48,
    fill: { color: C.cream },
    line: { color: C.yellow, width: 1.5 },
  });
  slide.addText("OUM + PMI\nBusiness Flows", {
    x: 2.15,
    y: 3.25,
    w: 1.9,
    h: 0.65,
    fontFace: FONT,
    fontSize: 10.5,
    bold: true,
    color: C.navy,
    align: "center",
    valign: "middle",
  });
  // 3 vertex badges
  slide.addShape(pptx.ShapeType.roundRect, { x: 2.0, y: 1.88, w: 2.2, h: 0.4, rectRadius: 0.2, fill: { color: C.header }, line: { color: C.yellow, width: 1.5 } });
  slide.addText("1. ACCELERATORS", { x: 2.0, y: 1.88, w: 2.2, h: 0.4, fontFace: FONT, fontSize: 9.5, bold: true, color: C.yellow, align: "center", valign: "middle" });
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.62, y: 4.18, w: 2.2, h: 0.4, rectRadius: 0.2, fill: { color: C.header }, line: { color: C.yellow, width: 1.5 } });
  slide.addText("2. ARCHITECTURE", { x: 0.62, y: 4.18, w: 2.2, h: 0.4, fontFace: FONT, fontSize: 9.5, bold: true, color: C.white, align: "center", valign: "middle" });
  slide.addShape(pptx.ShapeType.roundRect, { x: 3.38, y: 4.18, w: 2.2, h: 0.4, rectRadius: 0.2, fill: { color: C.header }, line: { color: C.yellow, width: 1.5 } });
  slide.addText("3. ADOPTION", { x: 3.38, y: 4.18, w: 2.2, h: 0.4, fontFace: FONT, fontSize: 9.5, bold: true, color: C.white, align: "center", valign: "middle" });

  s.threeAs.forEach((a, i) => {
    const y = 4.78 + i * 0.68;
    slide.addText(
      [
        { text: `${a.title}: `, options: { bold: true, color: C.blue } },
        { text: a.desc, options: { color: C.text } },
      ],
      { x: 0.55, y, w: 5.2, h: 0.62, fontFace: FONT, fontSize: 9.5, margin: 0 }
    );
  });

  // Right: Two-Tier Governance Org Matrix + PMI Control Chips
  slide.addText("TWO-TIER JOINT GOVERNANCE & ORGANIZATION STRUCTURE", {
    x: 6.05,
    y: 1.56,
    w: 6.73,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.gold,
    margin: 0,
  });
  // Header strip
  slide.addShape(pptx.ShapeType.rect, { x: 6.05, y: 1.88, w: 6.73, h: 0.42, fill: { color: C.navy } });
  slide.addShape(pptx.ShapeType.rect, { x: 6.05, y: 2.3, w: 6.73, h: 0.04, fill: { color: C.yellow } });
  slide.addText("GOVERNANCE TIER", { x: 6.2, y: 1.92, w: 2.1, h: 0.34, fontFace: FONT, fontSize: 9, bold: true, color: C.white, valign: "middle" });
  slide.addText("BCS SIDE", { x: 8.35, y: 1.92, w: 2.1, h: 0.34, fontFace: FONT, fontSize: 9, bold: true, color: C.yellow, valign: "middle" });
  slide.addText("CLIENT SIDE", { x: 10.55, y: 1.92, w: 2.15, h: 0.34, fontFace: FONT, fontSize: 9, bold: true, color: C.yellow, valign: "middle" });

  s.governance.forEach((g, i) => {
    const y = 2.34 + i * 0.78;
    slide.addShape(pptx.ShapeType.rect, {
      x: 6.05,
      y,
      w: 6.73,
      h: 0.78,
      fill: { color: i % 2 ? "F8FAFC" : C.white },
      line: { color: C.line, width: 0.75 },
    });
    slide.addText(g.level, { x: 6.2, y: y + 0.08, w: 2.05, h: 0.62, fontFace: FONT, fontSize: 9.8, bold: true, color: C.navy, valign: "middle" });
    slide.addText(g.bcs, { x: 8.35, y: y + 0.08, w: 2.1, h: 0.62, fontFace: FONT, fontSize: 9.3, color: C.text, valign: "middle" });
    slide.addText(g.client, { x: 10.55, y: y + 0.08, w: 2.12, h: 0.62, fontFace: FONT, fontSize: 9.3, color: C.text, valign: "middle" });
  });

  // 4 PMI control chips (2x2)
  s.controls.forEach((ctrl, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 6.05 + col * 3.44;
    const y = 5.66 + row * 0.62;
    addCard(slide, { x, y, w: 3.29, h: 0.5, fill: C.cream, border: C.yellow });
    slide.addText(`•  ${ctrl}`, {
      x: x + 0.14,
      y: y + 0.05,
      w: 3.05,
      h: 0.4,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: C.navy,
      valign: "middle",
      margin: 0,
    });
  });
}

// ---------------- SLIDE 11: FIVE-PHASE METHODOLOGY ----------------
{
  const s = SLIDES[10];
  const slide = addContentSlide(s);

  s.phases.forEach((p, i) => {
    const x = 0.55 + i * 2.47;
    // Editable chevron banner
    slide.addShape(pptx.ShapeType.chevron, {
      x,
      y: 1.66,
      w: 2.52,
      h: 0.96,
      fill: { color: i % 2 === 0 ? C.header : C.slate },
      line: { color: C.white, width: 1.5 },
    });
    slide.addShape(pptx.ShapeType.ellipse, { x: x + 0.28, y: 1.94, w: 0.4, h: 0.4, fill: { color: C.yellow } });
    slide.addText(p.num, {
      x: x + 0.28,
      y: 1.94,
      w: 0.4,
      h: 0.4,
      fontFace: FONT,
      fontSize: 11,
      bold: true,
      color: C.navy,
      align: "center",
      valign: "middle",
    });
    slide.addText(p.name, {
      x: x + 0.74,
      y: 1.76,
      w: 1.52,
      h: 0.76,
      fontFace: FONT,
      fontSize: 10.5,
      bold: true,
      color: C.white,
      valign: "middle",
      margin: 0,
    });

    // Gate sign-off pill
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.06,
      y: 2.82,
      w: 2.26,
      h: 0.42,
      rectRadius: 0.08,
      fill: { color: C.yellow },
    });
    slide.addText(p.gate.toUpperCase(), {
      x: x + 0.06,
      y: 2.82,
      w: 2.26,
      h: 0.42,
      fontFace: FONT,
      fontSize: 9,
      bold: true,
      color: C.navy,
      align: "center",
      valign: "middle",
    });

    // Phase detail card
    addCard(slide, { x: x + 0.06, y: 3.38, w: 2.26, h: 3.44, fill: C.white, border: C.line });
    slide.addText("CORE OBJECTIVE", {
      x: x + 0.2,
      y: 3.52,
      w: 2.0,
      h: 0.22,
      fontFace: FONT,
      fontSize: 8,
      bold: true,
      color: C.gold,
      margin: 0,
    });
    slide.addText(p.objective, {
      x: x + 0.2,
      y: 3.76,
      w: 2.0,
      h: 1.35,
      fontFace: FONT,
      fontSize: 9.8,
      color: C.text,
      margin: 0,
    });
    slide.addShape(pptx.ShapeType.rect, { x: x + 0.2, y: 5.22, w: 1.98, h: 0.015, fill: { color: C.line } });
    slide.addText("KEY DELIVERABLES", {
      x: x + 0.2,
      y: 5.34,
      w: 2.0,
      h: 0.22,
      fontFace: FONT,
      fontSize: 8,
      bold: true,
      color: C.gold,
      margin: 0,
    });
    slide.addText(p.deliverables, {
      x: x + 0.2,
      y: 5.6,
      w: 2.0,
      h: 1.1,
      fontFace: FONT,
      fontSize: 9.2,
      bold: true,
      color: C.blue,
      margin: 0,
    });
  });
}

// ---------------- SLIDE 12: BANKING & PAYMENTS ----------------
{
  const s = SLIDES[11];
  const slide = addContentSlide(s);

  s.quadrants.forEach((q, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.55 + col * 6.24;
    const y = 1.66 + row * 2.66;
    addCard(slide, { x, y, w: 5.99, h: 2.46, fill: C.white, border: C.line, topBar: C.blue });
    slide.addShape(pptx.ShapeType.roundRect, { x: x + 0.2, y: y + 0.22, w: 0.44, h: 0.44, rectRadius: 0.08, fill: { color: C.blue } });
    slide.addText(q.num, {
      x: x + 0.2,
      y: y + 0.22,
      w: 0.44,
      h: 0.44,
      fontFace: FONT,
      fontSize: 10,
      bold: true,
      color: C.yellow,
      align: "center",
      valign: "middle",
    });
    slide.addText(q.title, {
      x: x + 0.76,
      y: y + 0.22,
      w: 3.15,
      h: 0.44,
      fontFace: FONT,
      fontSize: 13.5,
      bold: true,
      color: C.navy,
      valign: "middle",
      margin: 0,
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 3.92,
      y: y + 0.28,
      w: 1.9,
      h: 0.32,
      rectRadius: 0.14,
      fill: { color: C.cream },
      line: { color: C.yellow, width: 1 },
    });
    slide.addText(q.badge, {
      x: x + 3.94,
      y: y + 0.28,
      w: 1.86,
      h: 0.32,
      fontFace: FONT,
      fontSize: 8,
      bold: true,
      color: C.navy,
      align: "center",
      valign: "middle",
    });
    const pts = q.points.map((pt) => ({
      text: pt,
      options: { bullet: true, breakLine: true, paraSpaceAfter: 6, color: C.text },
    }));
    slide.addText(pts, {
      x: x + 0.22,
      y: y + 0.82,
      w: 5.55,
      h: 1.5,
      fontFace: FONT,
      fontSize: 10.2,
      margin: 0,
    });
  });
}

// ---------------- SLIDE 13: GLOBAL PARTNERS ----------------
{
  const s = SLIDES[12];
  const slide = addContentSlide(s);

  // Left: 6-Node Partner Constellation (native editable shapes)
  const cx = 2.48, cy = 4.28;
  slide.addShape(pptx.ShapeType.ellipse, {
    x: cx - 1.75,
    y: cy - 1.75,
    w: 3.5,
    h: 3.5,
    fill: { color: C.white },
    line: { color: C.line, width: 1.5, dashType: "dash" },
  });
  const pNodes = [
    { x: cx, y: cy - 1.65, name: "Odoo", hi: true },
    { x: cx + 1.43, y: cy - 0.82, name: "Oracle", hi: false },
    { x: cx + 1.43, y: cy + 0.82, name: "IDEMIA", hi: false },
    { x: cx, y: cy + 1.65, name: "ACI", hi: false },
    { x: cx - 1.43, y: cy + 0.82, name: "Evolis", hi: false },
    { x: cx - 1.43, y: cy - 0.82, name: "Mobility", hi: false },
  ];
  pNodes.forEach((n) => {
    const x1 = Math.min(cx, n.x), y1 = Math.min(cy, n.y);
    const dx = n.x - cx, dy = n.y - cy;
    slide.addShape(pptx.ShapeType.line, {
      x: x1,
      y: y1,
      w: Math.max(0.01, Math.abs(dx)),
      h: Math.max(0.01, Math.abs(dy)),
      flipH: dx < 0,
      flipV: dy < 0,
      line: { color: n.hi ? C.yellow : C.blue, width: n.hi ? 2.5 : 1.5 },
    });
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: cx - 0.65,
    y: cy - 0.65,
    w: 1.3,
    h: 1.3,
    fill: { color: C.header },
    line: { color: C.yellow, width: 3 },
  });
  slide.addText("BCS\n6 Partners", {
    x: cx - 0.6,
    y: cy - 0.4,
    w: 1.2,
    h: 0.8,
    fontFace: FONT,
    fontSize: 10.5,
    bold: true,
    color: C.yellow,
    align: "center",
    valign: "middle",
  });
  pNodes.forEach((n) => {
    slide.addShape(pptx.ShapeType.ellipse, {
      x: n.x - 0.44,
      y: n.y - 0.44,
      w: 0.88,
      h: 0.88,
      fill: { color: n.hi ? C.yellow : C.white },
      line: { color: C.blue, width: 2 },
    });
    slide.addText(n.name, {
      x: n.x - 0.42,
      y: n.y - 0.22,
      w: 0.84,
      h: 0.44,
      fontFace: FONT,
      fontSize: 9,
      bold: true,
      color: C.navy,
      align: "center",
      valign: "middle",
    });
  });

  // Right: 6 Partner Detail Cards (2x3)
  s.partners.forEach((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 4.75 + col * 4.09;
    const y = 1.66 + row * 1.76;
    addCard(slide, {
      x,
      y,
      w: 3.92,
      h: 1.6,
      fill: p.highlight ? C.cream : C.white,
      border: p.highlight ? C.yellow : C.line,
      topBar: p.highlight ? C.yellow : C.blue,
    });
    slide.addText(p.name, {
      x: x + 0.18,
      y: y + 0.18,
      w: 1.7,
      h: 0.34,
      fontFace: FONT,
      fontSize: 13,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 1.92,
      y: y + 0.2,
      w: 1.84,
      h: 0.28,
      rectRadius: 0.14,
      fill: { color: p.highlight ? C.yellow : C.blue },
    });
    slide.addText(p.status, {
      x: x + 1.92,
      y: y + 0.2,
      w: 1.84,
      h: 0.28,
      fontFace: FONT,
      fontSize: 8,
      bold: true,
      color: p.highlight ? C.navy : C.yellow,
      align: "center",
      valign: "middle",
    });
    slide.addText(p.desc, {
      x: x + 0.18,
      y: y + 0.58,
      w: 3.56,
      h: 0.9,
      fontFace: FONT,
      fontSize: 9.5,
      color: "466070",
      margin: 0,
    });
  });
}

// ---------------- SLIDE 14: VERIFIED TRACK RECORD ----------------
{
  const s = SLIDES[13];
  const slide = addContentSlide(s);

  slide.addText("ENTERPRISE ERP IMPLEMENTATIONS & ADVISORY (6 FEATURED CLIENTS)", {
    x: 0.55,
    y: 1.56,
    w: 7.2,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.2,
    bold: true,
    color: C.gold,
    margin: 0,
  });
  s.erpClients.forEach((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.55 + col * 3.64;
    const y = 1.88 + row * 1.66;
    addCard(slide, { x, y, w: 3.48, h: 1.52, fill: C.white, border: C.line, topBar: C.blue });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.16,
      y: y + 0.18,
      w: 1.95,
      h: 0.26,
      rectRadius: 0.12,
      fill: { color: "E6EFF4" },
    });
    slide.addText(c.sector, {
      x: x + 0.16,
      y: y + 0.18,
      w: 1.95,
      h: 0.26,
      fontFace: FONT,
      fontSize: 8,
      bold: true,
      color: C.blue,
      align: "center",
      valign: "middle",
    });
    slide.addText(c.name, {
      x: x + 0.16,
      y: y + 0.5,
      w: 3.16,
      h: 0.3,
      fontFace: FONT,
      fontSize: 11.5,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(c.scope, {
      x: x + 0.16,
      y: y + 0.84,
      w: 3.16,
      h: 0.58,
      fontFace: FONT,
      fontSize: 9.2,
      color: "466070",
      margin: 0,
    });
  });

  // Right Top: Public Sector IFMIS
  slide.addText("PUBLIC SECTOR IFMIS & INSTITUTIONS", {
    x: 8.0,
    y: 1.56,
    w: 4.78,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.2,
    bold: true,
    color: C.gold,
    margin: 0,
  });
  s.publicSector.forEach((ps, i) => {
    const y = 1.88 + i * 0.98;
    addCard(slide, { x: 8.0, y, w: 4.78, h: 0.86, fill: C.cream, border: C.yellow });
    slide.addText(ps.title, {
      x: 8.18,
      y: y + 0.1,
      w: 4.42,
      h: 0.26,
      fontFace: FONT,
      fontSize: 10.5,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(ps.desc, {
      x: 8.18,
      y: y + 0.38,
      w: 4.42,
      h: 0.4,
      fontFace: FONT,
      fontSize: 9.2,
      color: C.text,
      margin: 0,
    });
  });

  // Right Bottom: Banking Milestones dark panel
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.0,
    y: 3.92,
    w: 4.78,
    h: 2.92,
    rectRadius: 0.08,
    fill: { color: C.header },
  });
  slide.addShape(pptx.ShapeType.rect, { x: 8.0, y: 3.92, w: 0.08, h: 2.92, fill: { color: C.yellow } });
  slide.addText("BANKING & DIGITAL PAYMENT MILESTONES", {
    x: 8.24,
    y: 4.08,
    w: 4.35,
    h: 0.26,
    fontFace: FONT,
    fontSize: 9,
    bold: true,
    color: C.yellow,
    margin: 0,
  });
  const mBullets = s.bankingMilestones.map((m) => ({
    text: m,
    options: { bullet: true, breakLine: true, paraSpaceAfter: 6, color: C.white },
  }));
  slide.addText(mBullets, {
    x: 8.24,
    y: 4.42,
    w: 4.38,
    h: 2.3,
    fontFace: FONT,
    fontSize: 9.6,
    margin: 0,
  });
}

// ---------------- SLIDE 15: CONTACT CLOSING SLIDE ----------------
{
  const s = SLIDES[14];
  const slide = pptx.addSlide();
  slide.background = { color: C.navy };
  slide.addNotes(s.notes);

  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.92, fill: { color: C.header } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0.92, w: 13.333, h: 0.04, fill: { color: C.yellow } });
  slide.addImage({ path: logoPath, x: 0.65, y: 0.16, w: 2.1, h: 0.6, sizing: { type: "contain", w: 2.1, h: 0.6 } });
  slide.addText("15 / 15 · CONTACT BCS", {
    x: 9.6,
    y: 0.3,
    w: 3.1,
    h: 0.34,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.yellow,
    align: "right",
  });

  slide.addText(s.kicker.toUpperCase(), {
    x: 0.65,
    y: 1.32,
    w: 10,
    h: 0.25,
    fontFace: FONT,
    fontSize: 10,
    bold: true,
    color: C.yellow,
    charSpacing: 1.4,
    margin: 0,
  });
  slide.addText(s.title, {
    x: 0.65,
    y: 1.64,
    w: 11.8,
    h: 0.62,
    fontFace: FONT,
    fontSize: 28,
    bold: true,
    color: C.white,
    margin: 0,
  });
  slide.addText(s.lead, {
    x: 0.65,
    y: 2.3,
    w: 9.6,
    h: 0.42,
    fontFace: FONT,
    fontSize: 13,
    color: "D5E3EC",
    margin: 0,
  });

  // Card 1: Contact Person
  addCard(slide, { x: 0.65, y: 2.98, w: 5.85, h: 3.45, fill: C.white, border: C.line, topBar: C.yellow });
  slide.addText(s.contactPerson.heading, { x: 0.95, y: 3.22, w: 5.2, h: 0.38, fontFace: FONT, fontSize: 16, bold: true, color: C.navy, margin: 0 });
  slide.addText(s.contactPerson.sub.toUpperCase(), { x: 0.95, y: 3.6, w: 5.2, h: 0.24, fontFace: FONT, fontSize: 9, bold: true, color: C.gold, margin: 0 });
  slide.addText(
    [
      { text: s.contactPerson.name, options: { bold: true, color: C.navy } },
      { text: `, ${s.contactPerson.role}`, options: { color: "466070" } },
    ],
    { x: 0.95, y: 4.02, w: 5.2, h: 0.38, fontFace: FONT, fontSize: 14.5, margin: 0 }
  );
  slide.addText("PHONE", { x: 0.95, y: 4.62, w: 5.2, h: 0.2, fontFace: FONT, fontSize: 8.5, bold: true, color: C.gold, margin: 0 });
  slide.addText(s.contactPerson.phone, { x: 0.95, y: 4.84, w: 5.2, h: 0.32, fontFace: FONT, fontSize: 13, bold: true, color: C.blue, margin: 0 });
  slide.addText("EMAIL", { x: 0.95, y: 5.36, w: 5.2, h: 0.2, fontFace: FONT, fontSize: 8.5, bold: true, color: C.gold, margin: 0 });
  slide.addText(s.contactPerson.email, { x: 0.95, y: 5.58, w: 5.2, h: 0.32, fontFace: FONT, fontSize: 13, bold: true, color: C.blue, margin: 0 });

  // Card 2: Company Contact
  addCard(slide, { x: 6.83, y: 2.98, w: 5.85, h: 3.45, fill: C.white, border: C.line, topBar: C.blue });
  slide.addText(s.companyContact.heading, { x: 7.13, y: 3.22, w: 5.2, h: 0.38, fontFace: FONT, fontSize: 16, bold: true, color: C.navy, margin: 0 });
  const cFields = [
    ["EMAIL", s.companyContact.email, 7.13, 3.84],
    ["WEBSITE", s.companyContact.website, 9.85, 3.84],
    ["ETHIOPIA", s.companyContact.ethiopia, 7.13, 4.72],
    ["DUBAI", s.companyContact.dubai, 9.85, 4.72],
  ];
  cFields.forEach(([lbl, val, fx, fy]) => {
    slide.addText(lbl, { x: fx, y: fy, w: 2.6, h: 0.2, fontFace: FONT, fontSize: 8.5, bold: true, color: C.gold, margin: 0 });
    slide.addText(val, { x: fx, y: fy + 0.24, w: 2.6, h: 0.32, fontFace: FONT, fontSize: 12, bold: true, color: C.blue, margin: 0 });
  });
  slide.addShape(pptx.ShapeType.rect, { x: 7.13, y: 5.54, w: 5.25, h: 0.015, fill: { color: C.line } });
  slide.addText(s.websiteBanner, {
    x: 7.13,
    y: 5.7,
    w: 5.25,
    h: 0.52,
    fontFace: FONT,
    fontSize: 10.5,
    bold: true,
    color: C.navy,
    margin: 0,
  });

  // Closing Footer
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 6.92, w: 13.333, h: 0.04, fill: { color: C.yellow } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 6.96, w: 13.333, h: 0.54, fill: { color: C.header } });
  slide.addText(s.copyright, { x: 0.65, y: 7.06, w: 8, h: 0.32, fontFace: FONT, fontSize: 10, color: "D5E3EC", margin: 0 });
  slide.addText(BRAND.website, { x: 9.5, y: 7.06, w: 3.18, h: 0.32, fontFace: FONT, fontSize: 10, bold: true, color: C.yellow, align: "right", margin: 0 });
}

const outPath = path.join(root, "BCS-Company-Profile-Deck.pptx");
await pptx.writeFile({ fileName: outPath });
console.log("ok pptx:", outPath);
