import path from "node:path";
import PptxGenJS from "pptxgenjs";
import { BRAND, SLIDES } from "./content.mjs";
import { iconPng, worldMapPng, africaHubPng } from "./assets_kit.mjs";

const root = path.resolve(import.meta.dirname, "..", "..");
const logoPath = path.join(root, BRAND.logoRel);
const FONT = "Segoe UI";

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pptx.author = BRAND.brandName;
pptx.company = BRAND.legalName;
pptx.title = "BCS Company Profile — Enterprise ERP Solutions (2026)";
pptx.subject = "Enterprise ERP (Odoo & Oracle), Implementation Methodology, Banking & Payments";

const C = {
  header: BRAND.headerHex,
  blue: BRAND.blueHex,
  navy: BRAND.navyHex,
  deep: BRAND.deepHex,
  slate: BRAND.slateHex,
  yellow: BRAND.yellowHex,
  gold: BRAND.goldHex,
  cream: BRAND.creamHex,
  bg: BRAND.bgHex,
  text: "1E3645",
  onDark: "EDF4F8",
  muted: "355061",
  line: BRAND.lineHex,
  white: BRAND.whiteHex,
};

const defineMaster = (name, isDark) => {
  pptx.defineSlideMaster({
    title: name,
    background: { color: isDark ? C.navy : C.bg },
    objects: [
      { rect: { x: 0, y: 0, w: 13.333, h: 0.94, fill: { color: isDark ? C.header : C.white } } },
      { rect: { x: 0, y: 0.94, w: 13.333, h: 0.025, fill: { color: isDark ? "35647E" : C.line } } },
      {
        roundRect: {
          x: 11.05,
          y: 0.16,
          w: 1.78,
          h: 0.62,
          rectRadius: 0.08,
          fill: { color: C.header },
          line: { color: C.yellow, width: 1.2 },
        },
      },
      { image: { path: logoPath, x: 11.17, y: 0.23, w: 1.54, h: 0.48, sizing: { type: "contain", w: 1.54, h: 0.48 } } },
      { rect: { x: 0, y: 7.06, w: 13.333, h: 0.03, fill: { color: C.yellow } } },
      { rect: { x: 0, y: 7.09, w: 13.333, h: 0.41, fill: { color: C.header } } },
      {
        text: {
          text: `${BRAND.legalName} · ${BRAND.brandName}`,
          options: { x: 0.5, y: 7.14, w: 5.5, h: 0.3, fontFace: FONT, fontSize: 9.8, color: "E4EFF5" },
        },
      },
      {
        text: {
          text: BRAND.website,
          options: { x: 5.4, y: 7.14, w: 2.53, h: 0.3, fontFace: FONT, fontSize: 9.8, color: "D5E4ED", align: "center" },
        },
      },
    ],
  });
};

defineMaster("BCS_LIGHT", false);
defineMaster("BCS_DARK", true);

const addSlideBase = (s) => {
  const isDark = s.theme === "dark";
  const slide = pptx.addSlide({ masterName: isDark ? "BCS_DARK" : "BCS_LIGHT" });
  slide.addNotes(s.notes);
  slide.addText(s.kicker.toUpperCase(), {
    x: 0.5,
    y: 0.11,
    w: 10.35,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.8,
    bold: true,
    color: isDark ? C.yellow : C.gold,
    charSpacing: 1.1,
    margin: 0,
  });
  slide.addText(s.title, {
    x: 0.5,
    y: 0.35,
    w: 10.4,
    h: 0.5,
    fontFace: FONT,
    fontSize: 22,
    bold: true,
    color: isDark ? C.white : C.navy,
    margin: 0,
  });
  slide.addText(`${String(s.id).padStart(2, "0")} / ${String(SLIDES.length).padStart(2, "0")}`, {
    x: 11.4,
    y: 7.14,
    w: 1.43,
    h: 0.3,
    fontFace: FONT,
    fontSize: 10.2,
    bold: true,
    color: C.yellow,
    align: "right",
    margin: 0,
  });
  if (s.lead) {
    slide.addText(s.lead, {
      x: 0.5,
      y: 1.03,
      w: 12.33,
      h: 0.44,
      fontFace: FONT,
      fontSize: 12.2,
      color: isDark ? C.onDark : C.text,
      margin: 0,
    });
  }
  return slide;
};

const addCard = (slide, { x, y, w, h, fill = C.white, border = C.line, topBar = null, leftBar = null, borderW = 1 }) => {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.06,
    fill: { color: fill },
    line: { color: border, width: borderW },
  });
  if (topBar) {
    slide.addShape(pptx.ShapeType.rect, { x: x + 0.04, y, w: w - 0.08, h: 0.06, fill: { color: topBar } });
  }
  if (leftBar) {
    slide.addShape(pptx.ShapeType.rect, { x, y: y + 0.05, w: 0.06, h: h - 0.1, fill: { color: leftBar } });
  }
};

const addIconBadge = (slide, { icon, x, y, size = 0.44, bg = C.deep, fg = C.yellow, border = null }) => {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w: size,
    h: size,
    rectRadius: 0.08,
    fill: { color: bg },
    line: border ? { color: border, width: 1 } : { type: "none" },
  });
  const pad = size * 0.22;
  slide.addImage({
    path: iconPng(icon, fg, 96, 2.2),
    x: x + pad,
    y: y + pad,
    w: size - pad * 2,
    h: size - pad * 2,
  });
};

// ---------------- SLIDE 01: COVER ----------------
{
  const s = SLIDES[0];
  const slide = pptx.addSlide();
  slide.background = { color: C.navy };
  slide.addNotes(s.notes);

  // Top Header Band
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.92, fill: { color: C.header } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0.92, w: 13.333, h: 0.04, fill: { color: C.yellow } });
  slide.addImage({ path: logoPath, x: 0.5, y: 0.16, w: 2.1, h: 0.6, sizing: { type: "contain", w: 2.1, h: 0.6 } });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 9.78,
    y: 0.26,
    w: 3.05,
    h: 0.4,
    rectRadius: 0.2,
    fill: { color: C.deep },
    line: { color: C.yellow, width: 1.2 },
  });
  slide.addText(`EXECUTIVE DECK · ${s.year}`, {
    x: 9.78,
    y: 0.26,
    w: 3.05,
    h: 0.4,
    fontFace: FONT,
    fontSize: 10.2,
    bold: true,
    color: C.yellow,
    align: "center",
    valign: "middle",
  });

  // Left Copy Block
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.5,
    y: 1.36,
    w: 7.0,
    h: 0.4,
    rectRadius: 0.2,
    fill: { color: C.deep },
    line: { color: "4A758E", width: 1 },
  });
  slide.addText(s.kicker.toUpperCase(), {
    x: 0.5,
    y: 1.36,
    w: 7.0,
    h: 0.4,
    fontFace: FONT,
    fontSize: 10,
    bold: true,
    color: C.yellow,
    align: "center",
    valign: "middle",
  });

  slide.addText(s.title, {
    x: 0.5,
    y: 1.94,
    w: 7.5,
    h: 1.2,
    fontFace: FONT,
    fontSize: 36,
    bold: true,
    color: C.white,
    lineSpacingMultiple: 1.06,
    margin: 0,
  });
  slide.addText(s.subtitle, {
    x: 0.5,
    y: 3.2,
    w: 7.5,
    h: 0.52,
    fontFace: FONT,
    fontSize: 22,
    bold: true,
    color: C.yellow,
    margin: 0,
  });
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.5, y: 3.84, w: 1.35, h: 0.08, rectRadius: 0.04, fill: { color: C.yellow } });
  slide.addText(s.tagline, {
    x: 0.5,
    y: 4.1,
    w: 7.4,
    h: 1.4,
    fontFace: FONT,
    fontSize: 14.5,
    color: C.onDark,
    lineSpacingMultiple: 1.26,
    margin: 0,
  });

  // Right: Africa Hub Panel
  addCard(slide, { x: 8.23, y: 1.34, w: 4.6, h: 4.08, fill: C.deep, border: "37647E" });
  slide.addText("REGIONAL FOOTPRINT", {
    x: 8.46,
    y: 1.5,
    w: 2.3,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.yellow,
    margin: 0,
  });
  slide.addText("Addis Ababa · Dubai Hub", {
    x: 10.65,
    y: 1.5,
    w: 1.98,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    color: C.onDark,
    align: "right",
    margin: 0,
  });
  slide.addImage({ path: africaHubPng(), x: 8.48, y: 1.84, w: 4.1, h: 3.3, sizing: { type: "contain", w: 4.1, h: 3.3 } });

  // Bottom KPI Strip
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 5.7, w: 13.333, h: 0.04, fill: { color: C.yellow } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 5.74, w: 13.333, h: 1.76, fill: { color: "0D2433" } });
  s.kpis.forEach((k, i) => {
    const x = 0.5 + i * 4.19;
    addCard(slide, { x, y: 6.0, w: 3.95, h: 1.18, fill: C.deep, border: "35647E", leftBar: C.yellow });
    addIconBadge(slide, { icon: k.icon, x: x + 0.22, y: 6.31, size: 0.56, bg: C.header, fg: C.yellow, border: C.yellow });
    slide.addText(k.value, {
      x: x + 0.94,
      y: 6.08,
      w: 2.84,
      h: 0.52,
      fontFace: FONT,
      fontSize: 27,
      bold: true,
      color: C.white,
      margin: 0,
    });
    slide.addText(k.label, {
      x: x + 0.94,
      y: 6.62,
      w: 2.86,
      h: 0.44,
      fontFace: FONT,
      fontSize: 11.2,
      color: C.onDark,
      margin: 0,
    });
  });
}

// ---------------- SLIDE 02: OVERVIEW (SPLIT NAVY PANEL + 5 ICON ROWS) ----------------
{
  const s = SLIDES[1];
  const slide = addSlideBase(s);

  // Left Dark Navy Anchor Panel
  addCard(slide, { x: 0.5, y: 1.56, w: 4.95, h: 5.3, fill: C.deep, border: C.header, topBar: C.yellow });
  slide.addText("BCS EXECUTIVE FOOTPRINT", {
    x: 0.72,
    y: 1.74,
    w: 2.6,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.8,
    bold: true,
    color: C.yellow,
    margin: 0,
  });
  slide.addText("Ethiopia & East Africa", {
    x: 3.3,
    y: 1.74,
    w: 1.95,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.8,
    color: C.white,
    align: "right",
    margin: 0,
  });
  slide.addImage({ path: africaHubPng(), x: 0.85, y: 2.08, w: 4.25, h: 3.05, sizing: { type: "contain", w: 4.25, h: 3.05 } });

  s.anchorStats.forEach((st, i) => {
    const sx = 0.7 + i * 1.56;
    addCard(slide, { x: sx, y: 5.38, w: 1.44, h: 1.24, fill: C.header, border: "3B6B87" });
    slide.addText(st.value, {
      x: sx + 0.06,
      y: 5.48,
      w: 1.32,
      h: 0.42,
      fontFace: FONT,
      fontSize: 16,
      bold: true,
      color: C.yellow,
      align: "center",
      margin: 0,
    });
    slide.addText(st.label, {
      x: sx + 0.06,
      y: 5.92,
      w: 1.32,
      h: 0.62,
      fontFace: FONT,
      fontSize: 9.5,
      color: C.white,
      align: "center",
      margin: 0,
    });
  });

  // Right 5 Icon-Led Capability Rows
  s.spokes.forEach((sp, i) => {
    const y = 1.56 + i * 1.08;
    addCard(slide, { x: 5.7, y, w: 7.13, h: 0.96, fill: C.white, border: C.line, leftBar: C.yellow });
    addIconBadge(slide, { icon: sp.icon, x: 5.92, y: y + 0.22, size: 0.52, bg: C.deep, fg: C.yellow });
    slide.addText(`0${i + 1}  ${sp.title}`, {
      x: 6.58,
      y: y + 0.08,
      w: 6.1,
      h: 0.3,
      fontFace: FONT,
      fontSize: 13.5,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(sp.desc, {
      x: 6.58,
      y: y + 0.4,
      w: 6.1,
      h: 0.5,
      fontFace: FONT,
      fontSize: 11.2,
      color: C.text,
      margin: 0,
    });
  });
}

// ---------------- SLIDE 03: MISSION, VISION, CORE VALUES ----------------
{
  const s = SLIDES[2];
  const slide = addSlideBase(s);

  // Left Dark Manifesto Column
  addCard(slide, { x: 0.5, y: 1.56, w: 4.1, h: 5.3, fill: C.deep, border: C.header, topBar: C.yellow });
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.74, y: 1.82, w: 1.78, h: 0.34, rectRadius: 0.17, fill: { color: C.yellow } });
  slide.addText("GUIDING COMPASS", { x: 0.74, y: 1.82, w: 1.78, h: 0.34, fontFace: FONT, fontSize: 9.2, bold: true, color: C.navy, align: "center", valign: "middle" });
  slide.addText("Built on Excellence, Integrity & Accountability", {
    x: 0.74,
    y: 2.26,
    w: 3.62,
    h: 0.92,
    fontFace: FONT,
    fontSize: 18.5,
    bold: true,
    color: C.white,
    margin: 0,
  });
  slide.addText("Triangulating People, Process, and Technology so every engagement delivers lasting value.", {
    x: 0.74,
    y: 3.22,
    w: 3.62,
    h: 0.68,
    fontFace: FONT,
    fontSize: 11.4,
    color: C.onDark,
    margin: 0,
  });

  // Native Triangle Diagram inside Dark Panel
  slide.addShape(pptx.ShapeType.triangle, { x: 1.15, y: 4.18, w: 2.8, h: 1.7, fill: { color: C.header }, line: { color: C.yellow, width: 2.2 } });
  slide.addText("BCS\nVALUE", { x: 1.85, y: 5.05, w: 1.4, h: 0.6, fontFace: FONT, fontSize: 11, bold: true, color: C.yellow, align: "center", valign: "middle" });
  slide.addShape(pptx.ShapeType.roundRect, { x: 1.82, y: 3.98, w: 1.46, h: 0.36, rectRadius: 0.18, fill: { color: C.yellow } });
  slide.addText("PEOPLE", { x: 1.82, y: 3.98, w: 1.46, h: 0.36, fontFace: FONT, fontSize: 10.2, bold: true, color: C.navy, align: "center", valign: "middle" });
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.7, y: 5.7, w: 1.44, h: 0.36, rectRadius: 0.18, fill: { color: C.white } });
  slide.addText("PROCESS", { x: 0.7, y: 5.7, w: 1.44, h: 0.36, fontFace: FONT, fontSize: 10.2, bold: true, color: C.navy, align: "center", valign: "middle" });
  slide.addShape(pptx.ShapeType.roundRect, { x: 2.96, y: 5.7, w: 1.44, h: 0.36, rectRadius: 0.18, fill: { color: C.white } });
  slide.addText("TECHNOLOGY", { x: 2.96, y: 5.7, w: 1.44, h: 0.36, fontFace: FONT, fontSize: 10, bold: true, color: C.navy, align: "center", valign: "middle" });

  slide.addShape(pptx.ShapeType.roundRect, { x: 0.74, y: 6.26, w: 3.62, h: 0.42, rectRadius: 0.08, fill: { color: C.header }, line: { color: "4A758E", width: 1 } });
  slide.addText(s.valuesStrip.toUpperCase(), { x: 0.74, y: 6.26, w: 3.62, h: 0.42, fontFace: FONT, fontSize: 9.8, bold: true, color: C.yellow, align: "center", valign: "middle" });

  // Right 3 Wide Executive Statement Rows
  s.pillars.forEach((p, i) => {
    const y = 1.56 + i * 1.82;
    addCard(slide, { x: 4.85, y, w: 7.98, h: 1.66, fill: C.white, border: C.line, leftBar: C.yellow });
    addIconBadge(slide, { icon: p.icon, x: 5.14, y: y + 0.45, size: 0.76, bg: C.header, fg: C.yellow });
    slide.addShape(pptx.ShapeType.roundRect, { x: 6.12, y: y + 0.18, w: 1.38, h: 0.3, rectRadius: 0.08, fill: { color: C.cream }, line: { color: C.yellow, width: 1 } });
    slide.addText(p.tag, { x: 6.12, y: y + 0.18, w: 1.38, h: 0.3, fontFace: FONT, fontSize: 9.2, bold: true, color: C.navy, align: "center", valign: "middle" });
    slide.addText(p.title, { x: 7.62, y: y + 0.15, w: 5.0, h: 0.36, fontFace: FONT, fontSize: 15, bold: true, color: C.navy, margin: 0 });
    slide.addText(p.text, {
      x: 6.12,
      y: y + 0.56,
      w: 6.48,
      h: 1.0,
      fontFace: FONT,
      fontSize: 12.5,
      color: C.text,
      lineSpacingMultiple: 1.2,
      margin: 0,
    });
  });
}

// ---------------- SLIDE 04: CORE VALUE PROPOSITION ----------------
{
  const s = SLIDES[3];
  const slide = addSlideBase(s);

  // Left 7 cols: 6 Icon-Led Business Experience Tiles
  slide.addText(s.leftTitle.toUpperCase(), { x: 0.5, y: 1.54, w: 4.6, h: 0.26, fontFace: FONT, fontSize: 11, bold: true, color: C.blue, margin: 0 });
  slide.addText("Full Commercial Business Cycle", { x: 5.0, y: 1.54, w: 2.45, h: 0.26, fontFace: FONT, fontSize: 10.2, bold: true, color: C.muted, align: "right", margin: 0 });
  s.leftItems.forEach((it, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.5 + col * 3.56;
    const y = 1.88 + row * 1.68;
    addCard(slide, { x, y, w: 3.4, h: 1.54, fill: C.white, border: C.line, topBar: C.blue });
    addIconBadge(slide, { icon: it.icon, x: x + 0.16, y: y + 0.18, size: 0.44, bg: "E8F0F5", fg: C.blue });
    slide.addText(`0${idx + 1}. ${it.title}`, {
      x: x + 0.7,
      y: y + 0.16,
      w: 2.58,
      h: 0.48,
      fontFace: FONT,
      fontSize: 12,
      bold: true,
      color: C.navy,
      margin: 0,
    });
    slide.addText(it.desc, {
      x: x + 0.16,
      y: y + 0.74,
      w: 3.08,
      h: 0.7,
      fontFace: FONT,
      fontSize: 11,
      color: C.text,
      margin: 0,
    });
  });

  // Right 5 cols: Full-Height Dark Navy Banking-Grade Shield Column
  addCard(slide, { x: 7.72, y: 1.56, w: 5.11, h: 5.3, fill: C.deep, border: C.header, topBar: C.yellow });
  slide.addText(s.rightTitle.toUpperCase(), { x: 7.96, y: 1.76, w: 4.2, h: 0.28, fontFace: FONT, fontSize: 11, bold: true, color: C.yellow, margin: 0 });
  slide.addImage({ path: iconPng("shield-check", C.yellow, 72, 2.2), x: 12.24, y: 1.74, w: 0.34, h: 0.34 });

  s.rightItems.forEach((it, idx) => {
    const y = 2.16 + idx * 1.02;
    addCard(slide, { x: 7.94, y, w: 4.67, h: 0.94, fill: C.header, border: "3B6B87" });
    addIconBadge(slide, { icon: it.icon, x: 8.1, y: y + 0.24, size: 0.46, bg: C.yellow, fg: C.navy });
    slide.addText(it.title, { x: 8.68, y: y + 0.08, w: 3.82, h: 0.28, fontFace: FONT, fontSize: 12, bold: true, color: C.white, margin: 0 });
    slide.addText(it.desc, { x: 8.68, y: y + 0.38, w: 3.82, h: 0.5, fontFace: FONT, fontSize: 10.6, color: C.onDark, margin: 0 });
  });

  // Bottom Tech Heritage Badges
  slide.addShape(pptx.ShapeType.rect, { x: 7.96, y: 6.3, w: 4.65, h: 0.015, fill: { color: "416E88" } });
  const badgeWidths = [0.76, 0.84, 0.82, 1.15, 0.88];
  let bx = 7.96;
  s.techStrip.forEach((t, i) => {
    const bw = badgeWidths[i] || 0.88;
    slide.addShape(pptx.ShapeType.roundRect, { x: bx, y: 6.42, w: bw, h: 0.3, rectRadius: 0.08, fill: { color: C.navy }, line: { color: C.yellow, width: 1 } });
    slide.addText(t, { x: bx, y: 6.42, w: bw, h: 0.3, fontFace: FONT, fontSize: 8.6, bold: true, color: C.yellow, align: "center", valign: "middle" });
    bx += bw + 0.05;
  });
}

// ---------------- SLIDE 05: WHY CHOOSE BCS ----------------
{
  const s = SLIDES[4];
  const slide = addSlideBase(s);

  slide.addText("FIVE MEASURABLE CLIENT OUTCOMES", { x: 0.5, y: 1.54, w: 7.0, h: 0.26, fontFace: FONT, fontSize: 10.8, bold: true, color: C.gold, margin: 0 });
  s.outcomes.forEach((o, i) => {
    const y = 1.88 + i * 1.0;
    addCard(slide, { x: 0.5, y, w: 7.05, h: 0.88, fill: C.white, border: C.line });
    addIconBadge(slide, { icon: o.icon, x: 0.68, y: y + 0.19, size: 0.5, bg: C.yellow, fg: C.navy });
    slide.addText(`0${i + 1}. ${o.title}`, { x: 1.32, y: y + 0.1, w: 6.08, h: 0.28, fontFace: FONT, fontSize: 12.8, bold: true, color: C.navy, margin: 0 });
    slide.addText(o.desc, { x: 1.32, y: y + 0.4, w: 6.08, h: 0.42, fontFace: FONT, fontSize: 11.2, color: C.text, margin: 0 });
  });

  // Right Dark Navy Engagement Track + Commitment Callout
  addCard(slide, { x: 7.82, y: 1.56, w: 5.01, h: 4.35, fill: C.deep, border: C.header, topBar: C.yellow });
  slide.addText("HOW BCS ENGAGES EVERY CLIENT", { x: 8.05, y: 1.76, w: 4.55, h: 0.26, fontFace: FONT, fontSize: 10.8, bold: true, color: C.yellow, margin: 0 });
  s.lenses.forEach((l, i) => {
    const y = 2.12 + i * 1.08;
    addCard(slide, { x: 8.04, y, w: 4.57, h: 0.98, fill: C.header, border: "3B6B87" });
    addIconBadge(slide, { icon: l.icon, x: 8.2, y: y + 0.25, size: 0.46, bg: C.deep, fg: C.yellow, border: C.yellow });
    slide.addText(`${i + 1}. ${l.title}`, { x: 8.78, y: y + 0.08, w: 3.72, h: 0.28, fontFace: FONT, fontSize: 12.2, bold: true, color: C.white, margin: 0 });
    slide.addText(l.desc, { x: 8.78, y: y + 0.38, w: 3.72, h: 0.52, fontFace: FONT, fontSize: 10.8, color: C.onDark, margin: 0 });
  });
  slide.addText("Alliances: Odoo · Oracle · IDEMIA · Ethio telecom", {
    x: 8.05,
    y: 5.44,
    w: 4.55,
    h: 0.34,
    fontFace: FONT,
    fontSize: 10.4,
    bold: true,
    color: C.yellow,
    margin: 0,
  });

  // Yellow Quote Banner
  addCard(slide, { x: 7.82, y: 6.06, w: 5.01, h: 0.8, fill: C.yellow, border: C.yellow });
  slide.addText(`"${s.valueBanner}"`, {
    x: 7.98,
    y: 6.1,
    w: 4.7,
    h: 0.72,
    fontFace: FONT,
    fontSize: 11.2,
    bold: true,
    color: C.navy,
    valign: "middle",
    margin: 0,
  });
}

// ---------------- SLIDE 06: DUAL ERP ECOSYSTEM (DARK EXECUTIVE SHOWCASE) ----------------
{
  const s = SLIDES[5];
  const slide = addSlideBase(s);

  // Discovery Gateway
  addCard(slide, { x: 2.75, y: 1.54, w: 7.83, h: 0.84, fill: C.header, border: C.yellow, borderW: 1.8 });
  addIconBadge(slide, { icon: s.gateway.icon, x: 2.96, y: 1.73, size: 0.46, bg: C.yellow, fg: C.navy });
  slide.addText(s.gateway.title.toUpperCase(), { x: 3.56, y: 1.62, w: 6.85, h: 0.3, fontFace: FONT, fontSize: 12.2, bold: true, color: C.yellow, margin: 0 });
  slide.addText(s.gateway.sub, { x: 3.56, y: 1.94, w: 6.85, h: 0.32, fontFace: FONT, fontSize: 11, color: C.white, margin: 0 });

  // Branch Arrows (razor-straight rect stems)
  slide.addShape(pptx.ShapeType.rect, { x: 6.65, y: 2.38, w: 0.03, h: 0.17, fill: { color: C.yellow } });
  slide.addShape(pptx.ShapeType.rect, { x: 3.54, y: 2.52, w: 6.24, h: 0.03, fill: { color: C.yellow } });
  slide.addShape(pptx.ShapeType.downArrow, { x: 3.43, y: 2.54, w: 0.24, h: 0.28, fill: { color: C.yellow } });
  slide.addShape(pptx.ShapeType.downArrow, { x: 9.65, y: 2.54, w: 0.24, h: 0.28, fill: { color: "7BAAC4" } });

  // Platform Cards
  s.platforms.forEach((p, idx) => {
    const x = 0.5 + idx * 6.32;
    addCard(slide, {
      x,
      y: 2.9,
      w: 6.01,
      h: 3.96,
      fill: p.highlight ? C.white : C.deep,
      border: p.highlight ? C.yellow : "3C6B86",
      borderW: p.highlight ? 2 : 1,
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.26,
      y: 3.1,
      w: 2.65,
      h: 0.34,
      rectRadius: 0.17,
      fill: { color: p.highlight ? C.yellow : C.header },
      line: p.highlight ? { type: "none" } : { color: C.yellow, width: 1 },
    });
    slide.addText(p.badge, {
      x: x + 0.26,
      y: 3.1,
      w: 2.65,
      h: 0.34,
      fontFace: FONT,
      fontSize: 9.5,
      bold: true,
      color: p.highlight ? C.navy : C.yellow,
      align: "center",
      valign: "middle",
    });
    addIconBadge(slide, { icon: p.icon, x: x + 5.18, y: 3.06, size: 0.52, bg: C.header, fg: C.yellow, border: C.yellow });

    slide.addText(p.name, {
      x: x + 0.26,
      y: 3.54,
      w: 4.8,
      h: 0.44,
      fontFace: FONT,
      fontSize: 21,
      bold: true,
      color: p.highlight ? C.navy : C.white,
      margin: 0,
    });
    slide.addText(p.audience, {
      x: x + 0.26,
      y: 4.02,
      w: 5.45,
      h: 0.44,
      fontFace: FONT,
      fontSize: 12,
      bold: true,
      color: p.highlight ? C.blue : C.yellow,
      margin: 0,
    });
    slide.addShape(pptx.ShapeType.rect, { x: x + 0.26, y: 4.52, w: 5.48, h: 0.015, fill: { color: p.highlight ? C.line : "3B6B87" } });

    p.points.forEach((pt, pi) => {
      const py = 4.66 + pi * 0.53;
      addIconBadge(slide, {
        icon: pt.icon,
        x: x + 0.26,
        y: py,
        size: 0.38,
        bg: p.highlight ? C.cream : C.header,
        fg: p.highlight ? C.blue : C.yellow,
        border: p.highlight ? C.yellow : "3B6B87",
      });
      slide.addText(pt.text, {
        x: x + 0.76,
        y: py,
        w: 4.98,
        h: 0.42,
        fontFace: FONT,
        fontSize: 11.8,
        color: p.highlight ? C.text : C.white,
        valign: "middle",
        margin: 0,
      });
    });
  });
}

// ---------------- SLIDE 07: ODOO FOR ETHIOPIAN ENTERPRISES ----------------
{
  const s = SLIDES[6];
  const slide = addSlideBase(s);

  // Left 4 Cols: Dark Navy Stat Tower
  addCard(slide, { x: 0.5, y: 1.54, w: 3.95, h: 5.32, fill: C.deep, border: C.header, topBar: C.yellow });
  slide.addShape(pptx.ShapeType.roundRect, { x: 0.72, y: 1.76, w: 2.0, h: 0.32, rectRadius: 0.16, fill: { color: C.yellow } });
  slide.addText("OFFICIAL ODOO PARTNER", { x: 0.72, y: 1.76, w: 2.0, h: 0.32, fontFace: FONT, fontSize: 9, bold: true, color: C.navy, align: "center", valign: "middle" });
  slide.addText("Built for Mid to Large Ethiopian Enterprises", {
    x: 0.72,
    y: 2.16,
    w: 3.5,
    h: 0.68,
    fontFace: FONT,
    fontSize: 16.5,
    bold: true,
    color: C.white,
    margin: 0,
  });
  slide.addText("Enterprise capabilities aligned to Ethiopian investment budgets — from factories to distributors.", {
    x: 0.72,
    y: 2.86,
    w: 3.5,
    h: 0.58,
    fontFace: FONT,
    fontSize: 10.8,
    color: C.onDark,
    margin: 0,
  });

  s.stats.forEach((st, i) => {
    const sy = 3.54 + i * 0.8;
    addCard(slide, { x: 0.72, y: sy, w: 3.5, h: 0.7, fill: C.header, border: "3B6B87" });
    addIconBadge(slide, { icon: st.icon, x: 0.86, y: sy + 0.14, size: 0.42, bg: C.yellow, fg: C.navy });
    slide.addText(st.value, { x: 1.42, y: sy + 0.05, w: 2.68, h: 0.34, fontFace: FONT, fontSize: 16, bold: true, color: C.yellow, margin: 0 });
    slide.addText(st.label, { x: 1.42, y: sy + 0.38, w: 2.68, h: 0.28, fontFace: FONT, fontSize: 10.2, color: C.white, margin: 0 });
  });

  // Right 8 Cols: Tight 2x5 Icon-Led Advantage Matrix
  s.advantages.forEach((a, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 4.68 + col * 4.15;
    const y = 1.54 + row * 1.08;
    const special = a.num === "05" || a.num === "06";
    addCard(slide, { x, y, w: 4.0, h: 0.96, fill: special ? C.cream : C.white, border: special ? C.yellow : C.line, borderW: special ? 1.5 : 1 });
    addIconBadge(slide, { icon: a.icon, x: x + 0.14, y: y + 0.24, size: 0.46, bg: special ? C.yellow : C.deep, fg: special ? C.navy : C.yellow });
    slide.addText(`${a.num}. ${a.title}`, { x: x + 0.7, y: y + 0.08, w: 3.2, h: 0.28, fontFace: FONT, fontSize: 11.4, bold: true, color: C.navy, margin: 0 });
    slide.addText(a.desc, { x: x + 0.7, y: y + 0.38, w: 3.2, h: 0.52, fontFace: FONT, fontSize: 10.2, color: C.text, margin: 0 });
  });
}

// ---------------- SLIDE 08: ODOO FLOW & SECTORS ----------------
{
  const s = SLIDES[7];
  const slide = addSlideBase(s);

  slide.addText("SIX CONNECTED CORE MODULE DOMAINS (END-TO-END FLOW)", { x: 0.5, y: 1.52, w: 7.5, h: 0.24, fontFace: FONT, fontSize: 10.4, bold: true, color: C.gold, margin: 0 });
  slide.addText("Custom Modules · Banking Integration · ALM Control", { x: 8.1, y: 1.52, w: 4.7, h: 0.24, fontFace: FONT, fontSize: 10, bold: true, color: C.blue, align: "right", margin: 0 });

  s.domains.forEach((d, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = 0.5 + col * 4.22;
    const y = 1.84 + row * 1.52;
    addCard(slide, { x, y, w: 3.88, h: 1.38, fill: C.white, border: C.line, topBar: C.blue });
    addIconBadge(slide, { icon: d.icon, x: x + 0.16, y: y + 0.18, size: 0.46, bg: C.deep, fg: C.yellow });
    slide.addText(`DOMAIN ${d.code}`, { x: x + 0.72, y: y + 0.14, w: 2.95, h: 0.2, fontFace: FONT, fontSize: 8.8, bold: true, color: C.gold, margin: 0 });
    slide.addText(d.title, { x: x + 0.72, y: y + 0.34, w: 3.0, h: 0.32, fontFace: FONT, fontSize: 12.6, bold: true, color: C.navy, margin: 0 });
    slide.addText(d.items, { x: x + 0.16, y: y + 0.72, w: 3.56, h: 0.58, fontFace: FONT, fontSize: 10.8, color: C.text, margin: 0 });

    if (col < 2) {
      slide.addShape(pptx.ShapeType.rightArrow, { x: x + 3.94, y: y + 0.58, w: 0.22, h: 0.22, fill: { color: C.yellow } });
    }
  });

  // Lower Dark Navy 5-Sector Band
  addCard(slide, { x: 0.5, y: 4.96, w: 12.33, h: 1.92, fill: C.deep, border: C.header, topBar: C.yellow });
  slide.addText("TARGET ETHIOPIAN INDUSTRIES & ENTERPRISES", { x: 0.72, y: 5.12, w: 6.5, h: 0.24, fontFace: FONT, fontSize: 10.2, bold: true, color: C.yellow, margin: 0 });
  slide.addText("Mid to Large Enterprises Including Factories", { x: 7.8, y: 5.12, w: 4.8, h: 0.24, fontFace: FONT, fontSize: 10, color: C.onDark, align: "right", margin: 0 });

  s.industries.forEach((ind, i) => {
    const x = 0.72 + i * 2.41;
    const hi = i === 0;
    addCard(slide, { x, y: 5.44, w: 2.27, h: 1.26, fill: hi ? C.yellow : C.header, border: hi ? C.yellow : "3B6B87" });
    addIconBadge(slide, { icon: ind.icon, x: x + 0.12, y: 5.54, size: 0.34, bg: hi ? C.navy : C.deep, fg: C.yellow });
    slide.addText(ind.name, { x: x + 0.52, y: 5.54, w: 1.66, h: 0.38, fontFace: FONT, fontSize: 10.6, bold: true, color: hi ? C.navy : C.white, valign: "middle", margin: 0 });
    slide.addText(ind.sub, { x: x + 0.12, y: 5.98, w: 2.04, h: 0.66, fontFace: FONT, fontSize: 10, color: hi ? C.navy : C.onDark, margin: 0 });
  });
}

// ---------------- SLIDE 09: ORACLE GLOBAL ARCHITECTURE ----------------
{
  const s = SLIDES[8];
  const slide = addSlideBase(s);

  // Left 7 cols: 6 Rich Oracle Module Cards + 6 Sector Cards
  slide.addText("CORE ORACLE EBS & CLOUD MODULES", { x: 0.5, y: 1.52, w: 7.0, h: 0.24, fontFace: FONT, fontSize: 10.2, bold: true, color: C.yellow, margin: 0 });
  s.stack.forEach((st, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 3.54;
    const y = 1.82 + row * 1.02;
    addCard(slide, { x, y, w: 3.38, h: 0.92, fill: C.deep, border: "3B6B87", leftBar: C.yellow });
    addIconBadge(slide, { icon: st.icon, x: x + 0.14, y: y + 0.24, size: 0.42, bg: C.header, fg: C.yellow, border: C.yellow });
    slide.addText(st.title, { x: x + 0.64, y: y + 0.08, w: 2.64, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.white, margin: 0 });
    slide.addText(st.desc, { x: x + 0.64, y: y + 0.4, w: 2.64, h: 0.48, fontFace: FONT, fontSize: 9.8, color: C.onDark, margin: 0 });
  });

  slide.addText("TARGET ENTERPRISE SECTORS", { x: 0.5, y: 4.98, w: 7.0, h: 0.24, fontFace: FONT, fontSize: 10.2, bold: true, color: C.yellow, margin: 0 });
  s.sectors.forEach((sec, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 3.54;
    const y = 5.26 + row * 0.54;
    addCard(slide, { x, y, w: 3.38, h: 0.46, fill: C.white, border: C.white });
    addIconBadge(slide, { icon: sec.icon, x: x + 0.1, y: y + 0.08, size: 0.3, bg: C.blue, fg: C.yellow });
    slide.addText(sec.name, { x: x + 0.48, y: y + 0.04, w: 2.84, h: 0.38, fontFace: FONT, fontSize: 10.2, bold: true, color: C.navy, valign: "middle", margin: 0 });
  });

  // Right 5 cols: Real World Map Global Support Card
  addCard(slide, { x: 7.72, y: 1.54, w: 5.11, h: 5.32, fill: C.deep, border: C.yellow, borderW: 1.2 });
  slide.addText("ORACLE PARTNER NETWORK", { x: 7.96, y: 1.72, w: 3.3, h: 0.22, fontFace: FONT, fontSize: 9.2, bold: true, color: C.yellow, margin: 0 });
  slide.addText("24/7 Global Support", { x: 7.96, y: 1.96, w: 3.3, h: 0.38, fontFace: FONT, fontSize: 17.5, bold: true, color: C.white, margin: 0 });

  slide.addShape(pptx.ShapeType.roundRect, { x: 11.42, y: 1.72, w: 1.18, h: 0.68, rectRadius: 0.08, fill: { color: C.yellow } });
  slide.addText("24\nLANGS", { x: 11.42, y: 1.74, w: 1.18, h: 0.64, fontFace: FONT, fontSize: 12.5, bold: true, color: C.navy, align: "center", valign: "middle" });

  // World Map Image
  addCard(slide, { x: 7.94, y: 2.52, w: 4.67, h: 2.34, fill: C.navy, border: "2B536A" });
  slide.addImage({ path: worldMapPng(), x: 8.02, y: 2.58, w: 4.5, h: 2.22, sizing: { type: "contain", w: 4.5, h: 2.22 } });

  // 4 City Cards
  s.supportCenters.forEach((ct, i) => {
    const cx = 7.94 + i * 1.18;
    addCard(slide, { x: cx, y: 4.98, w: 1.12, h: 0.6, fill: C.header, border: "3B6B87" });
    slide.addText(
      [
        { text: ct.city, options: { bold: true, color: C.white, breakLine: true } },
        { text: ct.region, options: { bold: true, color: C.yellow, fontSize: 8.5 } },
      ],
      {
        x: cx + 0.03,
        y: 5.02,
        w: 1.06,
        h: 0.52,
        fontFace: FONT,
        fontSize: 9,
        align: "center",
        valign: "middle",
        margin: 0,
      }
    );
  });

  slide.addShape(pptx.ShapeType.rect, { x: 7.96, y: 5.7, w: 4.65, h: 0.015, fill: { color: "416E88" } });
  slide.addText(s.integrationNote, { x: 7.96, y: 5.82, w: 4.65, h: 0.92, fontFace: FONT, fontSize: 10.4, color: C.onDark, margin: 0 });
}

// ---------------- SLIDE 10: APPROACH & GOVERNANCE ----------------
{
  const s = SLIDES[9];
  const slide = addSlideBase(s);

  // Left Dark Navy 3 A's Panel
  addCard(slide, { x: 0.5, y: 1.54, w: 4.9, h: 5.32, fill: C.deep, border: C.header, topBar: C.yellow });
  slide.addText("DELIVERY FOUNDATION (OUM + PMI)", { x: 0.74, y: 1.74, w: 4.4, h: 0.22, fontFace: FONT, fontSize: 9.8, bold: true, color: C.yellow, margin: 0 });
  slide.addText("The Three Pillars (\"The 3 A's\")", { x: 0.74, y: 1.98, w: 4.4, h: 0.36, fontFace: FONT, fontSize: 16.5, bold: true, color: C.white, margin: 0 });

  s.threeAs.forEach((a, i) => {
    const y = 2.48 + i * 1.24;
    addCard(slide, { x: 0.72, y, w: 4.46, h: 1.12, fill: C.header, border: "3B6B87" });
    addIconBadge(slide, { icon: a.icon, x: 0.88, y: y + 0.31, size: 0.48, bg: C.yellow, fg: C.navy });
    slide.addText(`${a.num}. ${a.title}`, { x: 1.5, y: y + 0.1, w: 3.55, h: 0.3, fontFace: FONT, fontSize: 12.8, bold: true, color: C.yellow, margin: 0 });
    slide.addText(a.desc, { x: 1.5, y: y + 0.42, w: 3.55, h: 0.62, fontFace: FONT, fontSize: 10.8, color: C.white, margin: 0 });
  });

  addCard(slide, { x: 0.72, y: 6.22, w: 4.46, h: 0.46, fill: C.navy, border: C.yellow });
  slide.addText("Rollout Modes:  Phased / Wave  ·  Big-Bang", { x: 0.84, y: 6.22, w: 4.22, h: 0.46, fontFace: FONT, fontSize: 10.6, bold: true, color: C.yellow, align: "center", valign: "middle" });

  // Right: 4 Hierarchical Governance Tier Cards + 4 Control Chips
  slide.addText("TWO-TIER JOINT GOVERNANCE & ORGANIZATION HIERARCHY", { x: 5.68, y: 1.54, w: 7.15, h: 0.24, fontFace: FONT, fontSize: 10.4, bold: true, color: C.gold, margin: 0 });
  s.governance.forEach((g, i) => {
    const y = 1.86 + i * 0.94;
    const isTop = i === 0;
    addCard(slide, { x: 5.68, y, w: 7.15, h: 0.84, fill: isTop ? C.cream : C.white, border: isTop ? C.yellow : C.line, borderW: isTop ? 1.5 : 1 });
    slide.addText(g.tier.toUpperCase(), { x: 5.84, y: y + 0.08, w: 2.12, h: 0.2, fontFace: FONT, fontSize: 8.5, bold: true, color: C.gold, margin: 0 });
    slide.addText(g.level, { x: 5.84, y: y + 0.3, w: 2.12, h: 0.46, fontFace: FONT, fontSize: 11.4, bold: true, color: C.navy, margin: 0 });
    slide.addShape(pptx.ShapeType.rect, { x: 8.05, y: y + 0.12, w: 0.015, h: 0.6, fill: { color: C.line } });
    slide.addText("BCS SIDE", { x: 8.18, y: y + 0.08, w: 2.15, h: 0.2, fontFace: FONT, fontSize: 8.5, bold: true, color: C.blue, margin: 0 });
    slide.addText(g.bcs, { x: 8.18, y: y + 0.3, w: 2.15, h: 0.48, fontFace: FONT, fontSize: 10.5, color: C.text, margin: 0 });
    slide.addShape(pptx.ShapeType.rect, { x: 10.42, y: y + 0.12, w: 0.015, h: 0.6, fill: { color: C.line } });
    slide.addText("CLIENT SIDE", { x: 10.56, y: y + 0.08, w: 2.15, h: 0.2, fontFace: FONT, fontSize: 8.5, bold: true, color: C.blue, margin: 0 });
    slide.addText(g.client, { x: 10.56, y: y + 0.3, w: 2.15, h: 0.48, fontFace: FONT, fontSize: 10.5, color: C.text, margin: 0 });
  });

  s.controls.forEach((ctrl, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 5.68 + col * 3.64;
    const y = 5.72 + row * 0.6;
    addCard(slide, { x, y, w: 3.5, h: 0.52, fill: C.white, border: C.line, leftBar: C.yellow });
    addIconBadge(slide, { icon: ctrl.icon, x: x + 0.16, y: y + 0.09, size: 0.34, bg: "E8F0F5", fg: C.blue });
    slide.addText(ctrl.label, { x: x + 0.58, y: y + 0.05, w: 2.84, h: 0.42, fontFace: FONT, fontSize: 10.8, bold: true, color: C.navy, valign: "middle", margin: 0 });
  });
}

// ---------------- SLIDE 11: FIVE-PHASE METHODOLOGY ----------------
{
  const s = SLIDES[10];
  const slide = addSlideBase(s);

  s.phases.forEach((p, i) => {
    const x = 0.5 + i * 2.48;
    // Interlocked Chevron Banner
    slide.addShape(pptx.ShapeType.chevron, {
      x,
      y: 1.54,
      w: 2.52,
      h: 0.84,
      fill: { color: i % 2 === 0 ? C.header : C.deep },
      line: { color: C.white, width: 1.5 },
    });
    slide.addShape(pptx.ShapeType.ellipse, { x: x + 0.24, y: 1.76, w: 0.38, h: 0.38, fill: { color: C.yellow } });
    slide.addText(p.num, { x: x + 0.24, y: 1.76, w: 0.38, h: 0.38, fontFace: FONT, fontSize: 12, bold: true, color: C.navy, align: "center", valign: "middle" });
    slide.addText(p.name, { x: x + 0.68, y: 1.62, w: 1.6, h: 0.38, fontFace: FONT, fontSize: 11.8, bold: true, color: C.white, valign: "bottom", margin: 0 });
    slide.addText(p.gate, { x: x + 0.68, y: 2.0, w: 1.6, h: 0.26, fontFace: FONT, fontSize: 9.2, bold: true, color: C.yellow, margin: 0 });

    // Dense Card: Gate Badge + Icon + Objective + Key Activities + Deliverable Chips
    addCard(slide, { x: x + 0.04, y: 2.5, w: 2.34, h: 4.38, fill: C.white, border: C.line });
    slide.addShape(pptx.ShapeType.roundRect, { x: x + 0.14, y: 2.62, w: 1.68, h: 0.32, rectRadius: 0.06, fill: { color: C.yellow } });
    slide.addText(p.gate.toUpperCase(), { x: x + 0.14, y: 2.62, w: 1.68, h: 0.32, fontFace: FONT, fontSize: 8.8, bold: true, color: C.navy, align: "center", valign: "middle" });
    addIconBadge(slide, { icon: p.icon, x: x + 1.9, y: 2.6, size: 0.36, bg: "E8F0F5", fg: C.blue });

    slide.addText(p.objective, { x: x + 0.14, y: 3.04, w: 2.14, h: 0.78, fontFace: FONT, fontSize: 10.2, bold: true, color: C.navy, margin: 0 });
    slide.addText("KEY ACTIVITIES", { x: x + 0.14, y: 3.86, w: 2.14, h: 0.2, fontFace: FONT, fontSize: 8.4, bold: true, color: C.gold, margin: 0 });
    const actRuns = [];
    p.activities.forEach((a, ai) => {
      actRuns.push({ text: "• ", options: { color: C.yellow, bold: true } });
      actRuns.push({
        text: a,
        options: { color: C.text, breakLine: ai < p.activities.length - 1, paraSpaceAfter: 4 },
      });
    });
    slide.addText(actRuns, { x: x + 0.14, y: 4.08, w: 2.14, h: 1.32, fontFace: FONT, fontSize: 9.8, valign: "top", margin: 0 });

    slide.addShape(pptx.ShapeType.rect, { x: x + 0.14, y: 5.42, w: 2.14, h: 0.015, fill: { color: C.line } });
    slide.addText("GATE DELIVERABLES", { x: x + 0.14, y: 5.48, w: 2.14, h: 0.2, fontFace: FONT, fontSize: 8.4, bold: true, color: C.gold, margin: 0 });
    p.deliverables.forEach((dl, di) => {
      const dy = 5.72 + di * 0.36;
      addCard(slide, { x: x + 0.14, y: dy, w: 2.14, h: 0.3, fill: C.bg, border: C.line, leftBar: C.blue });
      slide.addText(dl, { x: x + 0.26, y: dy + 0.02, w: 1.98, h: 0.26, fontFace: FONT, fontSize: 9.3, bold: true, color: C.navy, valign: "middle", margin: 0 });
    });
  });
}

// ---------------- SLIDE 12: BANKING & PAYMENTS (CHECKERBOARD CONTRAST) ----------------
{
  const s = SLIDES[11];
  const slide = addSlideBase(s);

  s.quadrants.forEach((q, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.5 + col * 6.28;
    const y = 1.56 + row * 2.7;
    const darkCard = idx === 1 || idx === 2;
    addCard(slide, {
      x,
      y,
      w: 6.05,
      h: 2.54,
      fill: darkCard ? C.deep : C.white,
      border: darkCard ? C.header : C.line,
      topBar: darkCard ? C.yellow : C.blue,
    });
    addIconBadge(slide, {
      icon: q.icon,
      x: x + 0.2,
      y: y + 0.22,
      size: 0.52,
      bg: darkCard ? C.yellow : C.deep,
      fg: darkCard ? C.navy : C.yellow,
    });
    slide.addText(`PILLAR ${q.num}`, { x: x + 0.84, y: y + 0.16, w: 2.5, h: 0.2, fontFace: FONT, fontSize: 9, bold: true, color: darkCard ? C.yellow : C.gold, margin: 0 });
    slide.addText(q.title, { x: x + 0.84, y: y + 0.38, w: 3.02, h: 0.38, fontFace: FONT, fontSize: 13.6, bold: true, color: darkCard ? C.white : C.navy, margin: 0 });

    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 3.94,
      y: y + 0.26,
      w: 1.94,
      h: 0.36,
      rectRadius: 0.18,
      fill: { color: darkCard ? C.header : C.cream },
      line: { color: C.yellow, width: 1 },
    });
    slide.addText(q.badge, {
      x: x + 3.96,
      y: y + 0.26,
      w: 1.9,
      h: 0.36,
      fontFace: FONT,
      fontSize: 8.4,
      bold: true,
      color: darkCard ? C.yellow : C.navy,
      align: "center",
      valign: "middle",
    });

    const ptRuns = [];
    q.points.forEach((pt, pi) => {
      ptRuns.push({ text: "•  ", options: { color: C.yellow, bold: true } });
      ptRuns.push({
        text: pt,
        options: { color: darkCard ? C.white : C.text, breakLine: pi < q.points.length - 1, paraSpaceAfter: 9 },
      });
    });
    slide.addText(ptRuns, { x: x + 0.22, y: y + 0.92, w: 5.62, h: 1.5, fontFace: FONT, fontSize: 11.8, valign: "top", margin: 0 });
  });
}

// ---------------- SLIDE 13: GLOBAL PARTNERS (DARK HUB PANEL + 6 ICON CARDS) ----------------
{
  const s = SLIDES[12];
  const slide = addSlideBase(s);

  // Left 4 cols: Dark Navy Constellation Panel
  addCard(slide, { x: 0.5, y: 1.54, w: 4.15, h: 5.32, fill: C.deep, border: C.header, topBar: C.yellow });
  slide.addText("BCS ECOSYSTEM HUB", { x: 0.72, y: 1.74, w: 3.7, h: 0.22, fontFace: FONT, fontSize: 9.6, bold: true, color: C.yellow, margin: 0 });
  slide.addText("6 Global Leaders", { x: 0.72, y: 1.96, w: 3.7, h: 0.36, fontFace: FONT, fontSize: 17, bold: true, color: C.white, margin: 0 });

  const cx = 2.57, cy = 4.24;
  slide.addShape(pptx.ShapeType.ellipse, { x: cx - 1.5, y: cy - 1.5, w: 3.0, h: 3.0, fill: { color: C.navy, transparency: 50 }, line: { color: C.yellow, width: 1.2, dashType: "dash" } });
  const nodes = [
    { x: cx, y: cy - 1.42, name: "Odoo", hi: true },
    { x: cx + 1.24, y: cy - 0.71, name: "Oracle", hi: false },
    { x: cx + 1.24, y: cy + 0.71, name: "IDEMIA", hi: false },
    { x: cx, y: cy + 1.42, name: "ACI", hi: false },
    { x: cx - 1.24, y: cy + 0.71, name: "Evolis", hi: false },
    { x: cx - 1.24, y: cy - 0.71, name: "Mobility", hi: false },
  ];
  nodes.forEach((n) => {
    const dx = n.x - cx, dy = n.y - cy;
    slide.addShape(pptx.ShapeType.line, {
      x: Math.min(cx, n.x),
      y: Math.min(cy, n.y),
      w: Math.max(0.01, Math.abs(dx)),
      h: Math.max(0.01, Math.abs(dy)),
      flipH: dx < 0,
      flipV: dy < 0,
      line: { color: n.hi ? C.yellow : "6AA5C4", width: n.hi ? 2.6 : 1.6 },
    });
  });
  slide.addShape(pptx.ShapeType.ellipse, { x: cx - 0.56, y: cy - 0.56, w: 1.12, h: 1.12, fill: { color: C.header }, line: { color: C.yellow, width: 3 } });
  slide.addText("BCS\nLOCAL", { x: cx - 0.52, y: cy - 0.34, w: 1.04, h: 0.68, fontFace: FONT, fontSize: 11.2, bold: true, color: C.yellow, align: "center", valign: "middle" });
  nodes.forEach((n) => {
    slide.addShape(pptx.ShapeType.ellipse, {
      x: n.x - 0.4,
      y: n.y - 0.4,
      w: 0.8,
      h: 0.8,
      fill: { color: n.hi ? C.yellow : C.navy },
      line: { color: n.hi ? C.white : C.yellow, width: 1.8 },
    });
    slide.addText(n.name, { x: n.x - 0.38, y: n.y - 0.2, w: 0.76, h: 0.4, fontFace: FONT, fontSize: 9.2, bold: true, color: n.hi ? C.navy : C.white, align: "center", valign: "middle" });
  });
  slide.addText("Localized implementation & 1st/2nd-line support in Ethiopia.", { x: 0.72, y: 6.24, w: 3.7, h: 0.48, fontFace: FONT, fontSize: 10.2, color: C.onDark, align: "center", margin: 0 });

  // Right 8 cols: 6 Partner Cards with Icon & Metric Footer
  s.partners.forEach((p, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 4.9 + col * 4.02;
    const y = 1.54 + row * 1.82;
    addCard(slide, { x, y, w: 3.88, h: 1.68, fill: p.highlight ? C.cream : C.white, border: p.highlight ? C.yellow : C.line, topBar: p.highlight ? C.yellow : C.blue, borderW: p.highlight ? 1.5 : 1 });
    addIconBadge(slide, { icon: p.icon, x: x + 0.16, y: y + 0.16, size: 0.38, bg: p.highlight ? C.yellow : C.deep, fg: p.highlight ? C.navy : C.yellow });
    slide.addText(p.name, { x: x + 0.62, y: y + 0.16, w: 1.4, h: 0.38, fontFace: FONT, fontSize: 13.5, bold: true, color: C.navy, valign: "middle", margin: 0 });
    slide.addShape(pptx.ShapeType.roundRect, { x: x + 2.02, y: y + 0.2, w: 1.72, h: 0.3, rectRadius: 0.15, fill: { color: p.highlight ? C.yellow : C.blue } });
    slide.addText(p.status, { x: x + 2.02, y: y + 0.2, w: 1.72, h: 0.3, fontFace: FONT, fontSize: 8.4, bold: true, color: p.highlight ? C.navy : C.yellow, align: "center", valign: "middle" });
    slide.addText(p.desc, { x: x + 0.16, y: y + 0.6, w: 3.56, h: 0.68, fontFace: FONT, fontSize: 10.6, color: C.text, margin: 0 });
    slide.addShape(pptx.ShapeType.rect, { x: x + 0.16, y: y + 1.3, w: 3.56, h: 0.012, fill: { color: C.line } });
    slide.addText(p.metric, { x: x + 0.16, y: y + 1.36, w: 3.56, h: 0.26, fontFace: FONT, fontSize: 9.8, bold: true, color: C.blue, margin: 0 });
  });
}

// ---------------- SLIDE 14: VERIFIED TRACK RECORD (DARK PROOF BOARD) ----------------
{
  const s = SLIDES[13];
  const slide = addSlideBase(s);

  // Top 4 Proof Metric Tiles
  s.proofStats.forEach((st, i) => {
    const x = 0.5 + i * 3.12;
    addCard(slide, { x, y: 1.52, w: 2.96, h: 0.68, fill: C.deep, border: "3B6B87" });
    slide.addShape(pptx.ShapeType.rect, { x: x + 0.04, y: 2.15, w: 2.88, h: 0.05, fill: { color: C.yellow } });
    slide.addText(st.value, { x: x + 0.14, y: 1.56, w: 0.9, h: 0.54, fontFace: FONT, fontSize: 23, bold: true, color: C.yellow, valign: "middle", margin: 0 });
    slide.addText(st.label, { x: x + 1.06, y: 1.56, w: 1.82, h: 0.54, fontFace: FONT, fontSize: 10.6, bold: true, color: C.white, valign: "middle", margin: 0 });
  });

  // Left 6 ERP Client Cards
  slide.addText("ENTERPRISE ERP IMPLEMENTATIONS & ADVISORY", { x: 0.5, y: 2.34, w: 7.2, h: 0.24, fontFace: FONT, fontSize: 10, bold: true, color: C.yellow, margin: 0 });
  s.erpClients.forEach((c, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 0.5 + col * 3.64;
    const y = 2.64 + row * 1.44;
    addCard(slide, { x, y, w: 3.48, h: 1.32, fill: C.white, border: C.white });
    addIconBadge(slide, { icon: c.icon, x: x + 0.14, y: y + 0.16, size: 0.36, bg: C.deep, fg: C.yellow });
    slide.addText(c.name, { x: x + 0.56, y: y + 0.16, w: 1.72, h: 0.36, fontFace: FONT, fontSize: 10.8, bold: true, color: C.navy, valign: "middle", margin: 0 });
    slide.addShape(pptx.ShapeType.roundRect, { x: x + 2.28, y: y + 0.2, w: 1.08, h: 0.28, rectRadius: 0.14, fill: { color: "E6EFF4" } });
    slide.addText(c.sector, { x: x + 2.28, y: y + 0.2, w: 1.08, h: 0.28, fontFace: FONT, fontSize: 7.5, bold: true, color: C.blue, align: "center", valign: "middle" });
    slide.addText(c.scope, { x: x + 0.14, y: y + 0.6, w: 3.22, h: 0.66, fontFace: FONT, fontSize: 10.4, color: C.text, margin: 0 });
  });

  // Right Top: IFMIS Gold Cards
  slide.addText("PUBLIC SECTOR IFMIS & INSTITUTIONS", { x: 8.0, y: 2.34, w: 4.83, h: 0.24, fontFace: FONT, fontSize: 10, bold: true, color: C.yellow, margin: 0 });
  s.publicSector.forEach((ps, i) => {
    const y = 2.64 + i * 0.86;
    addCard(slide, { x: 8.0, y, w: 4.83, h: 0.76, fill: C.yellow, border: C.yellow });
    slide.addText(ps.title, { x: 8.16, y: y + 0.06, w: 4.5, h: 0.28, fontFace: FONT, fontSize: 11.4, bold: true, color: C.navy, margin: 0 });
    slide.addText(ps.desc, { x: 8.16, y: y + 0.36, w: 4.5, h: 0.36, fontFace: FONT, fontSize: 10, color: C.navy, margin: 0 });
  });

  // Right Bottom: Banking Milestones Panel
  addCard(slide, { x: 8.0, y: 4.42, w: 4.83, h: 2.42, fill: C.deep, border: "3B6B87", leftBar: C.yellow });
  slide.addText("BANKING & DIGITAL PAYMENT MILESTONES", { x: 8.22, y: 4.54, w: 4.45, h: 0.24, fontFace: FONT, fontSize: 9.8, bold: true, color: C.yellow, margin: 0 });
  const mRuns = [];
  s.bankingMilestones.forEach((m, mi) => {
    mRuns.push({ text: "•  ", options: { color: C.yellow, bold: true } });
    mRuns.push({
      text: m,
      options: { color: C.white, breakLine: mi < s.bankingMilestones.length - 1, paraSpaceAfter: 6 },
    });
  });
  slide.addText(mRuns, { x: 8.22, y: 4.84, w: 4.46, h: 1.92, fontFace: FONT, fontSize: 10.4, valign: "top", margin: 0 });
}

// ---------------- SLIDE 15: CONTACT CLOSING SLIDE ----------------
{
  const s = SLIDES[14];
  const slide = pptx.addSlide();
  slide.background = { color: C.navy };
  slide.addNotes(s.notes);

  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.92, fill: { color: C.header } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0.92, w: 13.333, h: 0.04, fill: { color: C.yellow } });
  slide.addImage({ path: logoPath, x: 0.5, y: 0.16, w: 2.1, h: 0.6, sizing: { type: "contain", w: 2.1, h: 0.6 } });
  slide.addText("15 / 15 · CONTACT BCS", { x: 9.65, y: 0.3, w: 3.18, h: 0.34, fontFace: FONT, fontSize: 10.2, bold: true, color: C.yellow, align: "right" });

  slide.addText(s.kicker.toUpperCase(), { x: 0.5, y: 1.24, w: 10, h: 0.24, fontFace: FONT, fontSize: 10.6, bold: true, color: C.yellow, charSpacing: 1.3, margin: 0 });
  slide.addText(s.title, { x: 0.5, y: 1.54, w: 12.2, h: 0.6, fontFace: FONT, fontSize: 30, bold: true, color: C.white, margin: 0 });
  slide.addText(s.lead, { x: 0.5, y: 2.2, w: 10.2, h: 0.42, fontFace: FONT, fontSize: 13.8, color: C.onDark, margin: 0 });

  // Card 1: Contact Person
  addCard(slide, { x: 0.5, y: 2.84, w: 6.0, h: 3.7, fill: C.white, border: C.line, topBar: C.yellow });
  addIconBadge(slide, { icon: "users", x: 5.7, y: 3.1, size: 0.54, bg: C.deep, fg: C.yellow });
  slide.addText(s.contactPerson.heading, { x: 0.8, y: 3.1, w: 4.6, h: 0.4, fontFace: FONT, fontSize: 18, bold: true, color: C.navy, margin: 0 });
  slide.addText(s.contactPerson.sub.toUpperCase(), { x: 0.8, y: 3.52, w: 4.6, h: 0.24, fontFace: FONT, fontSize: 9.6, bold: true, color: C.gold, margin: 0 });
  slide.addText(
    [
      { text: s.contactPerson.name, options: { bold: true, color: C.navy } },
      { text: `, ${s.contactPerson.role}`, options: { color: C.text } },
    ],
    { x: 0.8, y: 3.92, w: 5.35, h: 0.42, fontFace: FONT, fontSize: 16, margin: 0 }
  );
  slide.addShape(pptx.ShapeType.rect, { x: 0.8, y: 4.44, w: 5.4, h: 0.015, fill: { color: C.line } });

  addIconBadge(slide, { icon: "phone", x: 0.8, y: 4.66, size: 0.44, bg: C.cream, fg: C.blue, border: C.yellow });
  slide.addText("PHONE", { x: 1.38, y: 4.62, w: 4.6, h: 0.22, fontFace: FONT, fontSize: 9.2, bold: true, color: C.gold, margin: 0 });
  slide.addText(s.contactPerson.phone, { x: 1.38, y: 4.84, w: 4.6, h: 0.34, fontFace: FONT, fontSize: 14.5, bold: true, color: C.blue, margin: 0 });

  addIconBadge(slide, { icon: "mail", x: 0.8, y: 5.46, size: 0.44, bg: C.cream, fg: C.blue, border: C.yellow });
  slide.addText("EMAIL", { x: 1.38, y: 5.42, w: 4.6, h: 0.22, fontFace: FONT, fontSize: 9.2, bold: true, color: C.gold, margin: 0 });
  slide.addText(s.contactPerson.email, { x: 1.38, y: 5.64, w: 4.6, h: 0.34, fontFace: FONT, fontSize: 14.5, bold: true, color: C.blue, margin: 0 });

  // Card 2: Company Contact
  addCard(slide, { x: 6.83, y: 2.84, w: 6.0, h: 3.7, fill: C.white, border: C.line, topBar: C.blue });
  addIconBadge(slide, { icon: "globe", x: 12.03, y: 3.1, size: 0.54, bg: C.blue, fg: C.yellow });
  slide.addText(s.companyContact.heading, { x: 7.13, y: 3.1, w: 4.6, h: 0.4, fontFace: FONT, fontSize: 18, bold: true, color: C.navy, margin: 0 });
  slide.addText("ETHIOPIA & DUBAI OFFICES", { x: 7.13, y: 3.52, w: 4.6, h: 0.24, fontFace: FONT, fontSize: 9.6, bold: true, color: C.gold, margin: 0 });

  const cFields = [
    ["mail", "EMAIL", s.companyContact.email, 7.13, 3.96],
    ["globe", "WEBSITE", s.companyContact.website, 9.9, 3.96],
    ["map-pin", "ETHIOPIA", s.companyContact.ethiopia, 7.13, 4.78],
    ["map-pin", "DUBAI", s.companyContact.dubai, 9.9, 4.78],
  ];
  cFields.forEach(([ic, lbl, val, fx, fy]) => {
    addIconBadge(slide, { icon: ic, x: fx, y: fy + 0.06, size: 0.38, bg: C.bg, fg: C.blue });
    slide.addText(lbl, { x: fx + 0.46, y: fy, w: 2.25, h: 0.22, fontFace: FONT, fontSize: 8.8, bold: true, color: C.gold, margin: 0 });
    slide.addText(val, { x: fx + 0.46, y: fy + 0.22, w: 2.34, h: 0.34, fontFace: FONT, fontSize: 12.2, bold: true, color: C.blue, margin: 0 });
  });

  addCard(slide, { x: 7.13, y: 5.64, w: 5.4, h: 0.64, fill: C.cream, border: C.yellow });
  slide.addText(s.websiteBanner, { x: 7.3, y: 5.68, w: 5.06, h: 0.56, fontFace: FONT, fontSize: 11.2, bold: true, color: C.navy, valign: "middle", margin: 0 });

  // Closing Footer
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 6.92, w: 13.333, h: 0.04, fill: { color: C.yellow } });
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 6.96, w: 13.333, h: 0.54, fill: { color: C.header } });
  slide.addText(s.copyright, { x: 0.5, y: 7.06, w: 8, h: 0.32, fontFace: FONT, fontSize: 10.5, color: C.onDark, margin: 0 });
  slide.addText(BRAND.website, { x: 9.5, y: 7.06, w: 3.33, h: 0.32, fontFace: FONT, fontSize: 10.5, bold: true, color: C.yellow, align: "right", margin: 0 });
}

const outPath = path.join(root, "BCS-Company-Profile-Deck.pptx");
await pptx.writeFile({ fileName: outPath });
console.log("ok pptx:", outPath);
