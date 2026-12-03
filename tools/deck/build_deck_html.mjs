import fs from "node:fs";
import path from "node:path";
import { BRAND, SLIDES } from "./content.mjs";
import { iconSvg, worldMapSvg, africaHubSvg } from "./assets_kit.mjs";

const root = path.resolve(import.meta.dirname, "..", "..");
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const slideFrame = (s, bodyHtml) => {
  const isDark = s.theme === "dark";
  const bgCls = isDark
    ? "bg-gradient-to-br from-[#091A25] via-[#0F2B3B] to-[#173D52] text-white"
    : "bg-[#F4F7FA] text-bcs-navy";
  const hdrCls = isDark
    ? "bg-[rgb(28,72,97)]/90 border-b border-white/15"
    : "bg-white border-b border-slate-200";
  const kickerCls = isDark ? "text-bcs-yellow" : "text-bcs-gold";
  const titleCls = isDark ? "text-white" : "text-[#0B1F2C]";
  const leadCls = isDark ? "text-slate-200" : "text-slate-600";

  return `
<div class="slide-shell relative overflow-hidden rounded-2xl shadow-2xl">
  <section class="deck-slide w-[1280px] h-[720px] origin-top-left ${bgCls} flex flex-col overflow-hidden relative" data-slide="${s.id}" aria-label="Slide ${s.id}: ${esc(s.title)}">
    ${isDark ? '<div class="hero-grid-pattern absolute inset-0 pointer-events-none opacity-70"></div>' : ""}
    <header class="relative h-[86px] px-10 flex items-center justify-between ${hdrCls} shrink-0">
      <div class="min-w-0 pr-6">
        <p class="text-[11px] font-extrabold uppercase tracking-[0.16em] ${kickerCls} leading-none mb-1.5">${esc(s.kicker)}</p>
        <h2 class="font-display text-[26px] font-extrabold ${titleCls} tracking-tight leading-tight truncate">${esc(s.title)}</h2>
      </div>
      <div class="shrink-0 rounded-lg bg-[rgb(28,72,97)] px-3 py-1.5 border border-bcs-yellow/60">
        <img src="${BRAND.logoRel}" alt="${esc(BRAND.brandName)}" class="h-8 w-auto block">
      </div>
    </header>
    <div class="relative flex-1 px-10 pt-4 pb-4 flex flex-col gap-3.5 overflow-hidden">
      ${s.lead ? `<p class="text-[14.5px] ${leadCls} leading-snug max-w-[1140px] shrink-0">${esc(s.lead)}</p>` : ""}
      ${bodyHtml}
    </div>
    <footer class="relative h-[36px] px-10 bg-[rgb(28,72,97)] text-slate-200 border-t-2 border-bcs-yellow flex items-center justify-between text-[11.5px] shrink-0">
      <span class="font-medium">${esc(BRAND.legalName)} &middot; ${esc(BRAND.brandName)}</span>
      <span class="text-slate-300">${esc(BRAND.website)}</span>
      <span class="font-extrabold text-bcs-yellow tabular-nums">${String(s.id).padStart(2, "0")} / ${String(SLIDES.length).padStart(2, "0")}</span>
    </footer>
  </section>
</div>`;
};

const renderSlide = (s) => {
  switch (s.key) {
    case "cover":
      return `
<div class="slide-shell relative overflow-hidden rounded-2xl shadow-2xl">
  <section class="deck-slide w-[1280px] h-[720px] origin-top-left bg-gradient-to-br from-[#081722] via-[#0F2B3B] to-[#1B465E] text-white flex flex-col justify-between overflow-hidden relative" data-slide="1" aria-label="Slide 1: Cover">
    <div class="hero-grid-pattern absolute inset-0 pointer-events-none"></div>

    <!-- Top Brand Band -->
    <div class="relative h-[82px] bg-[rgb(28,72,97)] border-b-2 border-bcs-yellow px-11 flex items-center justify-between shrink-0">
      <img src="${BRAND.logoRel}" alt="${esc(BRAND.brandName)}" class="h-12 w-auto">
      <div class="flex items-center gap-3">
        <span class="rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-200">Ethiopia &amp; Africa</span>
        <span class="rounded-full border border-bcs-yellow/70 bg-bcs-yellow/10 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow">Executive Deck &middot; ${esc(s.year)}</span>
      </div>
    </div>

    <!-- Asymmetric Editorial Center -->
    <div class="relative flex-1 px-11 grid grid-cols-12 gap-8 items-center">
      <div class="col-span-7 flex flex-col justify-center">
        <p class="inline-flex self-start items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-bcs-yellow mb-5">
          ${iconSvg("sparkles", "w-3.5 h-3.5", "#FFC000", 2.2)}
          <span>${esc(s.kicker)}</span>
        </p>
        <h1 class="font-display tracking-tight leading-[1.08]">
          <span class="block text-[46px] font-extrabold text-white">${esc(s.title)}</span>
          <span class="block text-[29px] font-bold text-bcs-yellow mt-2.5">${esc(s.subtitle)}</span>
        </h1>
        <div class="w-24 h-1.5 rounded-full bg-bcs-yellow my-6"></div>
        <p class="text-[17px] text-slate-200 leading-relaxed max-w-[660px]">${esc(s.tagline)}</p>
      </div>

      <div class="col-span-5 flex items-center justify-center">
        <div class="w-full rounded-2xl bg-white/[0.04] border border-white/15 p-5 backdrop-blur-xs relative overflow-hidden">
          <div class="flex items-center justify-between mb-2">
            <span class="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow">Regional Footprint</span>
            <span class="text-[10.5px] font-semibold text-slate-300">Addis Ababa &middot; Dubai Hub</span>
          </div>
          <div class="flex justify-center">${africaHubSvg({ width: 390, height: 295 })}</div>
        </div>
      </div>
    </div>

    <!-- Bottom Elevated KPI Strip -->
    <div class="relative bg-[#0B1F2C]/95 border-t-2 border-bcs-yellow px-11 py-5 shrink-0">
      <div class="grid grid-cols-3 gap-5">
        ${s.kpis
          .map(
            (k) => `
          <div class="rounded-xl bg-white/[0.07] border border-white/15 border-l-4 border-l-bcs-yellow px-5 py-3.5 flex items-center gap-4">
            <span class="w-12 h-12 rounded-xl bg-bcs-yellow/15 border border-bcs-yellow/40 text-bcs-yellow grid place-items-center shrink-0">
              ${iconSvg(k.icon, "w-6 h-6", "#FFC000", 2)}
            </span>
            <div>
              <span class="block font-display text-[32px] font-extrabold text-white tracking-tight leading-none">${esc(k.value)}</span>
              <span class="block text-[13px] font-medium text-slate-300 mt-1">${esc(k.label)}</span>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>
  </section>
</div>`;

    case "overview":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <!-- Left Dark Navy Anchor Panel with Africa Map + 3 Stat Tiles -->
        <div class="col-span-5 rounded-2xl bg-gradient-to-b from-[#0F2B3B] to-[#1C4861] text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow">BCS Executive Footprint</span>
            <span class="rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-bold text-slate-200">Ethiopia &amp; East Africa</span>
          </div>
          <div class="flex items-center justify-center my-1">
            ${africaHubSvg({ width: 320, height: 245 })}
          </div>
          <div class="grid grid-cols-3 gap-2.5 pt-3 border-t border-white/15">
            ${s.anchorStats
              .map(
                (st) => `
              <div class="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5 text-center">
                <b class="block font-display text-[19px] font-extrabold text-bcs-yellow leading-tight">${esc(st.value)}</b>
                <span class="block text-[10.5px] text-slate-200 leading-tight mt-1">${esc(st.label)}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <!-- Right 5 Icon-Led Capability Rows -->
        <div class="col-span-7 grid grid-rows-5 gap-3 min-h-0">
          ${s.spokes
            .map(
              (sp, i) => `
            <div class="rounded-xl bg-white border border-slate-200 border-l-4 border-l-bcs-yellow px-4 py-2.5 flex items-center gap-4 shadow-xs">
              <span class="w-11 h-11 rounded-xl bg-[#0F2B3B] text-bcs-yellow grid place-items-center shrink-0">
                ${iconSvg(sp.icon, "w-5 h-5", "#FFC000", 2)}
              </span>
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span class="text-[11px] font-extrabold text-bcs-gold">0${i + 1}</span>
                  <h3 class="font-display text-[15.5px] font-extrabold text-[#0B1F2C] leading-tight">${esc(sp.title)}</h3>
                </div>
                <p class="text-[13px] text-slate-600 leading-snug mt-0.5">${esc(sp.desc)}</p>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      );

    case "mvv":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-12 gap-6 flex-1 min-h-0">
        <!-- Left Dark Navy Manifesto Panel -->
        <div class="col-span-4 rounded-2xl bg-gradient-to-b from-[#0B1F2C] to-[#1C4861] text-white p-6 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
          <div>
            <span class="inline-block rounded-full bg-bcs-yellow text-[#0B1F2C] text-[10.5px] font-extrabold uppercase tracking-wider px-3 py-1 mb-4">Guiding Compass</span>
            <h3 class="font-display text-[24px] font-extrabold text-white leading-tight">Built on Excellence, Integrity &amp; Accountability</h3>
            <p class="text-[13.5px] text-slate-300 leading-relaxed mt-3">Our delivery philosophy triangulates People, Process, and Technology so every engagement produces lasting value.</p>
          </div>
          <svg viewBox="0 0 300 175" class="w-full h-auto my-2" aria-label="People Process Technology Triangle">
            <polygon points="150,18 265,154 35,154" fill="#1D4860" fill-opacity="0.55" stroke="#FFC000" stroke-width="2.2"/>
            <polygon points="150,58 214,132 86,132" fill="#FFC000" fill-opacity="0.18" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.6"/>
            <text x="150" y="114" text-anchor="middle" fill="#FFC000" font-size="13" font-weight="800" font-family="Plus Jakarta Sans,Inter,sans-serif">BCS VALUE</text>
            <rect x="95" y="4" width="110" height="28" rx="14" fill="#FFC000"/>
            <text x="150" y="22" text-anchor="middle" fill="#0B1F2C" font-size="11.5" font-weight="800" font-family="Inter,sans-serif">PEOPLE</text>
            <rect x="6" y="142" width="110" height="28" rx="14" fill="#FFFFFF"/>
            <text x="61" y="160" text-anchor="middle" fill="#0B1F2C" font-size="11.5" font-weight="800" font-family="Inter,sans-serif">PROCESS</text>
            <rect x="184" y="142" width="110" height="28" rx="14" fill="#FFFFFF"/>
            <text x="239" y="160" text-anchor="middle" fill="#0B1F2C" font-size="11.5" font-weight="800" font-family="Inter,sans-serif">TECHNOLOGY</text>
          </svg>
          <div class="rounded-xl bg-white/10 border border-white/15 px-4 py-2.5 text-center text-[12px] font-bold tracking-wider text-bcs-yellow uppercase">
            ${esc(s.valuesStrip)}
          </div>
        </div>

        <!-- Right 3 Wide Executive Statement Cards -->
        <div class="col-span-8 grid grid-rows-3 gap-4 min-h-0">
          ${s.pillars
            .map(
              (p) => `
            <div class="rounded-2xl bg-white border border-slate-200 border-l-[6px] border-l-bcs-yellow p-5 flex items-center gap-5 shadow-xs">
              <div class="w-16 h-16 rounded-2xl bg-[rgb(28,72,97)] text-bcs-yellow grid place-items-center shrink-0 shadow-sm">
                ${iconSvg(p.icon, "w-8 h-8", "#FFC000", 1.9)}
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-2.5 mb-1">
                  <span class="rounded-md bg-bcs-cream border border-bcs-yellow/70 px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#0B1F2C]">${esc(p.tag)}</span>
                  <h3 class="font-display text-[17.5px] font-extrabold text-[#0B1F2C]">${esc(p.title)}</h3>
                </div>
                <p class="text-[14.2px] text-slate-700 leading-relaxed">${esc(p.text)}</p>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      );

    case "value_prop":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">
        <!-- Left 7 Cols: 6 Icon-Led Business Experience Tiles -->
        <div class="col-span-7 flex flex-col gap-3 min-h-0">
          <div class="flex items-center justify-between">
            <h3 class="font-display text-[14px] font-extrabold uppercase tracking-wider text-bcs-blue flex items-center gap-2">
              <span class="w-3 h-3 rounded-sm bg-bcs-yellow inline-block"></span>
              <span>${esc(s.leftTitle)}</span>
            </h3>
            <span class="text-[11.5px] font-semibold text-slate-500">Full Commercial Business Cycle</span>
          </div>
          <div class="grid grid-cols-2 grid-rows-3 gap-3.5 flex-1 min-h-0">
            ${s.leftItems
              .map(
                (it, idx) => `
              <div class="rounded-xl bg-white border border-slate-200 border-t-4 border-t-bcs-blue p-4 flex flex-col justify-center shadow-xs">
                <div class="flex items-center gap-3 mb-2">
                  <span class="w-9 h-9 rounded-lg bg-bcs-blue/10 text-bcs-blue grid place-items-center shrink-0">
                    ${iconSvg(it.icon, "w-5 h-5", "#1D4860", 2)}
                  </span>
                  <h4 class="font-display text-[14.5px] font-extrabold text-[#0B1F2C] leading-tight">
                    <span class="text-bcs-gold mr-1">0${idx + 1}.</span>${esc(it.title)}
                  </h4>
                </div>
                <p class="text-[13px] text-slate-600 leading-snug">${esc(it.desc)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <!-- Right 5 Cols: Full-Height Dark Navy Banking-Grade Shield Column -->
        <div class="col-span-5 rounded-2xl bg-gradient-to-b from-[#0B1F2C] to-[#1C4861] text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
          <div>
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-display text-[14px] font-extrabold uppercase tracking-wider text-bcs-yellow">${esc(s.rightTitle)}</h3>
              ${iconSvg("shield-check", "w-5 h-5", "#FFC000", 2.2)}
            </div>
            <div class="space-y-3">
              ${s.rightItems
                .map(
                  (it) => `
                <div class="rounded-xl bg-white/[0.07] border border-white/15 px-4 py-3 flex items-start gap-3">
                  <span class="w-9 h-9 rounded-lg bg-bcs-yellow text-[#0B1F2C] grid place-items-center shrink-0 mt-0.5">
                    ${iconSvg(it.icon, "w-4.5 h-4.5", "#0B1F2C", 2.2)}
                  </span>
                  <div>
                    <h4 class="font-display text-[14.5px] font-bold text-white leading-tight">${esc(it.title)}</h4>
                    <p class="text-[12.5px] text-slate-200 leading-snug mt-1">${esc(it.desc)}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div class="pt-3 mt-2 border-t border-white/15 flex items-center justify-between gap-2 flex-wrap">
            <span class="text-[10.5px] font-extrabold uppercase tracking-wider text-slate-300">Core Heritage:</span>
            <div class="flex items-center gap-1.5 flex-wrap">
              ${s.techStrip
                .map((t) => `<span class="rounded-md bg-bcs-yellow/15 border border-bcs-yellow/50 px-2.5 py-0.5 text-[11px] font-bold text-bcs-yellow">${esc(t)}</span>`)
                .join("")}
            </div>
          </div>
        </div>
      </div>`
      );

    case "why_bcs":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">
        <!-- Left 7 Cols: 5 Icon-Led Measurable Outcomes -->
        <div class="col-span-7 flex flex-col gap-2.5 min-h-0">
          <p class="text-[11.5px] font-extrabold uppercase tracking-wider text-bcs-gold">Five Measurable Client Outcomes</p>
          <div class="grid grid-rows-5 gap-2.5 flex-1 min-h-0">
            ${s.outcomes
              .map(
                (o, i) => `
              <div class="rounded-xl bg-white border border-slate-200 px-4 py-2.5 flex items-center gap-3.5 shadow-xs">
                <span class="w-10 h-10 rounded-xl bg-bcs-yellow text-[#0B1F2C] grid place-items-center shrink-0">
                  ${iconSvg(o.icon, "w-5 h-5", "#0B1F2C", 2.1)}
                </span>
                <div class="min-w-0 flex-1">
                  <h4 class="font-display text-[14.5px] font-extrabold text-[#0B1F2C] leading-tight">0${i + 1}. ${esc(o.title)}</h4>
                  <p class="text-[12.8px] text-slate-600 leading-snug mt-0.5">${esc(o.desc)}</p>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <!-- Right 5 Cols: Dark Navy Engagement Track + Commitment -->
        <div class="col-span-5 flex flex-col gap-3 min-h-0">
          <div class="flex-1 rounded-2xl bg-[#0F2B3B] text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
            <div>
              <p class="text-[11px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow mb-3">How BCS Engages Every Client</p>
              <div class="space-y-3">
                ${s.lenses
                  .map(
                    (l, idx) => `
                  <div class="rounded-xl bg-white/[0.08] border border-white/15 px-4 py-3 flex items-start gap-3">
                    <span class="w-9 h-9 rounded-lg bg-bcs-yellow/20 border border-bcs-yellow/50 text-bcs-yellow grid place-items-center shrink-0 mt-0.5">
                      ${iconSvg(l.icon, "w-4.5 h-4.5", "#FFC000", 2)}
                    </span>
                    <div>
                      <h4 class="font-display text-[14.5px] font-bold text-white leading-tight">${idx + 1}. ${esc(l.title)}</h4>
                      <p class="text-[12.5px] text-slate-200 leading-snug mt-0.5">${esc(l.desc)}</p>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="mt-3 pt-3 border-t border-white/15 text-[12px] text-slate-200">
              <strong class="text-bcs-yellow">Global &amp; Local Alliances:</strong> Odoo &middot; Oracle &middot; IDEMIA &middot; Advancing with Ethio telecom
            </div>
          </div>

          <div class="rounded-xl bg-bcs-yellow text-[#0B1F2C] px-5 py-3.5 font-display text-[13.5px] font-extrabold leading-snug shadow-sm">
            "${esc(s.valueBanner)}"
          </div>
        </div>
      </div>`
      );

    case "erp_ecosystem":
      return slideFrame(
        s,
        `
      <!-- Discovery Gateway -->
      <div class="flex flex-col items-center shrink-0">
        <div class="rounded-xl bg-white/10 border-2 border-bcs-yellow px-7 py-3 flex items-center gap-4 shadow-md">
          <span class="w-10 h-10 rounded-lg bg-bcs-yellow text-[#0B1F2C] grid place-items-center shrink-0">
            ${iconSvg(s.gateway.icon, "w-5 h-5", "#0B1F2C", 2.2)}
          </span>
          <div>
            <p class="font-display text-[15px] font-extrabold text-bcs-yellow uppercase tracking-wider leading-tight">${esc(s.gateway.title)}</p>
            <p class="text-[12.5px] text-slate-200 mt-0.5">${esc(s.gateway.sub)}</p>
          </div>
        </div>
        <svg class="w-[660px] h-[28px]" viewBox="0 0 660 28" fill="none" aria-hidden="true">
          <path d="M330 0 V12 H150 V24" stroke="#FFC000" stroke-width="2.5"/>
          <path d="M330 12 H510 V24" stroke="#7BAAC4" stroke-width="2.5"/>
          <polygon points="144,20 150,28 156,20" fill="#FFC000"/>
          <polygon points="504,20 510,28 516,20" fill="#7BAAC4"/>
        </svg>
      </div>

      <!-- Two Distinct Platform Showcases (No Comparison) -->
      <div class="grid grid-cols-2 gap-6 flex-1 min-h-0">
        ${s.platforms
          .map(
            (p) => `
          <div class="rounded-2xl ${
            p.highlight
              ? "bg-white text-[#0B1F2C] border-2 border-bcs-yellow shadow-xl"
              : "bg-white/[0.07] text-white border border-white/20 backdrop-blur-xs"
          } p-6 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-3 mb-3">
                <span class="inline-block rounded-full ${
                  p.highlight ? "bg-bcs-yellow text-[#0B1F2C]" : "bg-white/15 border border-white/25 text-bcs-yellow"
                } text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1">${esc(p.badge)}</span>
                <span class="w-11 h-11 rounded-xl ${
                  p.highlight ? "bg-[rgb(28,72,97)] text-bcs-yellow" : "bg-bcs-yellow/15 border border-bcs-yellow/40 text-bcs-yellow"
                } grid place-items-center shrink-0">
                  ${iconSvg(p.icon, "w-6 h-6", "#FFC000", 2)}
                </span>
              </div>
              <h3 class="font-display text-[25px] font-extrabold ${p.highlight ? "text-[#0B1F2C]" : "text-white"} leading-tight">${esc(p.name)}</h3>
              <p class="text-[14px] font-bold ${p.highlight ? "text-bcs-blue" : "text-bcs-yellow"} mt-1.5 pb-3.5 border-b ${p.highlight ? "border-slate-200" : "border-white/15"}">${esc(p.audience)}</p>
              <div class="mt-4 space-y-3">
                ${p.points
                  .map(
                    (pt) => `
                  <div class="flex items-center gap-3 text-[13.8px] ${p.highlight ? "text-slate-700" : "text-slate-100"} leading-snug">
                    <span class="w-8 h-8 rounded-lg ${
                      p.highlight ? "bg-bcs-cream text-[#0B1F2C] border border-bcs-yellow/60" : "bg-white/10 text-bcs-yellow"
                    } grid place-items-center shrink-0">
                      ${iconSvg(pt.icon, "w-4 h-4", p.highlight ? "#1D4860" : "#FFC000", 2)}
                    </span>
                    <span>${esc(pt.text)}</span>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>`
          )
          .join("")}
      </div>`
      );

    case "odoo_ethiopia":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">
        <!-- Left 4 Cols: Dark Navy Odoo Stat Tower -->
        <div class="col-span-4 rounded-2xl bg-gradient-to-b from-[#0B1F2C] to-[#1C4861] text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
          <div>
            <span class="inline-block rounded-full bg-bcs-yellow text-[#0B1F2C] text-[10.5px] font-extrabold uppercase tracking-wider px-3 py-1 mb-3">Official Odoo Partner</span>
            <h3 class="font-display text-[20px] font-extrabold text-white leading-snug">Built for Mid to Large Ethiopian Enterprises</h3>
            <p class="text-[12.8px] text-slate-300 leading-relaxed mt-2">Enterprise capability matched to Ethiopian system investment budgets — from factories to nationwide distributors.</p>
          </div>
          <div class="space-y-2.5 my-2">
            ${s.stats
              .map(
                (st) => `
              <div class="rounded-xl bg-white/10 border border-white/15 px-4 py-2.5 flex items-center gap-3.5">
                <span class="w-9 h-9 rounded-lg bg-bcs-yellow text-[#0B1F2C] grid place-items-center shrink-0">
                  ${iconSvg(st.icon, "w-5 h-5", "#0B1F2C", 2.1)}
                </span>
                <div>
                  <b class="block font-display text-[20px] font-extrabold text-bcs-yellow leading-none">${esc(st.value)}</b>
                  <span class="block text-[11.5px] text-slate-200 mt-0.5">${esc(st.label)}</span>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <!-- Right 8 Cols: Tight 2x5 Icon-Led Advantage Matrix -->
        <div class="col-span-8 grid grid-cols-2 grid-rows-5 gap-3 min-h-0">
          ${s.advantages
            .map((a) => {
              const special = a.num === "05" || a.num === "06";
              return `
            <div class="rounded-xl ${
              special ? "bg-bcs-cream/75 border-2 border-bcs-yellow" : "bg-white border border-slate-200"
            } px-4 py-2.5 flex items-center gap-3 shadow-xs">
              <span class="w-9 h-9 rounded-lg ${
                special ? "bg-bcs-yellow text-[#0B1F2C]" : "bg-[#0F2B3B] text-bcs-yellow"
              } grid place-items-center shrink-0">
                ${iconSvg(a.icon, "w-4.5 h-4.5", special ? "#0B1F2C" : "#FFC000", 2.1)}
              </span>
              <div class="min-w-0">
                <h4 class="font-display text-[13.5px] font-extrabold text-[#0B1F2C] leading-tight"><span class="text-bcs-gold mr-1">${esc(a.num)}.</span>${esc(a.title)}</h4>
                <p class="text-[12px] text-slate-600 leading-snug mt-0.5">${esc(a.desc)}</p>
              </div>
            </div>`;
            })
            .join("")}
        </div>
      </div>`
      );

    case "odoo_flow":
      return slideFrame(
        s,
        `
      <!-- Upper 60%: Connected 6-Domain Business Flow with Directional Arrows -->
      <div class="flex flex-col gap-2.5 flex-1 min-h-0">
        <div class="flex items-center justify-between">
          <p class="text-[11.5px] font-extrabold uppercase tracking-wider text-bcs-gold">Six Connected Core Module Domains (End-to-End Flow)</p>
          <span class="text-[11.5px] font-semibold text-bcs-blue">Custom Modules &middot; Banking Integration &middot; ALM Release Control</span>
        </div>

        <div class="grid grid-cols-3 gap-x-6 gap-y-3.5 flex-1 relative">
          ${s.domains
            .map((d, idx) => {
              const showRightArrow = idx % 3 !== 2;
              return `
            <div class="relative rounded-xl bg-white border border-slate-200 border-t-4 border-t-bcs-blue p-4 flex flex-col justify-center shadow-xs">
              <div class="flex items-center gap-3 mb-2">
                <span class="w-10 h-10 rounded-xl bg-[#0F2B3B] text-bcs-yellow grid place-items-center shrink-0">
                  ${iconSvg(d.icon, "w-5 h-5", "#FFC000", 2)}
                </span>
                <div class="min-w-0">
                  <span class="block text-[10px] font-extrabold uppercase tracking-wider text-bcs-gold">Domain ${esc(d.code)}</span>
                  <h4 class="font-display text-[15px] font-extrabold text-[#0B1F2C] leading-tight">${esc(d.title)}</h4>
                </div>
              </div>
              <p class="text-[12.8px] text-slate-600 leading-snug">${esc(d.items)}</p>
              ${
                showRightArrow
                  ? `<div class="absolute -right-5 top-1/2 -translate-y-1/2 w-5 h-5 grid place-items-center text-bcs-yellow z-10">${iconSvg("chevron-right", "w-5 h-5", "#D9A300", 3)}</div>`
                  : ""
              }
            </div>`;
            })
            .join("")}
        </div>
      </div>

      <!-- Lower 38%: Full-Width Dark Navy 5-Sector Industry Band (Zero Dead Gap) -->
      <div class="rounded-2xl bg-[#0F2B3B] text-white p-4 border-t-4 border-bcs-yellow shrink-0 shadow-md">
        <div class="flex items-center justify-between mb-3">
          <p class="text-[11px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow">Target Ethiopian Industries &amp; Enterprises</p>
          <span class="text-[11px] font-semibold text-slate-300">Mid to Large Enterprises Including Factories</span>
        </div>
        <div class="grid grid-cols-5 gap-3">
          ${s.industries
            .map(
              (ind, i) => `
            <div class="rounded-xl ${
              i === 0 ? "bg-bcs-yellow text-[#0B1F2C]" : "bg-white/[0.08] border border-white/15 text-white"
            } p-3.5 flex flex-col gap-1.5">
              <div class="flex items-center gap-2">
                <span class="w-7 h-7 rounded-lg ${i === 0 ? "bg-[#0B1F2C] text-bcs-yellow" : "bg-bcs-yellow/20 text-bcs-yellow"} grid place-items-center shrink-0">
                  ${iconSvg(ind.icon, "w-4 h-4", "#FFC000", 2.1)}
                </span>
                <h5 class="font-display text-[13px] font-extrabold leading-tight">${esc(ind.name)}</h5>
              </div>
              <p class="text-[11.8px] ${i === 0 ? "text-[#0F2B3B] font-medium" : "text-slate-200"} leading-snug">${esc(ind.sub)}</p>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      );

    case "oracle":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">
        <!-- Left 7 Cols: Tightly Packed 6 Rich Module Cards + 6 Sector Pills (ZERO EMPTY HOLE) -->
        <div class="col-span-7 flex flex-col gap-3.5 min-h-0">
          <div class="flex-1 flex flex-col gap-2 min-h-0">
            <p class="text-[11px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow">Core Oracle EBS &amp; Cloud Modules</p>
            <div class="grid grid-cols-2 grid-rows-3 gap-2.5 flex-1 min-h-0">
              ${s.stack
                .map(
                  (st) => `
                <div class="rounded-xl bg-white/[0.08] border border-white/15 border-l-4 border-l-bcs-yellow px-3.5 py-2.5 flex items-start gap-3">
                  <span class="w-8 h-8 rounded-lg bg-bcs-yellow/15 border border-bcs-yellow/40 text-bcs-yellow grid place-items-center shrink-0 mt-0.5">
                    ${iconSvg(st.icon, "w-4.5 h-4.5", "#FFC000", 2)}
                  </span>
                  <div class="min-w-0">
                    <h4 class="font-display text-[13.5px] font-bold text-white leading-tight">${esc(st.title)}</h4>
                    <p class="text-[11.8px] text-slate-300 leading-snug mt-0.5">${esc(st.desc)}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="shrink-0">
            <p class="text-[11px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow mb-2">Target Enterprise Sectors</p>
            <div class="grid grid-cols-2 gap-2">
              ${s.sectors
                .map(
                  (sec) => `
                <div class="rounded-lg bg-white text-[#0B1F2C] px-3 py-2 flex items-center gap-2.5 shadow-xs">
                  <span class="w-6 h-6 rounded-md bg-bcs-blue text-bcs-yellow grid place-items-center shrink-0">
                    ${iconSvg(sec.icon, "w-3.5 h-3.5", "#FFC000", 2.1)}
                  </span>
                  <span class="text-[12px] font-bold leading-tight">${esc(sec.name)}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>

        <!-- Right 5 Cols: Real Vector World-Map 24/7 Global Support Network -->
        <div class="col-span-5 rounded-2xl bg-[#091A25]/90 border border-bcs-yellow/50 p-5 flex flex-col justify-between shadow-lg">
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow">Oracle Partner Network</p>
              <h3 class="font-display text-[21px] font-extrabold text-white mt-0.5 leading-tight">24/7 Global Support</h3>
            </div>
            <div class="rounded-xl bg-bcs-yellow text-[#0B1F2C] px-3.5 py-2 text-center shrink-0">
              <b class="block font-display text-[20px] font-extrabold leading-none">24</b>
              <span class="block text-[9.5px] font-extrabold uppercase tracking-wider mt-0.5">Languages</span>
            </div>
          </div>

          <div class="my-1 rounded-xl bg-[#0F2B3B]/80 border border-white/10 p-2 flex items-center justify-center">
            ${worldMapSvg({ width: 440, height: 225, labels: true })}
          </div>

          <div class="grid grid-cols-4 gap-1.5">
            ${s.supportCenters
              .map(
                (c) => `
              <div class="rounded-lg bg-white/[0.07] border border-white/15 px-2 py-1.5 text-center">
                <b class="block text-[11px] font-bold text-white leading-tight">${esc(c.city)}</b>
                <span class="block text-[9.5px] text-bcs-yellow">${esc(c.region)}</span>
              </div>`
              )
              .join("")}
          </div>

          <p class="text-[12px] text-slate-200 leading-snug pt-2.5 border-t border-white/15">${esc(s.integrationNote)}</p>
        </div>
      </div>`
      );

    case "approach":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">
        <!-- Left 5 Cols: Dark Navy "3 A's" Pillar Panel -->
        <div class="col-span-5 rounded-2xl bg-gradient-to-b from-[#0F2B3B] to-[#1C4861] text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
          <div>
            <p class="text-[11px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow mb-1">Delivery Foundation (OUM + PMI)</p>
            <h3 class="font-display text-[20px] font-extrabold text-white mb-3">The Three Pillars ("The 3 A's")</h3>
            <div class="space-y-3">
              ${s.threeAs
                .map(
                  (a) => `
                <div class="rounded-xl bg-white/[0.08] border border-white/15 p-3.5 flex items-start gap-3.5">
                  <span class="w-10 h-10 rounded-xl bg-bcs-yellow text-[#0B1F2C] grid place-items-center shrink-0">
                    ${iconSvg(a.icon, "w-5 h-5", "#0B1F2C", 2.2)}
                  </span>
                  <div>
                    <h4 class="font-display text-[15px] font-extrabold text-bcs-yellow leading-tight">${esc(a.num)}. ${esc(a.title)}</h4>
                    <p class="text-[12.8px] text-slate-200 leading-snug mt-1">${esc(a.desc)}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div class="rounded-xl bg-white/10 border border-white/15 px-4 py-2.5 text-[12px] text-slate-100 flex items-center justify-between">
            <span class="font-bold text-bcs-yellow">Rollout Modes:</span>
            <span>Phased / Wave &nbsp;&bull;&nbsp; Big-Bang</span>
          </div>
        </div>

        <!-- Right 7 Cols: Hierarchical Two-Tier Org Chart + PMI Controls -->
        <div class="col-span-7 flex flex-col justify-between gap-3.5 min-h-0">
          <div class="flex-1 flex flex-col gap-2.5 min-h-0">
            <p class="text-[11.5px] font-extrabold uppercase tracking-wider text-bcs-gold">Two-Tier Joint Governance &amp; Organization Hierarchy</p>
            <div class="flex-1 flex flex-col justify-between gap-2">
              ${s.governance
                .map(
                  (g, i) => `
                <div class="rounded-xl bg-white border ${i === 0 ? "border-bcs-yellow border-2 bg-bcs-cream/30" : "border-slate-200"} px-4 py-3 grid grid-cols-12 gap-3 items-center shadow-xs">
                  <div class="col-span-4">
                    <span class="block text-[9.5px] font-extrabold uppercase tracking-wider text-bcs-gold">${esc(g.tier)}</span>
                    <span class="block font-display text-[14px] font-extrabold text-[#0B1F2C] leading-tight">${esc(g.level)}</span>
                  </div>
                  <div class="col-span-4 border-l border-slate-200 pl-3">
                    <span class="block text-[9.5px] font-extrabold uppercase tracking-wider text-bcs-blue">BCS Side</span>
                    <span class="block text-[12.5px] text-slate-700 leading-snug">${esc(g.bcs)}</span>
                  </div>
                  <div class="col-span-4 border-l border-slate-200 pl-3">
                    <span class="block text-[9.5px] font-extrabold uppercase tracking-wider text-bcs-blue">Client Side</span>
                    <span class="block text-[12.5px] text-slate-700 leading-snug">${esc(g.client)}</span>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3 shrink-0">
            ${s.controls
              .map(
                (c) => `
              <div class="rounded-xl bg-white border border-slate-200 border-l-4 border-l-bcs-yellow px-3.5 py-2.5 flex items-center gap-3 shadow-xs">
                <span class="w-8 h-8 rounded-lg bg-bcs-blue/10 text-bcs-blue grid place-items-center shrink-0">
                  ${iconSvg(c.icon, "w-4 h-4", "#1D4860", 2.1)}
                </span>
                <span class="text-[12.8px] font-bold text-[#0B1F2C] leading-tight">${esc(c.label)}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>`
      );

    case "methodology":
      return slideFrame(
        s,
        `
      <!-- Interlocked 5-Chevron Stage-Gate Banner -->
      <div class="shrink-0">
        <svg viewBox="0 0 1200 76" class="w-full h-auto" aria-label="Five-Phase Stage-Gate Chevron Pipeline">
          ${s.phases
            .map((p, i) => {
              const x = i * 240;
              const fill = i % 2 === 0 ? "#1C4861" : "#0F2B3B";
              const pts =
                i === 0
                  ? `${x},4 ${x + 216},4 ${x + 236},38 ${x + 216},72 ${x},72`
                  : `${x},4 ${x + 216},4 ${x + 236},38 ${x + 216},72 ${x},72 ${x + 20},38`;
              return `
              <polygon points="${pts}" fill="${fill}" stroke="#FFFFFF" stroke-width="2"/>
              <circle cx="${x + 42}" cy="38" r="15" fill="#FFC000"/>
              <text x="${x + 42}" y="43" text-anchor="middle" fill="#0B1F2C" font-size="14" font-weight="800" font-family="Plus Jakarta Sans,Inter,sans-serif">${p.num}</text>
              <text x="${x + 68}" y="35" fill="#FFFFFF" font-size="14" font-weight="800" font-family="Plus Jakarta Sans,Inter,sans-serif">${esc(p.name)}</text>
              <text x="${x + 68}" y="52" fill="#FFC000" font-size="11" font-weight="700" font-family="Inter,sans-serif">${esc(p.gate)}</text>`;
            })
            .join("")}
        </svg>
      </div>

      <!-- Full-Density 5-Column Phase Cards (Objective + Key Activities + Deliverable Chips — ZERO VOID) -->
      <div class="grid grid-cols-5 gap-3 flex-1 min-h-0">
        ${s.phases
          .map(
            (p) => `
          <div class="rounded-xl bg-white border border-slate-200 p-3.5 flex flex-col justify-between shadow-xs">
            <div>
              <div class="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-200">
                <span class="rounded-md bg-bcs-yellow text-[#0B1F2C] text-[10.5px] font-extrabold uppercase tracking-wide px-2.5 py-1">${esc(p.gate)}</span>
                <span class="w-7 h-7 rounded-lg bg-bcs-blue/10 text-bcs-blue grid place-items-center shrink-0">
                  ${iconSvg(p.icon, "w-4 h-4", "#1D4860", 2.1)}
                </span>
              </div>
              <p class="text-[12.2px] font-semibold text-[#0B1F2C] leading-snug mb-3">${esc(p.objective)}</p>

              <p class="text-[9.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-1.5">Key Activities</p>
              <ul class="space-y-1.5">
                ${p.activities
                  .map(
                    (act) => `
                  <li class="flex items-start gap-2 text-[11.8px] text-slate-600 leading-snug">
                    <span class="w-1.5 h-1.5 rounded-full bg-bcs-yellow mt-1.5 shrink-0"></span>
                    <span>${esc(act)}</span>
                  </li>`
                  )
                  .join("")}
              </ul>
            </div>

            <div class="pt-2.5 mt-2 border-t border-slate-200">
              <p class="text-[9.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-1.5">Gate Deliverables</p>
              <div class="flex flex-col gap-1.5">
                ${p.deliverables
                  .map(
                    (dl) => `<span class="rounded-md bg-[#F4F7FA] border border-slate-200 border-l-3 border-l-bcs-blue px-2.5 py-1 text-[11px] font-bold text-[#0B1F2C] leading-tight">${esc(dl)}</span>`
                  )
                  .join("")}
              </div>
            </div>
          </div>`
          )
          .join("")}
      </div>`
      );

    case "banking":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-2 grid-rows-2 gap-4 flex-1 min-h-0 relative">
        ${s.quadrants
          .map(
            (q, i) => `
          <div class="rounded-2xl ${
            i === 0 || i === 3
              ? "bg-white border border-slate-200 border-t-4 border-t-bcs-blue text-[#0B1F2C]"
              : "bg-gradient-to-br from-[#0F2B3B] to-[#1C4861] text-white border-t-4 border-t-bcs-yellow"
          } p-5 flex flex-col justify-center shadow-sm">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3.5">
                <div class="flex items-center gap-3">
                  <span class="w-11 h-11 rounded-xl ${
                    i === 0 || i === 3 ? "bg-[#0F2B3B] text-bcs-yellow" : "bg-bcs-yellow text-[#0B1F2C]"
                  } grid place-items-center shrink-0">
                    ${iconSvg(q.icon, "w-5 h-5", i === 0 || i === 3 ? "#FFC000" : "#0B1F2C", 2.1)}
                  </span>
                  <div>
                    <span class="block text-[10px] font-extrabold uppercase tracking-wider ${
                      i === 0 || i === 3 ? "text-bcs-gold" : "text-bcs-yellow"
                    }">Pillar ${esc(q.num)}</span>
                    <h3 class="font-display text-[17.5px] font-extrabold leading-tight">${esc(q.title)}</h3>
                  </div>
                </div>
                <span class="rounded-full ${
                  i === 0 || i === 3
                    ? "bg-bcs-cream border border-bcs-yellow text-[#0B1F2C]"
                    : "bg-white/10 border border-white/25 text-bcs-yellow"
                } px-3 py-1 text-[10.5px] font-bold shrink-0">${esc(q.badge)}</span>
              </div>
              <ul class="space-y-2.5 mt-2">
                ${q.points
                  .map(
                    (pt) => `
                  <li class="flex items-start gap-2.5 text-[14px] ${
                    i === 0 || i === 3 ? "text-slate-700" : "text-slate-100"
                  } leading-snug">
                    <span class="w-2 h-2 rounded-full bg-bcs-yellow mt-1.5 shrink-0"></span>
                    <span>${esc(pt)}</span>
                  </li>`
                  )
                  .join("")}
              </ul>
            </div>
          </div>`
          )
          .join("")}
      </div>`
      );

    case "partners":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">
        <!-- Left 4 Cols: Dark Navy Hub-and-Spoke Partner Constellation -->
        <div class="col-span-4 rounded-2xl bg-gradient-to-b from-[#0B1F2C] to-[#1C4861] text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between items-center shadow-md">
          <div class="w-full text-left">
            <span class="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow">BCS Ecosystem Hub</span>
            <h3 class="font-display text-[19px] font-extrabold text-white mt-0.5">6 Global Leaders</h3>
          </div>
          <svg viewBox="0 0 340 320" class="w-full max-w-[320px] h-auto" aria-label="BCS 6-Partner Constellation">
            <circle cx="170" cy="160" r="124" fill="none" stroke="#FFC000" stroke-opacity="0.28" stroke-width="1.5" stroke-dasharray="5 5"/>
            ${[
              [170, 36, "Odoo", true],
              [278, 98, "Oracle", false],
              [278, 222, "IDEMIA", false],
              [170, 284, "ACI", false],
              [62, 222, "Evolis", false],
              [62, 98, "Mobility", false],
            ]
              .map(
                ([x, y, name, hi]) => `
              <line x1="170" y1="160" x2="${x}" y2="${y}" stroke="${hi ? "#FFC000" : "#5A95B5"}" stroke-width="${hi ? 3 : 1.8}"/>
              <circle cx="${x}" cy="${y}" r="33" fill="${hi ? "#FFC000" : "#0F2B3B"}" stroke="${hi ? "#FFFFFF" : "#FFC000"}" stroke-width="2"/>
              <text x="${x}" y="${y + 4}" text-anchor="middle" fill="${hi ? "#0B1F2C" : "#FFFFFF"}" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans,Inter,sans-serif">${name}</text>`
              )
              .join("")}
            <circle cx="170" cy="160" r="48" fill="#1C4861" stroke="#FFC000" stroke-width="3.5"/>
            <text x="170" y="157" text-anchor="middle" fill="#FFC000" font-size="17" font-weight="800" font-family="Plus Jakarta Sans,Inter,sans-serif">BCS</text>
            <text x="170" y="174" text-anchor="middle" fill="#DCE9F0" font-size="9.5" font-weight="700" font-family="Inter,sans-serif">LOCAL DELIVERY</text>
          </svg>
          <p class="text-[11.5px] text-slate-300 text-center leading-snug">Localized implementation, training &amp; 1st/2nd-line technical support across East Africa.</p>
        </div>

        <!-- Right 8 Cols: 6 Rich Partner Cards (2x3) -->
        <div class="col-span-8 grid grid-cols-2 grid-rows-3 gap-3.5 min-h-0">
          ${s.partners
            .map(
              (p) => `
            <div class="rounded-xl ${
              p.highlight ? "bg-bcs-cream/70 border-2 border-bcs-yellow" : "bg-white border border-slate-200 border-t-4 border-t-bcs-blue"
            } p-4 flex flex-col justify-between shadow-xs">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <div class="flex items-center gap-2.5">
                    <span class="w-8 h-8 rounded-lg ${p.highlight ? "bg-bcs-yellow text-[#0B1F2C]" : "bg-[#0F2B3B] text-bcs-yellow"} grid place-items-center shrink-0">
                      ${iconSvg(p.icon, "w-4.5 h-4.5", p.highlight ? "#0B1F2C" : "#FFC000", 2.1)}
                    </span>
                    <h4 class="font-display text-[16px] font-extrabold text-[#0B1F2C]">${esc(p.name)}</h4>
                  </div>
                  <span class="rounded-full ${
                    p.highlight ? "bg-bcs-yellow text-[#0B1F2C]" : "bg-bcs-blue text-bcs-yellow"
                  } text-[10px] font-extrabold px-2.5 py-0.5">${esc(p.status)}</span>
                </div>
                <p class="text-[12.8px] text-slate-600 leading-snug">${esc(p.desc)}</p>
              </div>
              <p class="text-[11.5px] font-extrabold text-bcs-blue pt-2 mt-1.5 border-t border-slate-200/80">${esc(p.metric)}</p>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      );

    case "track_record":
      return slideFrame(
        s,
        `
      <!-- Top 4-Metric Proof Strip -->
      <div class="grid grid-cols-4 gap-3.5 shrink-0">
        ${s.proofStats
          .map(
            (st) => `
          <div class="rounded-xl bg-white/[0.08] border border-white/15 border-b-3 border-b-bcs-yellow px-4 py-2.5 flex items-center gap-3">
            <b class="font-display text-[26px] font-extrabold text-bcs-yellow leading-none">${esc(st.value)}</b>
            <span class="text-[12px] font-semibold text-slate-200 leading-tight">${esc(st.label)}</span>
          </div>`
          )
          .join("")}
      </div>

      <!-- Main 2-Zone Proof Board -->
      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">
        <div class="col-span-7 flex flex-col gap-2 min-h-0">
          <p class="text-[11px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow">Enterprise ERP Implementations &amp; Advisory</p>
          <div class="grid grid-cols-2 grid-rows-3 gap-2.5 flex-1 min-h-0">
            ${s.erpClients
              .map(
                (c) => `
              <div class="rounded-xl bg-white text-[#0B1F2C] p-3.5 flex flex-col justify-center gap-2 shadow-sm">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="w-7 h-7 rounded-lg bg-[#0F2B3B] text-bcs-yellow grid place-items-center shrink-0">
                      ${iconSvg(c.icon, "w-4 h-4", "#FFC000", 2.1)}
                    </span>
                    <h4 class="font-display text-[14px] font-extrabold text-[#0B1F2C] truncate">${esc(c.name)}</h4>
                  </div>
                  <span class="rounded-full bg-bcs-blue/10 text-bcs-blue text-[9.5px] font-extrabold px-2 py-0.5 shrink-0">${esc(c.sector)}</span>
                </div>
                <p class="text-[12.5px] text-slate-600 leading-snug">${esc(c.scope)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="col-span-5 flex flex-col gap-3 min-h-0">
          <div>
            <p class="text-[11px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow mb-2">Public Sector IFMIS &amp; Institutions</p>
            <div class="space-y-2">
              ${s.publicSector
                .map(
                  (ps) => `
                <div class="rounded-xl bg-bcs-yellow text-[#0B1F2C] px-4 py-2.5 shadow-sm">
                  <h4 class="font-display text-[13.5px] font-extrabold leading-tight">${esc(ps.title)}</h4>
                  <p class="text-[12px] text-[#0F2B3B] font-medium leading-snug mt-0.5">${esc(ps.desc)}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="flex-1 rounded-xl bg-white/[0.08] border border-white/15 border-l-4 border-l-bcs-yellow p-4 flex flex-col justify-between">
            <p class="text-[11px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow mb-1.5">Banking &amp; Digital Payment Milestones</p>
            <ul class="space-y-2 flex-1 flex flex-col justify-center">
              ${s.bankingMilestones
                .map(
                  (m) => `
                <li class="flex items-start gap-2.5 text-[12.5px] text-slate-100 leading-snug">
                  <span class="mt-0.5 shrink-0">${iconSvg("check-circle-2", "w-4 h-4", "#FFC000", 2.2)}</span>
                  <span>${esc(m)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      </div>`
      );

    case "contact":
      return `
<div class="slide-shell relative overflow-hidden rounded-2xl shadow-2xl">
  <section class="deck-slide w-[1280px] h-[720px] origin-top-left bg-gradient-to-br from-[#081722] via-[#0F2B3B] to-[#1B465E] text-white flex flex-col justify-between overflow-hidden relative" data-slide="15" aria-label="Slide 15: Contact BCS">
    <div class="hero-grid-pattern absolute inset-0 pointer-events-none"></div>

    <div class="relative h-[82px] bg-[rgb(28,72,97)] border-b-2 border-bcs-yellow px-11 flex items-center justify-between shrink-0">
      <img src="${BRAND.logoRel}" alt="${esc(BRAND.brandName)}" class="h-12 w-auto">
      <span class="rounded-full border border-bcs-yellow/60 bg-bcs-yellow/10 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow">15 / 15 &middot; Contact BCS</span>
    </div>

    <div class="relative flex-1 px-11 py-7 flex flex-col justify-center">
      <p class="text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-bcs-yellow mb-2">${esc(s.kicker)}</p>
      <h2 class="font-display text-[38px] font-extrabold text-white tracking-tight leading-tight">${esc(s.title)}</h2>
      <p class="text-[16px] text-slate-200 mt-2 mb-7 max-w-[780px]">${esc(s.lead)}</p>

      <div class="grid grid-cols-2 gap-6">
        <div class="rounded-2xl bg-white text-[#0B1F2C] p-7 border-t-[5px] border-bcs-yellow shadow-xl flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="font-display text-[21px] font-extrabold text-[#0B1F2C]">${esc(s.contactPerson.heading)}</h3>
                <p class="text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">${esc(s.contactPerson.sub)}</p>
              </div>
              <span class="w-12 h-12 rounded-xl bg-[#0F2B3B] text-bcs-yellow grid place-items-center shrink-0">
                ${iconSvg("users", "w-6 h-6", "#FFC000", 2)}
              </span>
            </div>
            <p class="text-[19px] mb-5 pb-4 border-b border-slate-200"><strong class="font-extrabold text-[#0B1F2C]">${esc(s.contactPerson.name)}</strong>, <span class="text-slate-600">${esc(s.contactPerson.role)}</span></p>
            <div class="space-y-3.5 text-[15px]">
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 rounded-lg bg-bcs-cream border border-bcs-yellow/60 text-bcs-blue grid place-items-center shrink-0">${iconSvg("phone", "w-4.5 h-4.5", "#1D4860", 2.1)}</span>
                <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Phone</span><a href="tel:+251921001155" class="font-bold text-bcs-blue hover:underline">${esc(s.contactPerson.phone)}</a></div>
              </div>
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 rounded-lg bg-bcs-cream border border-bcs-yellow/60 text-bcs-blue grid place-items-center shrink-0">${iconSvg("mail", "w-4.5 h-4.5", "#1D4860", 2.1)}</span>
                <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Email</span><a href="mailto:${esc(s.contactPerson.email)}" class="font-bold text-bcs-blue hover:underline">${esc(s.contactPerson.email)}</a></div>
              </div>
            </div>
          </div>
        </div>

        <div class="rounded-2xl bg-white text-[#0B1F2C] p-7 border-t-[5px] border-bcs-blue shadow-xl flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-5">
              <div>
                <h3 class="font-display text-[21px] font-extrabold text-[#0B1F2C]">${esc(s.companyContact.heading)}</h3>
                <p class="text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Ethiopia &amp; Dubai Offices</p>
              </div>
              <span class="w-12 h-12 rounded-xl bg-bcs-blue text-bcs-yellow grid place-items-center shrink-0">
                ${iconSvg("globe", "w-6 h-6", "#FFC000", 2)}
              </span>
            </div>
            <div class="grid grid-cols-2 gap-4 text-[14.5px]">
              <div class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-lg bg-bcs-bg text-bcs-blue grid place-items-center shrink-0">${iconSvg("mail", "w-4 h-4", "#1D4860", 2.1)}</span>
                <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Email</span><a href="mailto:${esc(s.companyContact.email)}" class="font-bold text-bcs-blue hover:underline">${esc(s.companyContact.email)}</a></div>
              </div>
              <div class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-lg bg-bcs-bg text-bcs-blue grid place-items-center shrink-0">${iconSvg("globe", "w-4 h-4", "#1D4860", 2.1)}</span>
                <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Website</span><a href="${esc(s.companyContact.website)}" target="_blank" rel="noopener noreferrer" class="font-bold text-bcs-blue hover:underline">${esc(s.companyContact.website)}</a></div>
              </div>
              <div class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-lg bg-bcs-bg text-bcs-blue grid place-items-center shrink-0">${iconSvg("map-pin", "w-4 h-4", "#1D4860", 2.1)}</span>
                <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Ethiopia</span><a href="tel:+251928592222" class="font-bold text-bcs-blue hover:underline">${esc(s.companyContact.ethiopia)}</a></div>
              </div>
              <div class="flex items-center gap-2.5">
                <span class="w-8 h-8 rounded-lg bg-bcs-bg text-bcs-blue grid place-items-center shrink-0">${iconSvg("map-pin", "w-4 h-4", "#1D4860", 2.1)}</span>
                <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Dubai</span><a href="tel:+971567245699" class="font-bold text-bcs-blue hover:underline">${esc(s.companyContact.dubai)}</a></div>
              </div>
            </div>
          </div>
          <div class="mt-5 pt-4 border-t border-slate-200 rounded-xl bg-bcs-cream/70 border border-bcs-yellow/70 px-4 py-3 text-[13.5px] font-semibold text-[#0B1F2C]">
            For more details and other solutions, visit <a href="${esc(s.companyContact.website)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-bcs-blue underline">${esc(s.companyContact.website)}</a>
          </div>
        </div>
      </div>
    </div>

    <div class="relative h-[54px] bg-[rgb(28,72,97)] border-t-2 border-bcs-yellow px-11 flex items-center justify-between text-xs text-slate-200 shrink-0">
      <span>${esc(s.copyright)}</span>
      <span class="font-bold text-bcs-yellow">${esc(BRAND.website)}</span>
    </div>
  </section>
</div>`;
  }
};

const gridCards = SLIDES.map(
  (s, idx) => `
  <button type="button" data-jump-slide="${idx}" class="text-left rounded-xl border border-slate-200 bg-white p-3.5 hover:border-bcs-yellow hover:shadow-sm transition-all cursor-pointer flex items-start gap-3">
    <span class="w-8 h-8 rounded-lg ${s.theme === "dark" ? "bg-[#0B1F2C] text-bcs-yellow" : "bg-bcs-blue text-bcs-yellow"} font-extrabold text-xs grid place-items-center shrink-0">${String(s.id).padStart(2, "0")}</span>
    <span class="min-w-0">
      <span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold truncate">${esc(s.kicker)}</span>
      <span class="block text-xs font-bold text-bcs-navy leading-snug mt-0.5 line-clamp-2">${esc(s.title)}</span>
    </span>
  </button>`
).join("");

const htmlOut = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Executive Presentation Deck | ${esc(BRAND.brandName)}</title>
  <meta name="description" content="15-slide executive presentation deck for BCS | Banking and Corporate Services — Enterprise ERP Solutions (Odoo & Oracle).">
  <link rel="icon" href="${BRAND.logoRel}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
  <style>
    .font-display { font-family: "Plus Jakarta Sans", "Inter", "Segoe UI", system-ui, sans-serif; }
    @page { size: 13.333in 7.5in; margin: 0; }
    @page :first { margin: 0; }
    body.deck-print-mode { background: #fff !important; padding: 0 !important; margin: 0 !important; }
    body.deck-print-mode #deck-hud, body.deck-print-mode #slide-grid-modal { display: none !important; }
    body.deck-print-mode #deck-stage { display: block !important; padding: 0 !important; gap: 0 !important; min-height: 0 !important; }
    body.deck-print-mode .slide-shell { width: 1280px !important; height: 720px !important; border-radius: 0 !important; box-shadow: none !important; break-after: page; page-break-after: always; }
    body.deck-print-mode .slide-shell:last-child { break-after: auto; page-break-after: auto; }
    body.deck-mobile-stack #deck-stage { flex-direction: column; justify-content: flex-start; padding: 16px 12px 96px; gap: 16px; }
    @media print {
      #deck-hud, #slide-grid-modal { display: none !important; }
      body { background: #fff !important; }
      #deck-stage { display: block !important; padding: 0 !important; }
      .slide-shell { display: block !important; width: 1280px !important; height: 720px !important; border-radius: 0 !important; box-shadow: none !important; break-after: page; }
      .deck-slide { display: flex !important; transform: none !important; }
    }
  </style>
</head>
<body class="bg-slate-950 text-white antialiased min-h-screen">

  <main id="deck-stage" class="min-h-screen w-full flex items-center justify-center p-4 pb-20">
    ${SLIDES.map(renderSlide).join("\n")}
  </main>

  <aside id="deck-hud" class="fixed bottom-3 inset-x-0 z-40 px-3 pointer-events-none no-print">
    <div class="max-w-5xl mx-auto pointer-events-auto rounded-2xl bg-[rgb(28,72,97)]/95 backdrop-blur-md border border-bcs-yellow/60 shadow-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <a href="./" class="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-semibold text-white transition-colors">
          <svg class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clip-rule="evenodd"/></svg>
          <span>Profile</span>
        </a>
        <button id="prev-slide" type="button" aria-label="Previous slide" class="rounded-lg bg-white/10 hover:bg-bcs-yellow hover:text-bcs-navy disabled:opacity-35 px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer">&larr;</button>
        <span id="slide-counter" class="text-xs font-extrabold text-bcs-yellow tabular-nums px-1.5">01 / ${String(SLIDES.length).padStart(2, "0")}</span>
        <button id="next-slide" type="button" aria-label="Next slide" class="rounded-lg bg-white/10 hover:bg-bcs-yellow hover:text-bcs-navy disabled:opacity-35 px-2.5 py-1.5 text-xs font-bold transition-colors cursor-pointer">&rarr;</button>
      </div>

      <div class="hidden sm:block flex-1 max-w-[200px] h-1.5 rounded-full bg-white/15 overflow-hidden">
        <div id="slide-progress" class="h-full bg-bcs-yellow transition-all duration-200" style="width: 6.6%"></div>
      </div>

      <div class="flex items-center gap-1.5 flex-wrap">
        <button id="toggle-grid" type="button" aria-expanded="false" aria-controls="slide-grid-modal" class="rounded-lg bg-white/10 hover:bg-white/20 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer">Slides (G)</button>
        <button id="toggle-fs" type="button" class="hidden md:inline-flex rounded-lg bg-white/10 hover:bg-white/20 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer">Fullscreen (F)</button>
        <a href="BCS-Company-Profile-Deck.pptx" download class="rounded-lg bg-bcs-yellow text-bcs-navy hover:bg-amber-300 px-3 py-1.5 text-xs font-extrabold transition-colors">PPTX</a>
        <a href="BCS-Company-Profile-Deck.pdf" download class="rounded-lg border border-bcs-yellow/70 text-bcs-yellow hover:bg-bcs-yellow hover:text-bcs-navy px-3 py-1.5 text-xs font-bold transition-colors">Deck PDF</a>
      </div>
    </div>
  </aside>

  <div id="slide-grid-modal" class="hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm p-4 sm:p-8 overflow-y-auto no-print" role="dialog" aria-modal="true" aria-label="All slides overview">
    <div class="max-w-5xl mx-auto rounded-2xl bg-bcs-bg text-bcs-navy p-6 shadow-2xl border border-slate-200">
      <div class="flex items-center justify-between pb-4 mb-5 border-b border-slate-200">
        <div>
          <p class="text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Slide Navigator</p>
          <h2 class="font-display text-xl font-extrabold text-bcs-navy">BCS Executive Presentation (${SLIDES.length} Slides)</h2>
        </div>
        <button id="close-grid" type="button" class="rounded-lg bg-bcs-navy text-white hover:bg-bcs-blue px-3.5 py-1.5 text-xs font-bold cursor-pointer">Close (Esc)</button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${gridCards}
      </div>
    </div>
  </div>

  <script src="assets/js/deck.js"></script>
</body>
</html>`;

fs.writeFileSync(path.join(root, "deck.html"), htmlOut, "utf-8");
console.log("ok deck.html", htmlOut.length);
