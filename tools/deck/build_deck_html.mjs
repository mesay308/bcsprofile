import fs from "node:fs";
import path from "node:path";
import { BRAND, SLIDES } from "./content.mjs";
import { iconSvg, worldMapSvg, africaHubSvg } from "./assets_kit.mjs";

const root = path.resolve(import.meta.dirname, "..", "..");
const ASSET_VER = "202604";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const slideFrame = (s, bodyHtml) => {
  const isDark = s.theme === "dark";
  const bgCls = isDark ? "bcs-slide-dark text-white" : "bcs-slide-light bcs-ink-navy";
  const hdrCls = isDark ? "bcs-hdr-dark" : "bg-white border-b border-slate-200";
  const kickerCls = isDark ? "text-bcs-yellow" : "text-bcs-gold";
  const titleCls = isDark ? "text-white" : "bcs-ink-navy";
  const leadCls = isDark ? "bcs-ink-on-dark" : "bcs-ink-body";

  return `
<div class="slide-shell relative overflow-hidden rounded-2xl shadow-2xl">
  <section class="deck-slide w-[1280px] h-[720px] origin-top-left ${bgCls} flex flex-col overflow-hidden relative" data-slide="${s.id}" aria-label="Slide ${s.id}: ${esc(s.title)}">
    ${isDark ? '<div class="hero-grid-pattern absolute inset-0 pointer-events-none opacity-70"></div>' : ""}
    <header class="relative h-[86px] px-11 flex items-center justify-between ${hdrCls} shrink-0">
      <div class="min-w-0 pr-6">
        <p class="text-[12px] font-extrabold uppercase tracking-[0.15em] ${kickerCls} leading-none mb-1.5">${esc(s.kicker)}</p>
        <h2 class="font-display text-[27px] font-extrabold ${titleCls} tracking-tight leading-tight truncate">${esc(s.title)}</h2>
      </div>
      <div class="shrink-0 rounded-lg bcs-brand-pill px-3.5 py-1.5 border border-bcs-yellow/70">
        <img src="${BRAND.logoRel}" alt="${esc(BRAND.brandName)}" class="h-8 w-auto block">
      </div>
    </header>
    <div class="relative flex-1 px-11 pt-4 pb-4 flex flex-col gap-3.5 overflow-hidden">
      ${s.lead ? `<p class="text-[15.5px] font-medium ${leadCls} leading-snug max-w-[1160px] shrink-0">${esc(s.lead)}</p>` : ""}
      ${bodyHtml}
    </div>
    <footer class="relative h-[38px] px-11 bcs-brand-bar text-slate-100 border-t-2 border-bcs-yellow flex items-center justify-between text-[12.5px] shrink-0">
      <span class="font-semibold">${esc(BRAND.legalName)} &middot; ${esc(BRAND.brandName)}</span>
      <span class="text-slate-200 font-medium">${esc(BRAND.website)}</span>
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
  <section class="deck-slide w-[1280px] h-[720px] origin-top-left bcs-slide-dark text-white flex flex-col justify-between overflow-hidden relative" data-slide="1" aria-label="Slide 1: Cover">
    <div class="hero-grid-pattern absolute inset-0 pointer-events-none"></div>

    <!-- Top Brand Band -->
    <div class="relative h-[84px] bcs-brand-bar border-b-2 border-bcs-yellow px-11 flex items-center justify-between shrink-0">
      <img src="${BRAND.logoRel}" alt="${esc(BRAND.brandName)}" class="h-12 w-auto">
      <div class="flex items-center gap-3">
        <span class="rounded-full bg-white/10 border border-white/25 px-4 py-1 text-[12px] font-bold uppercase tracking-[0.14em] text-slate-100">Ethiopia &amp; Africa</span>
        <span class="rounded-full border border-bcs-yellow/80 bg-bcs-yellow/15 px-4 py-1 text-[12px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow">Executive Deck &middot; ${esc(s.year)}</span>
      </div>
    </div>

    <!-- Asymmetric Editorial Center -->
    <div class="relative flex-1 px-11 grid grid-cols-12 gap-8 items-center">
      <div class="col-span-7 flex flex-col justify-center">
        <p class="inline-flex self-start items-center gap-2 rounded-full bg-white/10 border border-white/25 px-4 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-bcs-yellow mb-5">
          ${iconSvg("sparkles", "w-4 h-4", "#FFC000", 2.2)}
          <span>${esc(s.kicker)}</span>
        </p>
        <h1 class="font-display tracking-tight leading-[1.08]">
          <span class="block text-[48px] font-extrabold text-white">${esc(s.title)}</span>
          <span class="block text-[30px] font-bold text-bcs-yellow mt-2.5">${esc(s.subtitle)}</span>
        </h1>
        <div class="w-24 h-1.5 rounded-full bg-bcs-yellow my-6"></div>
        <p class="text-[18px] bcs-ink-on-dark leading-relaxed max-w-[660px]">${esc(s.tagline)}</p>
      </div>

      <div class="col-span-5 flex items-center justify-center">
        <div class="w-full rounded-2xl bcs-card-dark border border-white/20 p-5 relative overflow-hidden">
          <div class="flex items-center justify-between mb-2">
            <span class="text-[11.5px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow">Regional Footprint</span>
            <span class="text-[11.5px] font-semibold text-slate-200">Addis Ababa &middot; Dubai Hub</span>
          </div>
          <div class="flex justify-center">${africaHubSvg({ width: 390, height: 290 })}</div>
        </div>
      </div>
    </div>

    <!-- Bottom Elevated KPI Strip -->
    <div class="relative bcs-cover-footer border-t-2 border-bcs-yellow px-11 py-5 shrink-0">
      <div class="grid grid-cols-3 gap-5">
        ${s.kpis
          .map(
            (k) => `
          <div class="rounded-xl bcs-card-dark border border-white/20 border-l-4 border-l-bcs-yellow px-5 py-3.5 flex items-center gap-4">
            <span class="w-12 h-12 rounded-xl bg-bcs-yellow/15 border border-bcs-yellow/50 text-bcs-yellow grid place-items-center shrink-0">
              ${iconSvg(k.icon, "w-6 h-6", "#FFC000", 2.1)}
            </span>
            <div>
              <span class="block font-display text-[34px] font-extrabold text-white tracking-tight leading-none">${esc(k.value)}</span>
              <span class="block text-[14.5px] font-semibold text-slate-100 mt-1">${esc(k.label)}</span>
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
        <div class="col-span-5 rounded-2xl bcs-panel-dark text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
          <div class="flex items-center justify-between">
            <span class="text-[12px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow">BCS Executive Footprint</span>
            <span class="rounded-full bg-white/15 px-3 py-0.5 text-[11.5px] font-bold text-white">Ethiopia &amp; East Africa</span>
          </div>
          <div class="flex items-center justify-center my-1">
            ${africaHubSvg({ width: 320, height: 238 })}
          </div>
          <div class="grid grid-cols-3 gap-2.5 pt-3 border-t border-white/20">
            ${s.anchorStats
              .map(
                (st) => `
              <div class="rounded-xl bcs-card-dark border border-white/20 px-2.5 py-2.5 text-center">
                <b class="block font-display text-[21px] font-extrabold text-bcs-yellow leading-tight">${esc(st.value)}</b>
                <span class="block text-[12px] font-medium text-slate-100 leading-tight mt-1">${esc(st.label)}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <!-- Right 5 Icon-Led Capability Rows -->
        <div class="col-span-7 grid grid-rows-5 gap-2.5 min-h-0">
          ${s.spokes
            .map(
              (sp, i) => `
            <div class="rounded-xl bg-white border border-slate-200 border-l-4 border-l-bcs-yellow px-4 py-2 flex items-center gap-4 shadow-xs">
              <span class="w-11 h-11 rounded-xl bcs-icon-navy text-bcs-yellow grid place-items-center shrink-0">
                ${iconSvg(sp.icon, "w-5 h-5", "#FFC000", 2.1)}
              </span>
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span class="text-[12.5px] font-extrabold text-bcs-gold">0${i + 1}</span>
                  <h3 class="font-display text-[16.5px] font-extrabold bcs-ink-navy leading-tight">${esc(sp.title)}</h3>
                </div>
                <p class="text-[14px] bcs-ink-body leading-snug mt-0.5">${esc(sp.desc)}</p>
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
        <div class="col-span-4 rounded-2xl bcs-panel-dark text-white p-6 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
          <div>
            <span class="inline-block rounded-full bg-bcs-yellow bcs-ink-navy text-[11.5px] font-extrabold uppercase tracking-wider px-3.5 py-1 mb-3.5">Guiding Compass</span>
            <h3 class="font-display text-[25px] font-extrabold text-white leading-tight">Built on Excellence, Integrity &amp; Accountability</h3>
            <p class="text-[14.5px] bcs-ink-on-dark leading-relaxed mt-2.5">Our delivery philosophy triangulates People, Process, and Technology so every engagement produces lasting value.</p>
          </div>
          <svg viewBox="0 0 300 175" class="w-full h-auto my-1" aria-label="People Process Technology Triangle">
            <polygon points="150,18 265,154 35,154" fill="#1D4860" fill-opacity="0.65" stroke="#FFC000" stroke-width="2.4"/>
            <polygon points="150,58 214,132 86,132" fill="#FFC000" fill-opacity="0.2" stroke="#FFFFFF" stroke-width="1.3" stroke-opacity="0.7"/>
            <text x="150" y="114" text-anchor="middle" fill="#FFC000" font-size="13.5" font-weight="800" font-family="Plus Jakarta Sans,Inter,sans-serif">BCS VALUE</text>
            <rect x="92" y="4" width="116" height="28" rx="14" fill="#FFC000"/>
            <text x="150" y="22" text-anchor="middle" fill="#0B1F2C" font-size="12" font-weight="800" font-family="Inter,sans-serif">PEOPLE</text>
            <rect x="4" y="142" width="116" height="28" rx="14" fill="#FFFFFF"/>
            <text x="62" y="160" text-anchor="middle" fill="#0B1F2C" font-size="12" font-weight="800" font-family="Inter,sans-serif">PROCESS</text>
            <rect x="180" y="142" width="116" height="28" rx="14" fill="#FFFFFF"/>
            <text x="238" y="160" text-anchor="middle" fill="#0B1F2C" font-size="12" font-weight="800" font-family="Inter,sans-serif">TECHNOLOGY</text>
          </svg>
          <div class="rounded-xl bcs-card-dark border border-white/20 px-4 py-2.5 text-center text-[12.5px] font-extrabold tracking-wider text-bcs-yellow uppercase">
            ${esc(s.valuesStrip)}
          </div>
        </div>

        <!-- Right 3 Wide Executive Statement Cards -->
        <div class="col-span-8 grid grid-rows-3 gap-4 min-h-0">
          ${s.pillars
            .map(
              (p) => `
            <div class="rounded-2xl bg-white border border-slate-200 border-l-[6px] border-l-bcs-yellow px-6 py-5 flex items-center gap-5 shadow-xs">
              <div class="w-16 h-16 rounded-2xl bcs-brand-pill text-bcs-yellow grid place-items-center shrink-0 shadow-sm">
                ${iconSvg(p.icon, "w-8 h-8", "#FFC000", 2)}
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-2.5 mb-1.5">
                  <span class="rounded-md bg-bcs-cream border border-bcs-yellow px-2.5 py-0.5 text-[11.5px] font-extrabold uppercase tracking-wider bcs-ink-navy">${esc(p.tag)}</span>
                  <h3 class="font-display text-[19px] font-extrabold bcs-ink-navy">${esc(p.title)}</h3>
                </div>
                <p class="text-[15.5px] bcs-ink-body leading-relaxed">${esc(p.text)}</p>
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
        <div class="col-span-7 flex flex-col gap-2.5 min-h-0">
          <div class="flex items-center justify-between">
            <h3 class="font-display text-[14.5px] font-extrabold uppercase tracking-wider text-bcs-blue flex items-center gap-2">
              <span class="w-3 h-3 rounded-sm bg-bcs-yellow inline-block"></span>
              <span>${esc(s.leftTitle)}</span>
            </h3>
            <span class="text-[12.5px] font-bold bcs-ink-body">Full Commercial Business Cycle</span>
          </div>
          <div class="grid grid-cols-2 grid-rows-3 gap-3 flex-1 min-h-0">
            ${s.leftItems
              .map(
                (it, idx) => `
              <div class="rounded-xl bg-white border border-slate-200 border-t-4 border-t-bcs-blue px-4 py-3.5 flex flex-col justify-center shadow-xs">
                <div class="flex items-center gap-3 mb-2">
                  <span class="w-9 h-9 rounded-lg bg-bcs-blue/10 text-bcs-blue grid place-items-center shrink-0">
                    ${iconSvg(it.icon, "w-5 h-5", "#1D4860", 2.1)}
                  </span>
                  <h4 class="font-display text-[15.5px] font-extrabold bcs-ink-navy leading-tight">
                    <span class="text-bcs-gold mr-1">0${idx + 1}.</span>${esc(it.title)}
                  </h4>
                </div>
                <p class="text-[14px] bcs-ink-body leading-snug">${esc(it.desc)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <!-- Right 5 Cols: Full-Height Dark Navy Banking-Grade Shield Column -->
        <div class="col-span-5 rounded-2xl bcs-panel-dark text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
          <div>
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-display text-[14.5px] font-extrabold uppercase tracking-wider text-bcs-yellow">${esc(s.rightTitle)}</h3>
              ${iconSvg("shield-check", "w-5 h-5", "#FFC000", 2.2)}
            </div>
            <div class="space-y-2.5">
              ${s.rightItems
                .map(
                  (it) => `
                <div class="rounded-xl bcs-card-dark border border-white/20 px-4 py-2.5 flex items-start gap-3">
                  <span class="w-9 h-9 rounded-lg bg-bcs-yellow bcs-ink-navy grid place-items-center shrink-0 mt-0.5">
                    ${iconSvg(it.icon, "w-5 h-5", "#0B1F2C", 2.2)}
                  </span>
                  <div>
                    <h4 class="font-display text-[15.5px] font-bold text-white leading-tight">${esc(it.title)}</h4>
                    <p class="text-[13.8px] bcs-ink-on-dark leading-snug mt-0.5">${esc(it.desc)}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div class="pt-3 mt-2 border-t border-white/20 flex items-center justify-between gap-2 flex-wrap">
            <span class="text-[11.5px] font-extrabold uppercase tracking-wider text-slate-200">Core Heritage:</span>
            <div class="flex items-center gap-1.5 flex-wrap">
              ${s.techStrip
                .map((t) => `<span class="rounded-md bg-bcs-yellow/20 border border-bcs-yellow/60 px-2.5 py-0.5 text-[12px] font-extrabold text-bcs-yellow">${esc(t)}</span>`)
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
        <div class="col-span-7 flex flex-col gap-2 min-h-0">
          <p class="text-[12.5px] font-extrabold uppercase tracking-wider text-bcs-gold">Five Measurable Client Outcomes</p>
          <div class="grid grid-rows-5 gap-2.5 flex-1 min-h-0">
            ${s.outcomes
              .map(
                (o, i) => `
              <div class="rounded-xl bg-white border border-slate-200 px-4 py-2 flex items-center gap-3.5 shadow-xs">
                <span class="w-10 h-10 rounded-xl bg-bcs-yellow bcs-ink-navy grid place-items-center shrink-0">
                  ${iconSvg(o.icon, "w-5 h-5", "#0B1F2C", 2.2)}
                </span>
                <div class="min-w-0 flex-1">
                  <h4 class="font-display text-[15.5px] font-extrabold bcs-ink-navy leading-tight">0${i + 1}. ${esc(o.title)}</h4>
                  <p class="text-[14px] bcs-ink-body leading-snug mt-0.5">${esc(o.desc)}</p>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <!-- Right 5 Cols: Dark Navy Engagement Track + Commitment -->
        <div class="col-span-5 flex flex-col gap-3 min-h-0">
          <div class="flex-1 rounded-2xl bcs-panel-dark text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
            <div>
              <p class="text-[12px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow mb-3">How BCS Engages Every Client</p>
              <div class="space-y-2.5">
                ${s.lenses
                  .map(
                    (l, idx) => `
                  <div class="rounded-xl bcs-card-dark border border-white/20 px-4 py-2.5 flex items-start gap-3">
                    <span class="w-9 h-9 rounded-lg bg-bcs-yellow/20 border border-bcs-yellow/60 text-bcs-yellow grid place-items-center shrink-0 mt-0.5">
                      ${iconSvg(l.icon, "w-5 h-5", "#FFC000", 2.1)}
                    </span>
                    <div>
                      <h4 class="font-display text-[15.5px] font-bold text-white leading-tight">${idx + 1}. ${esc(l.title)}</h4>
                      <p class="text-[13.8px] bcs-ink-on-dark leading-snug mt-0.5">${esc(l.desc)}</p>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
            <div class="mt-2 pt-2.5 border-t border-white/20 text-[13px] text-slate-100">
              <strong class="text-bcs-yellow">Alliances:</strong> Odoo &middot; Oracle &middot; IDEMIA &middot; Advancing with Ethio telecom
            </div>
          </div>

          <div class="rounded-xl bg-bcs-yellow bcs-ink-navy px-5 py-3.5 font-display text-[14.5px] font-extrabold leading-snug shadow-sm">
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
        <div class="rounded-xl bcs-card-dark border-2 border-bcs-yellow px-7 py-2.5 flex items-center gap-4 shadow-md">
          <span class="w-10 h-10 rounded-lg bg-bcs-yellow bcs-ink-navy grid place-items-center shrink-0">
            ${iconSvg(s.gateway.icon, "w-5 h-5", "#0B1F2C", 2.2)}
          </span>
          <div>
            <p class="font-display text-[16px] font-extrabold text-bcs-yellow uppercase tracking-wider leading-tight">${esc(s.gateway.title)}</p>
            <p class="text-[13.8px] text-slate-100 mt-0.5">${esc(s.gateway.sub)}</p>
          </div>
        </div>
        <svg class="w-[660px] h-[26px]" viewBox="0 0 660 26" fill="none" aria-hidden="true">
          <path d="M330 0 V11 H150 V22" stroke="#FFC000" stroke-width="2.6"/>
          <path d="M330 11 H510 V22" stroke="#7BAAC4" stroke-width="2.6"/>
          <polygon points="144,18 150,26 156,18" fill="#FFC000"/>
          <polygon points="504,18 510,26 516,18" fill="#7BAAC4"/>
        </svg>
      </div>

      <!-- Two Distinct Platform Showcases (No Comparison) -->
      <div class="grid grid-cols-2 gap-6 flex-1 min-h-0">
        ${s.platforms
          .map(
            (p) => `
          <div class="rounded-2xl ${
            p.highlight
              ? "bg-white bcs-ink-navy border-2 border-bcs-yellow shadow-xl"
              : "bcs-card-dark text-white border border-white/25"
          } p-6 flex flex-col justify-center">
            <div>
              <div class="flex items-center justify-between gap-3 mb-2.5">
                <span class="inline-block rounded-full ${
                  p.highlight ? "bg-bcs-yellow bcs-ink-navy" : "bg-white/15 border border-white/30 text-bcs-yellow"
                } text-[12px] font-extrabold uppercase tracking-wider px-3.5 py-1">${esc(p.badge)}</span>
                <span class="w-11 h-11 rounded-xl ${
                  p.highlight ? "bcs-brand-pill text-bcs-yellow" : "bg-bcs-yellow/15 border border-bcs-yellow/50 text-bcs-yellow"
                } grid place-items-center shrink-0">
                  ${iconSvg(p.icon, "w-6 h-6", "#FFC000", 2.1)}
                </span>
              </div>
              <h3 class="font-display text-[26px] font-extrabold ${p.highlight ? "bcs-ink-navy" : "text-white"} leading-tight">${esc(p.name)}</h3>
              <p class="text-[15px] font-bold ${p.highlight ? "text-bcs-blue" : "text-bcs-yellow"} mt-1.5 pb-3 border-b ${p.highlight ? "border-slate-200" : "border-white/20"}">${esc(p.audience)}</p>
              <div class="mt-3.5 space-y-2.5">
                ${p.points
                  .map(
                    (pt) => `
                  <div class="flex items-center gap-3 text-[15px] font-medium ${p.highlight ? "bcs-ink-body" : "text-slate-100"} leading-snug">
                    <span class="w-8 h-8 rounded-lg ${
                      p.highlight ? "bg-bcs-cream bcs-ink-navy border border-bcs-yellow/70" : "bg-white/15 text-bcs-yellow"
                    } grid place-items-center shrink-0">
                      ${iconSvg(pt.icon, "w-4.5 h-4.5", p.highlight ? "#1D4860" : "#FFC000", 2.1)}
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
        <div class="col-span-4 rounded-2xl bcs-panel-dark text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
          <div>
            <span class="inline-block rounded-full bg-bcs-yellow bcs-ink-navy text-[11.5px] font-extrabold uppercase tracking-wider px-3.5 py-1 mb-3">Official Odoo Partner</span>
            <h3 class="font-display text-[21px] font-extrabold text-white leading-snug">Built for Mid to Large Ethiopian Enterprises</h3>
            <p class="text-[14px] bcs-ink-on-dark leading-snug mt-2">Enterprise capability matched to Ethiopian investment budgets — from factories to distributors.</p>
          </div>
          <div class="space-y-2.5 my-1">
            ${s.stats
              .map(
                (st) => `
              <div class="rounded-xl bcs-card-dark border border-white/20 px-4 py-2.5 flex items-center gap-3.5">
                <span class="w-9 h-9 rounded-lg bg-bcs-yellow bcs-ink-navy grid place-items-center shrink-0">
                  ${iconSvg(st.icon, "w-5 h-5", "#0B1F2C", 2.2)}
                </span>
                <div>
                  <b class="block font-display text-[21px] font-extrabold text-bcs-yellow leading-none">${esc(st.value)}</b>
                  <span class="block text-[13px] font-medium text-slate-100 mt-0.5">${esc(st.label)}</span>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <!-- Right 8 Cols: Tight 2x5 Icon-Led Advantage Matrix -->
        <div class="col-span-8 grid grid-cols-2 grid-rows-5 gap-2.5 min-h-0">
          ${s.advantages
            .map((a) => {
              const special = a.num === "05" || a.num === "06";
              return `
            <div class="rounded-xl ${
              special ? "bg-bcs-cream/85 border-2 border-bcs-yellow" : "bg-white border border-slate-200"
            } px-3.5 py-2 flex items-center gap-3 shadow-xs">
              <span class="w-9 h-9 rounded-lg ${
                special ? "bg-bcs-yellow bcs-ink-navy" : "bcs-icon-navy text-bcs-yellow"
              } grid place-items-center shrink-0">
                ${iconSvg(a.icon, "w-5 h-5", special ? "#0B1F2C" : "#FFC000", 2.1)}
              </span>
              <div class="min-w-0">
                <h4 class="font-display text-[14.5px] font-extrabold bcs-ink-navy leading-tight"><span class="text-bcs-gold mr-1">${esc(a.num)}.</span>${esc(a.title)}</h4>
                <p class="text-[13px] bcs-ink-body leading-snug mt-0.5">${esc(a.desc)}</p>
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
      <div class="flex flex-col gap-2 flex-1 min-h-0">
        <div class="flex items-center justify-between">
          <p class="text-[12.5px] font-extrabold uppercase tracking-wider text-bcs-gold">Six Connected Core Module Domains (End-to-End Flow)</p>
          <span class="text-[12.5px] font-bold text-bcs-blue">Custom Modules &middot; Banking Integration &middot; ALM Release Control</span>
        </div>

        <div class="grid grid-cols-3 gap-x-6 gap-y-3 flex-1 relative">
          ${s.domains
            .map((d, idx) => {
              const showRightArrow = idx % 3 !== 2;
              return `
            <div class="relative rounded-xl bg-white border border-slate-200 border-t-4 border-t-bcs-blue px-4 py-3.5 flex flex-col justify-center shadow-xs">
              <div class="flex items-center gap-3 mb-2">
                <span class="w-10 h-10 rounded-xl bcs-icon-navy text-bcs-yellow grid place-items-center shrink-0">
                  ${iconSvg(d.icon, "w-5 h-5", "#FFC000", 2.1)}
                </span>
                <div class="min-w-0">
                  <span class="block text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Domain ${esc(d.code)}</span>
                  <h4 class="font-display text-[16px] font-extrabold bcs-ink-navy leading-tight">${esc(d.title)}</h4>
                </div>
              </div>
              <p class="text-[14px] bcs-ink-body leading-snug">${esc(d.items)}</p>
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

      <!-- Lower 38%: Full-Width Dark Navy 5-Sector Industry Band -->
      <div class="rounded-2xl bcs-panel-dark text-white p-4 border-t-4 border-bcs-yellow shrink-0 shadow-md">
        <div class="flex items-center justify-between mb-2.5">
          <p class="text-[12px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow">Target Ethiopian Industries &amp; Enterprises</p>
          <span class="text-[12px] font-semibold text-slate-200">Mid to Large Enterprises Including Factories</span>
        </div>
        <div class="grid grid-cols-5 gap-3">
          ${s.industries
            .map(
              (ind, i) => `
            <div class="rounded-xl ${
              i === 0 ? "bg-bcs-yellow bcs-ink-navy" : "bcs-card-dark border border-white/20 text-white"
            } p-3.5 flex flex-col gap-1.5">
              <div class="flex items-center gap-2">
                <span class="w-7 h-7 rounded-lg ${i === 0 ? "bcs-icon-navy text-bcs-yellow" : "bg-bcs-yellow/20 text-bcs-yellow"} grid place-items-center shrink-0">
                  ${iconSvg(ind.icon, "w-4 h-4", "#FFC000", 2.2)}
                </span>
                <h5 class="font-display text-[14px] font-extrabold leading-tight">${esc(ind.name)}</h5>
              </div>
              <p class="text-[13px] ${i === 0 ? "bcs-ink-navy font-semibold" : "bcs-ink-on-dark"} leading-snug">${esc(ind.sub)}</p>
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
        <!-- Left 7 Cols: Tightly Packed 6 Rich Module Cards + 6 Sector Pills -->
        <div class="col-span-7 flex flex-col gap-3 min-h-0">
          <div class="flex-1 flex flex-col gap-2 min-h-0">
            <p class="text-[12px] font-extrabold uppercase tracking-[0.14em] text-bcs-yellow">Core Oracle EBS &amp; Cloud Modules</p>
            <div class="grid grid-cols-2 grid-rows-3 gap-2.5 flex-1 min-h-0">
              ${s.stack
                .map(
                  (st) => `
                <div class="rounded-xl bcs-card-dark border border-white/20 border-l-4 border-l-bcs-yellow px-3.5 py-2.5 flex items-start gap-3">
                  <span class="w-8 h-8 rounded-lg bg-bcs-yellow/20 border border-bcs-yellow/50 text-bcs-yellow grid place-items-center shrink-0 mt-0.5">
                    ${iconSvg(st.icon, "w-4.5 h-4.5", "#FFC000", 2.1)}
                  </span>
                  <div class="min-w-0">
                    <h4 class="font-display text-[14.5px] font-bold text-white leading-tight">${esc(st.title)}</h4>
                    <p class="text-[13px] bcs-ink-on-dark leading-snug mt-0.5">${esc(st.desc)}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="shrink-0">
            <p class="text-[12px] font-extrabold uppercase tracking-[0.14em] text-bcs-yellow mb-2">Target Enterprise Sectors</p>
            <div class="grid grid-cols-2 gap-2">
              ${s.sectors
                .map(
                  (sec) => `
                <div class="rounded-lg bg-white bcs-ink-navy px-3 py-2 flex items-center gap-2.5 shadow-xs">
                  <span class="w-6 h-6 rounded-md bcs-brand-pill text-bcs-yellow grid place-items-center shrink-0">
                    ${iconSvg(sec.icon, "w-3.5 h-3.5", "#FFC000", 2.2)}
                  </span>
                  <span class="text-[13px] font-extrabold leading-tight">${esc(sec.name)}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>

        <!-- Right 5 Cols: Real Vector World-Map 24/7 Global Support Network -->
        <div class="col-span-5 rounded-2xl bcs-panel-dark border border-bcs-yellow/60 p-5 flex flex-col justify-between shadow-lg">
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="text-[11.5px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow">Oracle Partner Network</p>
              <h3 class="font-display text-[22px] font-extrabold text-white mt-0.5 leading-tight">24/7 Global Support</h3>
            </div>
            <div class="rounded-xl bg-bcs-yellow bcs-ink-navy px-3.5 py-2 text-center shrink-0">
              <b class="block font-display text-[21px] font-extrabold leading-none">24</b>
              <span class="block text-[10px] font-extrabold uppercase tracking-wider mt-0.5">Languages</span>
            </div>
          </div>

          <div class="my-1 rounded-xl bcs-map-well border border-white/15 p-2 flex items-center justify-center">
            ${worldMapSvg({ width: 440, height: 215, labels: true })}
          </div>

          <div class="bcs-grid-4 gap-1.5">
            ${s.supportCenters
              .map(
                (c) => `
              <div class="rounded-lg bcs-card-dark border border-white/20 px-1.5 py-1.5 text-center">
                <b class="block text-[12px] font-bold text-white leading-tight">${esc(c.city)}</b>
                <span class="block text-[10.5px] font-semibold text-bcs-yellow">${esc(c.region)}</span>
              </div>`
              )
              .join("")}
          </div>

          <p class="text-[13px] bcs-ink-on-dark leading-snug pt-2.5 border-t border-white/20">${esc(s.integrationNote)}</p>
        </div>
      </div>`
      );

    case "approach":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">
        <!-- Left 5 Cols: Dark Navy "3 A's" Pillar Panel -->
        <div class="col-span-5 rounded-2xl bcs-panel-dark text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between shadow-md">
          <div>
            <p class="text-[12px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow mb-1">Delivery Foundation (OUM + PMI)</p>
            <h3 class="font-display text-[21px] font-extrabold text-white mb-3">The Three Pillars ("The 3 A's")</h3>
            <div class="space-y-3">
              ${s.threeAs
                .map(
                  (a) => `
                <div class="rounded-xl bcs-card-dark border border-white/20 p-3.5 flex items-start gap-3.5">
                  <span class="w-10 h-10 rounded-xl bg-bcs-yellow bcs-ink-navy grid place-items-center shrink-0">
                    ${iconSvg(a.icon, "w-5 h-5", "#0B1F2C", 2.2)}
                  </span>
                  <div>
                    <h4 class="font-display text-[16px] font-extrabold text-bcs-yellow leading-tight">${esc(a.num)}. ${esc(a.title)}</h4>
                    <p class="text-[14px] bcs-ink-on-dark leading-snug mt-1">${esc(a.desc)}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div class="rounded-xl bcs-card-dark border border-bcs-yellow/50 px-4 py-2.5 text-[13.5px] text-white flex items-center justify-between">
            <span class="font-extrabold text-bcs-yellow">Rollout Modes:</span>
            <span class="font-semibold">Phased / Wave &nbsp;&bull;&nbsp; Big-Bang</span>
          </div>
        </div>

        <!-- Right 7 Cols: Hierarchical Two-Tier Org Chart + PMI Controls -->
        <div class="col-span-7 flex flex-col justify-between gap-3 min-h-0">
          <div class="flex-1 flex flex-col gap-2 min-h-0">
            <p class="text-[12.5px] font-extrabold uppercase tracking-wider text-bcs-gold">Two-Tier Joint Governance &amp; Organization Hierarchy</p>
            <div class="flex-1 grid grid-rows-4 gap-2">
              ${s.governance
                .map(
                  (g, i) => `
                <div class="rounded-xl ${i === 0 ? "bg-bcs-cream/65 border-2 border-bcs-yellow" : "bg-white border border-slate-200"} px-4 py-2.5 grid grid-cols-12 gap-3 items-center shadow-xs">
                  <div class="col-span-4">
                    <span class="block text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold">${esc(g.tier)}</span>
                    <span class="block font-display text-[15px] font-extrabold bcs-ink-navy leading-tight">${esc(g.level)}</span>
                  </div>
                  <div class="col-span-4 border-l border-slate-200 pl-3">
                    <span class="block text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-blue">BCS Side</span>
                    <span class="block text-[13.5px] bcs-ink-body font-medium leading-snug">${esc(g.bcs)}</span>
                  </div>
                  <div class="col-span-4 border-l border-slate-200 pl-3">
                    <span class="block text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-blue">Client Side</span>
                    <span class="block text-[13.5px] bcs-ink-body font-medium leading-snug">${esc(g.client)}</span>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2.5 shrink-0">
            ${s.controls
              .map(
                (c) => `
              <div class="rounded-xl bg-white border border-slate-200 border-l-4 border-l-bcs-yellow px-3.5 py-2.5 flex items-center gap-3 shadow-xs">
                <span class="w-8 h-8 rounded-lg bg-bcs-blue/10 text-bcs-blue grid place-items-center shrink-0">
                  ${iconSvg(c.icon, "w-4.5 h-4.5", "#1D4860", 2.1)}
                </span>
                <span class="text-[13.8px] font-extrabold bcs-ink-navy leading-tight">${esc(c.label)}</span>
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
        <svg viewBox="0 0 1200 78" class="w-full h-auto" aria-label="Five-Phase Stage-Gate Chevron Pipeline">
          ${s.phases
            .map((p, i) => {
              const x = i * 240;
              const fill = i % 2 === 0 ? "#1C4861" : "#0F2B3B";
              const pts =
                i === 0
                  ? `${x},4 ${x + 216},4 ${x + 236},39 ${x + 216},74 ${x},74`
                  : `${x},4 ${x + 216},4 ${x + 236},39 ${x + 216},74 ${x},74 ${x + 20},39`;
              return `
              <polygon points="${pts}" fill="${fill}" stroke="#FFFFFF" stroke-width="2"/>
              <circle cx="${x + 42}" cy="39" r="16" fill="#FFC000"/>
              <text x="${x + 42}" y="44" text-anchor="middle" fill="#0B1F2C" font-size="15" font-weight="800" font-family="Plus Jakarta Sans,Inter,sans-serif">${p.num}</text>
              <text x="${x + 68}" y="35" fill="#FFFFFF" font-size="15" font-weight="800" font-family="Plus Jakarta Sans,Inter,sans-serif">${esc(p.name)}</text>
              <text x="${x + 68}" y="54" fill="#FFC000" font-size="12" font-weight="700" font-family="Inter,sans-serif">${esc(p.gate)}</text>`;
            })
            .join("")}
        </svg>
      </div>

      <!-- Full-Density 5-Column Phase Cards -->
      <div class="grid grid-cols-5 gap-3 flex-1 min-h-0">
        ${s.phases
          .map(
            (p) => `
          <div class="rounded-xl bg-white border border-slate-200 p-3.5 flex flex-col justify-between shadow-xs">
            <div>
              <div class="flex items-center justify-between gap-1.5 pb-2 mb-2 border-b border-slate-200">
                <span class="rounded-md bg-bcs-yellow bcs-ink-navy text-[11px] font-extrabold uppercase tracking-wide px-2.5 py-1">${esc(p.gate)}</span>
                <span class="w-7 h-7 rounded-lg bg-bcs-blue/10 text-bcs-blue grid place-items-center shrink-0">
                  ${iconSvg(p.icon, "w-4 h-4", "#1D4860", 2.2)}
                </span>
              </div>
              <p class="text-[13px] font-bold bcs-ink-navy leading-snug mb-2.5">${esc(p.objective)}</p>

              <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-1.5">Key Activities</p>
              <ul class="space-y-1.5">
                ${p.activities
                  .map(
                    (act) => `
                  <li class="flex items-start gap-2 text-[12.8px] bcs-ink-body leading-snug">
                    <span class="w-1.5 h-1.5 rounded-full bg-bcs-yellow mt-1.5 shrink-0"></span>
                    <span>${esc(act)}</span>
                  </li>`
                  )
                  .join("")}
              </ul>
            </div>

            <div class="pt-2 mt-2 border-t border-slate-200">
              <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-1.5">Gate Deliverables</p>
              <div class="flex flex-col gap-1.5">
                ${p.deliverables
                  .map(
                    (dl) => `<span class="rounded-md bg-[#F4F7FA] border border-slate-200 border-l-3 border-l-bcs-blue px-2.5 py-1 text-[12px] font-extrabold bcs-ink-navy leading-tight">${esc(dl)}</span>`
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
              ? "bg-white border border-slate-200 border-t-4 border-t-bcs-blue bcs-ink-navy"
              : "bcs-panel-dark text-white border-t-4 border-t-bcs-yellow"
          } p-5 flex flex-col justify-center shadow-sm">
            <div>
              <div class="flex items-center justify-between gap-2 mb-3.5">
                <div class="flex items-center gap-3">
                  <span class="w-11 h-11 rounded-xl ${
                    i === 0 || i === 3 ? "bcs-icon-navy text-bcs-yellow" : "bg-bcs-yellow bcs-ink-navy"
                  } grid place-items-center shrink-0">
                    ${iconSvg(q.icon, "w-5 h-5", i === 0 || i === 3 ? "#FFC000" : "#0B1F2C", 2.2)}
                  </span>
                  <div>
                    <span class="block text-[11px] font-extrabold uppercase tracking-wider ${
                      i === 0 || i === 3 ? "text-bcs-gold" : "text-bcs-yellow"
                    }">Pillar ${esc(q.num)}</span>
                    <h3 class="font-display text-[18.5px] font-extrabold leading-tight">${esc(q.title)}</h3>
                  </div>
                </div>
                <span class="rounded-full ${
                  i === 0 || i === 3
                    ? "bg-bcs-cream border border-bcs-yellow bcs-ink-navy"
                    : "bg-white/15 border border-white/30 text-bcs-yellow"
                } px-3 py-1 text-[11.5px] font-extrabold shrink-0">${esc(q.badge)}</span>
              </div>
              <ul class="space-y-2.5 mt-2">
                ${q.points
                  .map(
                    (pt) => `
                  <li class="flex items-start gap-2.5 text-[15px] font-medium ${
                    i === 0 || i === 3 ? "bcs-ink-body" : "text-slate-100"
                  } leading-snug">
                    <span class="w-2 h-2 rounded-full bg-bcs-yellow mt-2 shrink-0"></span>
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
        <div class="col-span-4 rounded-2xl bcs-panel-dark text-white p-5 border-t-4 border-bcs-yellow flex flex-col justify-between items-center shadow-md">
          <div class="w-full text-left">
            <span class="text-[11.5px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow">BCS Ecosystem Hub</span>
            <h3 class="font-display text-[21px] font-extrabold text-white mt-0.5">6 Global Leaders</h3>
          </div>
          <svg viewBox="0 0 340 320" class="w-full max-w-[315px] h-auto" aria-label="BCS 6-Partner Constellation">
            <circle cx="170" cy="160" r="124" fill="none" stroke="#FFC000" stroke-opacity="0.32" stroke-width="1.6" stroke-dasharray="5 5"/>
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
              <line x1="170" y1="160" x2="${x}" y2="${y}" stroke="${hi ? "#FFC000" : "#6AA5C4"}" stroke-width="${hi ? 3.2 : 2}"/>
              <circle cx="${x}" cy="${y}" r="34" fill="${hi ? "#FFC000" : "#0F2B3B"}" stroke="${hi ? "#FFFFFF" : "#FFC000"}" stroke-width="2.2"/>
              <text x="${x}" y="${y + 4}" text-anchor="middle" fill="${hi ? "#0B1F2C" : "#FFFFFF"}" font-size="12.5" font-weight="800" font-family="Plus Jakarta Sans,Inter,sans-serif">${name}</text>`
              )
              .join("")}
            <circle cx="170" cy="160" r="49" fill="#1C4861" stroke="#FFC000" stroke-width="3.5"/>
            <text x="170" y="157" text-anchor="middle" fill="#FFC000" font-size="18" font-weight="800" font-family="Plus Jakarta Sans,Inter,sans-serif">BCS</text>
            <text x="170" y="175" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700" font-family="Inter,sans-serif">LOCAL DELIVERY</text>
          </svg>
          <p class="text-[13px] bcs-ink-on-dark text-center leading-snug">Localized implementation, training &amp; 1st/2nd-line technical support across East Africa.</p>
        </div>

        <!-- Right 8 Cols: 6 Rich Partner Cards (2x3) -->
        <div class="col-span-8 grid grid-cols-2 grid-rows-3 gap-3.5 min-h-0">
          ${s.partners
            .map(
              (p) => `
            <div class="rounded-xl ${
              p.highlight ? "bg-bcs-cream/85 border-2 border-bcs-yellow" : "bg-white border border-slate-200 border-t-4 border-t-bcs-blue"
            } px-4 py-3.5 flex flex-col justify-between shadow-xs">
              <div>
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <div class="flex items-center gap-2.5">
                    <span class="w-8 h-8 rounded-lg ${p.highlight ? "bg-bcs-yellow bcs-ink-navy" : "bcs-icon-navy text-bcs-yellow"} grid place-items-center shrink-0">
                      ${iconSvg(p.icon, "w-4.5 h-4.5", p.highlight ? "#0B1F2C" : "#FFC000", 2.1)}
                    </span>
                    <h4 class="font-display text-[17px] font-extrabold bcs-ink-navy">${esc(p.name)}</h4>
                  </div>
                  <span class="rounded-full ${
                    p.highlight ? "bg-bcs-yellow bcs-ink-navy" : "bcs-brand-pill text-bcs-yellow"
                  } text-[11px] font-extrabold px-2.5 py-0.5">${esc(p.status)}</span>
                </div>
                <p class="text-[14px] bcs-ink-body leading-snug">${esc(p.desc)}</p>
              </div>
              <p class="text-[12.5px] font-extrabold text-bcs-blue pt-2 mt-1 border-t border-slate-200">${esc(p.metric)}</p>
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
      <div class="bcs-grid-4 gap-3.5 shrink-0">
        ${s.proofStats
          .map(
            (st) => `
          <div class="rounded-xl bcs-card-dark border border-white/20 border-b-3 border-b-bcs-yellow px-4 py-2.5 flex items-center gap-3">
            <b class="font-display text-[28px] font-extrabold text-bcs-yellow leading-none">${esc(st.value)}</b>
            <span class="text-[13.5px] font-bold text-white leading-tight">${esc(st.label)}</span>
          </div>`
          )
          .join("")}
      </div>

      <!-- Main 2-Zone Proof Board -->
      <div class="grid grid-cols-12 gap-5 flex-1 min-h-0">
        <div class="col-span-7 flex flex-col gap-2 min-h-0">
          <p class="text-[12px] font-extrabold uppercase tracking-[0.14em] text-bcs-yellow">Enterprise ERP Implementations &amp; Advisory</p>
          <div class="grid grid-cols-2 grid-rows-3 gap-2.5 flex-1 min-h-0">
            ${s.erpClients
              .map(
                (c) => `
              <div class="rounded-xl bg-white bcs-ink-navy px-3.5 py-3 flex flex-col justify-center gap-1.5 shadow-sm">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="w-7 h-7 rounded-lg bcs-icon-navy text-bcs-yellow grid place-items-center shrink-0">
                      ${iconSvg(c.icon, "w-4 h-4", "#FFC000", 2.1)}
                    </span>
                    <h4 class="font-display text-[14.2px] font-extrabold bcs-ink-navy whitespace-nowrap">${esc(c.name)}</h4>
                  </div>
                  <span class="rounded-full bg-bcs-blue/10 text-bcs-blue text-[9.5px] font-extrabold px-2 py-0.5 shrink-0">${esc(c.sector)}</span>
                </div>
                <p class="text-[13.5px] bcs-ink-body leading-snug">${esc(c.scope)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div class="col-span-5 flex flex-col gap-3 min-h-0">
          <div>
            <p class="text-[12px] font-extrabold uppercase tracking-[0.14em] text-bcs-yellow mb-2">Public Sector IFMIS &amp; Institutions</p>
            <div class="space-y-2">
              ${s.publicSector
                .map(
                  (ps) => `
                <div class="rounded-xl bg-bcs-yellow bcs-ink-navy px-4 py-2.5 shadow-sm">
                  <h4 class="font-display text-[15px] font-extrabold leading-tight">${esc(ps.title)}</h4>
                  <p class="text-[13.2px] bcs-ink-navy font-semibold leading-snug mt-0.5">${esc(ps.desc)}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="flex-1 rounded-xl bcs-card-dark border border-white/20 border-l-4 border-l-bcs-yellow p-4 flex flex-col justify-between">
            <p class="text-[12px] font-extrabold uppercase tracking-[0.14em] text-bcs-yellow mb-1.5">Banking &amp; Digital Payment Milestones</p>
            <ul class="space-y-2 flex-1 flex flex-col justify-center">
              ${s.bankingMilestones
                .map(
                  (m) => `
                <li class="flex items-start gap-2.5 text-[13.5px] font-medium text-white leading-snug">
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
  <section class="deck-slide w-[1280px] h-[720px] origin-top-left bcs-slide-dark text-white flex flex-col justify-between overflow-hidden relative" data-slide="15" aria-label="Slide 15: Contact BCS">
    <div class="hero-grid-pattern absolute inset-0 pointer-events-none"></div>

    <div class="relative h-[84px] bcs-brand-bar border-b-2 border-bcs-yellow px-11 flex items-center justify-between shrink-0">
      <img src="${BRAND.logoRel}" alt="${esc(BRAND.brandName)}" class="h-12 w-auto">
      <span class="rounded-full border border-bcs-yellow/75 bg-bcs-yellow/15 px-4 py-1 text-[12px] font-extrabold uppercase tracking-[0.15em] text-bcs-yellow">15 / 15 &middot; Contact BCS</span>
    </div>

    <div class="relative flex-1 px-11 py-6 flex flex-col justify-center">
      <p class="text-[12.5px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow mb-2">${esc(s.kicker)}</p>
      <h2 class="font-display text-[40px] font-extrabold text-white tracking-tight leading-tight">${esc(s.title)}</h2>
      <p class="text-[17px] bcs-ink-on-dark mt-2 mb-6 max-w-[820px]">${esc(s.lead)}</p>

      <div class="grid grid-cols-2 gap-6">
        <div class="rounded-2xl bg-white bcs-ink-navy p-7 border-t-[5px] border-bcs-yellow shadow-xl flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <div>
                <h3 class="font-display text-[22px] font-extrabold bcs-ink-navy">${esc(s.contactPerson.heading)}</h3>
                <p class="text-[12px] font-extrabold uppercase tracking-wider text-bcs-gold">${esc(s.contactPerson.sub)}</p>
              </div>
              <span class="w-12 h-12 rounded-xl bcs-icon-navy text-bcs-yellow grid place-items-center shrink-0">
                ${iconSvg("users", "w-6 h-6", "#FFC000", 2.1)}
              </span>
            </div>
            <p class="text-[20px] mb-5 pb-4 border-b border-slate-200"><strong class="font-extrabold bcs-ink-navy">${esc(s.contactPerson.name)}</strong>, <span class="bcs-ink-body font-medium">${esc(s.contactPerson.role)}</span></p>
            <div class="space-y-4 text-[16px]">
              <div class="flex items-center gap-3.5">
                <span class="w-10 h-10 rounded-lg bg-bcs-cream border border-bcs-yellow text-bcs-blue grid place-items-center shrink-0">${iconSvg("phone", "w-5 h-5", "#1D4860", 2.1)}</span>
                <div><span class="block text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Phone</span><a href="tel:+251921001155" class="font-extrabold text-bcs-blue hover:underline">${esc(s.contactPerson.phone)}</a></div>
              </div>
              <div class="flex items-center gap-3.5">
                <span class="w-10 h-10 rounded-lg bg-bcs-cream border border-bcs-yellow text-bcs-blue grid place-items-center shrink-0">${iconSvg("mail", "w-5 h-5", "#1D4860", 2.1)}</span>
                <div><span class="block text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Email</span><a href="mailto:${esc(s.contactPerson.email)}" class="font-extrabold text-bcs-blue hover:underline">${esc(s.contactPerson.email)}</a></div>
              </div>
            </div>
          </div>
        </div>

        <div class="rounded-2xl bg-white bcs-ink-navy p-7 border-t-[5px] border-bcs-blue shadow-xl flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-5">
              <div>
                <h3 class="font-display text-[22px] font-extrabold bcs-ink-navy">${esc(s.companyContact.heading)}</h3>
                <p class="text-[12px] font-extrabold uppercase tracking-wider text-bcs-gold">Ethiopia &amp; Dubai Offices</p>
              </div>
              <span class="w-12 h-12 rounded-xl bcs-brand-pill text-bcs-yellow grid place-items-center shrink-0">
                ${iconSvg("globe", "w-6 h-6", "#FFC000", 2.1)}
              </span>
            </div>
            <div class="grid grid-cols-2 gap-4 text-[15.5px]">
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 rounded-lg bg-bcs-bg text-bcs-blue grid place-items-center shrink-0">${iconSvg("mail", "w-4.5 h-4.5", "#1D4860", 2.1)}</span>
                <div><span class="block text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Email</span><a href="mailto:${esc(s.companyContact.email)}" class="font-extrabold text-bcs-blue hover:underline">${esc(s.companyContact.email)}</a></div>
              </div>
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 rounded-lg bg-bcs-bg text-bcs-blue grid place-items-center shrink-0">${iconSvg("globe", "w-4.5 h-4.5", "#1D4860", 2.1)}</span>
                <div><span class="block text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Website</span><a href="${esc(s.companyContact.website)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-bcs-blue hover:underline">${esc(s.companyContact.website)}</a></div>
              </div>
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 rounded-lg bg-bcs-bg text-bcs-blue grid place-items-center shrink-0">${iconSvg("map-pin", "w-4.5 h-4.5", "#1D4860", 2.1)}</span>
                <div><span class="block text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Ethiopia</span><a href="tel:+251928592222" class="font-extrabold text-bcs-blue hover:underline">${esc(s.companyContact.ethiopia)}</a></div>
              </div>
              <div class="flex items-center gap-3">
                <span class="w-9 h-9 rounded-lg bg-bcs-bg text-bcs-blue grid place-items-center shrink-0">${iconSvg("map-pin", "w-4.5 h-4.5", "#1D4860", 2.1)}</span>
                <div><span class="block text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Dubai</span><a href="tel:+971567245699" class="font-extrabold text-bcs-blue hover:underline">${esc(s.companyContact.dubai)}</a></div>
              </div>
            </div>
          </div>
          <div class="mt-5 rounded-xl bg-bcs-cream/85 border border-bcs-yellow px-4 py-3 text-[14.5px] font-bold bcs-ink-navy">
            For more details and other solutions, visit <a href="${esc(s.companyContact.website)}" target="_blank" rel="noopener noreferrer" class="font-extrabold text-bcs-blue underline">${esc(s.companyContact.website)}</a>
          </div>
        </div>
      </div>
    </div>

    <div class="relative h-[52px] bcs-brand-bar border-t-2 border-bcs-yellow px-11 flex items-center justify-between text-[13px] text-slate-100 shrink-0">
      <span class="font-medium">${esc(s.copyright)}</span>
      <span class="font-extrabold text-bcs-yellow">${esc(BRAND.website)}</span>
    </div>
  </section>
</div>`;
  }
};

const gridCards = SLIDES.map(
  (s, idx) => `
  <button type="button" data-jump-slide="${idx}" class="text-left rounded-xl border border-slate-200 bg-white p-3.5 hover:border-bcs-yellow hover:shadow-sm transition-all cursor-pointer flex items-start gap-3">
    <span class="w-8 h-8 rounded-lg ${s.theme === "dark" ? "bcs-icon-navy text-bcs-yellow" : "bcs-brand-pill text-bcs-yellow"} font-extrabold text-xs grid place-items-center shrink-0">${String(s.id).padStart(2, "0")}</span>
    <span class="min-w-0">
      <span class="block text-[10.5px] font-bold uppercase tracking-wider text-bcs-gold truncate">${esc(s.kicker)}</span>
      <span class="block text-xs font-bold bcs-ink-navy leading-snug mt-0.5 line-clamp-2">${esc(s.title)}</span>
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
  <link rel="stylesheet" href="assets/css/styles.css?v=${ASSET_VER}">
  <style>
    /* Guaranteed self-contained executive palette & contrast rules (immune to stale external CSS caches) */
    .font-display { font-family: "Plus Jakarta Sans", "Inter", "Segoe UI", system-ui, sans-serif; }
    .bcs-slide-dark { background: linear-gradient(135deg, #081722 0%, #0F2B3B 52%, #1B465E 100%) !important; color: #FFFFFF !important; }
    .bcs-slide-light { background-color: #F4F7FA !important; color: #0B1F2C !important; }
    .bcs-panel-dark { background: linear-gradient(180deg, #0B1F2C 0%, #1C4861 100%) !important; color: #FFFFFF !important; }
    .bcs-card-dark { background-color: rgba(255, 255, 255, 0.08) !important; }
    .bcs-map-well { background-color: rgba(11, 31, 44, 0.85) !important; }
    .bcs-cover-footer { background-color: #0B1F2C !important; }
    .bcs-brand-bar { background-color: rgb(28, 72, 97) !important; }
    .bcs-brand-pill { background-color: rgb(28, 72, 97) !important; }
    .bcs-hdr-dark { background-color: rgba(28, 72, 97, 0.92) !important; border-bottom: 1px solid rgba(255, 255, 255, 0.16) !important; }
    .bcs-icon-navy { background-color: #0F2B3B !important; }
    .bcs-ink-navy { color: #0B1F2C !important; }
    .bcs-ink-body { color: #1E3645 !important; }
    .bcs-ink-on-dark { color: #E8F1F6 !important; }
    .bcs-grid-4 { display: grid !important; grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }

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
    <div class="max-w-5xl mx-auto pointer-events-auto rounded-2xl bcs-brand-bar backdrop-blur-md border border-bcs-yellow/70 shadow-2xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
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
        <a href="BCS-Company-Profile-Deck.pptx" download class="rounded-lg bg-bcs-yellow bcs-ink-navy hover:bg-amber-300 px-3 py-1.5 text-xs font-extrabold transition-colors">PPTX</a>
        <a href="BCS-Company-Profile-Deck.pdf" download class="rounded-lg border border-bcs-yellow/80 text-bcs-yellow hover:bg-bcs-yellow hover:text-bcs-navy px-3 py-1.5 text-xs font-bold transition-colors">Deck PDF</a>
      </div>
    </div>
  </aside>

  <div id="slide-grid-modal" class="hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm p-4 sm:p-8 overflow-y-auto no-print" role="dialog" aria-modal="true" aria-label="All slides overview">
    <div class="max-w-5xl mx-auto rounded-2xl bg-bcs-bg bcs-ink-navy p-6 shadow-2xl border border-slate-200">
      <div class="flex items-center justify-between pb-4 mb-5 border-b border-slate-200">
        <div>
          <p class="text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Slide Navigator</p>
          <h2 class="font-display text-xl font-extrabold bcs-ink-navy">BCS Executive Presentation (${SLIDES.length} Slides)</h2>
        </div>
        <button id="close-grid" type="button" class="rounded-lg bcs-icon-navy text-white hover:bg-bcs-blue px-3.5 py-1.5 text-xs font-bold cursor-pointer">Close (Esc)</button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${gridCards}
      </div>
    </div>
  </div>

  <script src="assets/js/deck.js?v=${ASSET_VER}"></script>
</body>
</html>`;

fs.writeFileSync(path.join(root, "deck.html"), htmlOut, "utf-8");
console.log("ok deck.html", htmlOut.length);
