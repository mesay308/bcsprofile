import fs from "node:fs";
import path from "node:path";
import { BRAND, SLIDES } from "./content.mjs";

const root = path.resolve(import.meta.dirname, "..", "..");
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const slideFrame = (s, bodyHtml) => `
<div class="slide-shell relative overflow-hidden rounded-2xl shadow-2xl">
  <section class="deck-slide w-[1280px] h-[720px] origin-top-left bg-white text-bcs-navy flex flex-col overflow-hidden relative" data-slide="${s.id}" aria-label="Slide ${s.id}: ${esc(s.title)}">
    <header class="h-[82px] px-11 flex items-center justify-between border-b border-slate-200 bg-white shrink-0">
      <div class="min-w-0 pr-6">
        <p class="text-[11px] font-extrabold uppercase tracking-[0.16em] text-bcs-gold leading-none mb-1.5">${esc(s.kicker)}</p>
        <h2 class="text-[24px] font-extrabold text-bcs-navy tracking-tight leading-tight truncate">${esc(s.title)}</h2>
      </div>
      <div class="shrink-0 flex items-center gap-3">
        <div class="rounded-lg bg-[rgb(28,72,97)] px-3 py-1.5 border border-bcs-yellow/60">
          <img src="${BRAND.logoRel}" alt="${esc(BRAND.brandName)}" class="h-8 w-auto block">
        </div>
      </div>
    </header>
    <div class="flex-1 px-11 py-5 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-white to-bcs-bg/50">
      ${bodyHtml}
    </div>
    <footer class="h-[36px] px-11 bg-[rgb(28,72,97)] text-slate-200 border-t-2 border-bcs-yellow flex items-center justify-between text-[11px] shrink-0">
      <span class="font-medium">${esc(BRAND.legalName)} &middot; ${esc(BRAND.brandName)}</span>
      <span class="text-slate-300">${esc(BRAND.website)}</span>
      <span class="font-bold text-bcs-yellow tabular-nums">${String(s.id).padStart(2, "0")} / ${String(SLIDES.length).padStart(2, "0")}</span>
    </footer>
  </section>
</div>`;

const renderSlide = (s) => {
  switch (s.key) {
    case "cover":
      return `
<div class="slide-shell relative overflow-hidden rounded-2xl shadow-2xl">
  <section class="deck-slide w-[1280px] h-[720px] origin-top-left hero-bg text-white flex flex-col justify-between overflow-hidden relative" data-slide="1" aria-label="Slide 1: Cover">
    <div class="hero-grid-pattern absolute inset-0 pointer-events-none"></div>
    <svg class="absolute right-0 top-[76px] w-[520px] h-[480px] opacity-25 pointer-events-none" viewBox="0 0 520 480" fill="none" aria-hidden="true">
      <circle cx="340" cy="220" r="180" stroke="#FFC000" stroke-width="1.5" stroke-dasharray="6 8"/>
      <circle cx="340" cy="220" r="120" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.5"/>
      <circle cx="340" cy="220" r="56" fill="#FFC000" fill-opacity="0.14" stroke="#FFC000" stroke-width="2"/>
      <line x1="160" y1="220" x2="284" y2="220" stroke="#FFC000" stroke-width="1.5"/>
      <line x1="340" y1="40" x2="340" y2="164" stroke="#FFC000" stroke-width="1.5"/>
      <line x1="340" y1="276" x2="340" y2="400" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.6"/>
      <line x1="212" y1="92" x2="300" y2="180" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.6"/>
      <line x1="468" y1="92" x2="380" y2="180" stroke="#FFC000" stroke-width="1.5"/>
      <line x1="212" y1="348" x2="300" y2="260" stroke="#FFC000" stroke-width="1.5"/>
      <line x1="468" y1="348" x2="380" y2="260" stroke="#FFFFFF" stroke-width="1.2" stroke-opacity="0.6"/>
      <circle cx="160" cy="220" r="9" fill="#FFC000"/>
      <circle cx="340" cy="40" r="9" fill="#FFC000"/>
      <circle cx="468" cy="92" r="8" fill="#FFFFFF"/>
      <circle cx="212" cy="348" r="8" fill="#FFC000"/>
      <circle cx="468" cy="348" r="7" fill="#FFFFFF"/>
      <circle cx="340" cy="220" r="14" fill="#FFC000"/>
    </svg>

    <div class="relative h-[78px] bg-[rgb(28,72,97)] border-b-2 border-bcs-yellow px-12 flex items-center justify-between shrink-0">
      <img src="${BRAND.logoRel}" alt="${esc(BRAND.brandName)}" class="h-12 w-auto">
      <span class="rounded-full border border-bcs-yellow/50 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-bcs-yellow">Executive Presentation &middot; ${esc(s.year)}</span>
    </div>

    <div class="relative flex-1 px-12 flex flex-col justify-center max-w-[880px]">
      <p class="inline-flex self-start items-center rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-bcs-yellow mb-5">${esc(s.kicker)}</p>
      <h1 class="tracking-tight leading-[1.12]">
        <span class="block text-[46px] font-extrabold text-white">${esc(s.title)}</span>
        <span class="block text-[32px] font-bold text-bcs-yellow mt-2">${esc(s.subtitle)}</span>
      </h1>
      <div class="w-24 h-1.5 rounded-full bg-bcs-yellow my-6"></div>
      <p class="text-[18px] text-slate-100/95 leading-relaxed max-w-[740px]">${esc(s.tagline)}</p>
    </div>

    <div class="relative bg-bcs-bg border-t-2 border-bcs-yellow px-12 py-5 shrink-0">
      <div class="grid grid-cols-3 gap-5">
        ${s.kpis
          .map(
            (k) => `
          <div class="rounded-xl bg-white border border-slate-200 border-b-4 border-b-bcs-yellow px-5 py-3.5 shadow-sm flex items-center gap-4">
            <span class="text-[32px] font-extrabold text-bcs-navy tracking-tight leading-none">${esc(k.value)}</span>
            <span class="text-[13px] font-medium text-slate-600 leading-snug">${esc(k.label)}</span>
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
      <p class="text-[14.5px] text-slate-700 leading-relaxed max-w-[1040px]">${esc(s.lead)}</p>
      <div class="grid grid-cols-12 gap-6 items-center flex-1 mt-3">
        <div class="col-span-5 flex items-center justify-center">
          <svg viewBox="0 0 430 420" class="w-full max-w-[410px] h-auto" aria-label="BCS 5-Spoke Capability Hub">
            <circle cx="215" cy="210" r="165" fill="#F4F7F9" stroke="#DCE5EA" stroke-width="2" stroke-dasharray="6 6"/>
            <circle cx="215" cy="210" r="115" fill="none" stroke="#FFC000" stroke-width="1.5" stroke-opacity="0.7"/>
            <line x1="215" y1="210" x2="215" y2="52" stroke="#1D4860" stroke-width="2.5"/>
            <line x1="215" y1="210" x2="365" y2="160" stroke="#1D4860" stroke-width="2.5"/>
            <line x1="215" y1="210" x2="312" y2="345" stroke="#1D4860" stroke-width="2.5"/>
            <line x1="215" y1="210" x2="118" y2="345" stroke="#1D4860" stroke-width="2.5"/>
            <line x1="215" y1="210" x2="65" y2="160" stroke="#1D4860" stroke-width="2.5"/>
            <circle cx="215" cy="210" r="70" fill="#1C4861" stroke="#FFC000" stroke-width="4"/>
            <text x="215" y="203" text-anchor="middle" fill="#FFC000" font-size="18" font-weight="800" font-family="Inter,Segoe UI,sans-serif">BCS CORE</text>
            <text x="215" y="224" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="600" font-family="Inter,Segoe UI,sans-serif">ERP &amp; Banking</text>
            <text x="215" y="239" text-anchor="middle" fill="#D5E3EB" font-size="10" font-family="Inter,Segoe UI,sans-serif">Transformation</text>
            ${[
              [215, 52, "01", "ERP"],
              [365, 160, "02", "Banking"],
              [312, 345, "03", "10+ Yrs"],
              [118, 345, "04", "WB / IMF"],
              [65, 160, "05", "Region"],
            ]
              .map(
                ([cx, cy, n, lbl]) => `
              <g>
                <circle cx="${cx}" cy="${cy}" r="34" fill="#FFFFFF" stroke="#1D4860" stroke-width="2.5"/>
                <circle cx="${cx}" cy="${cy - 22}" r="11" fill="#FFC000"/>
                <text x="${cx}" y="${cy - 18}" text-anchor="middle" fill="#0F2B3B" font-size="10" font-weight="800" font-family="Inter,Segoe UI,sans-serif">${n}</text>
                <text x="${cx}" y="${cy + 7}" text-anchor="middle" fill="#0F2B3B" font-size="11.5" font-weight="700" font-family="Inter,Segoe UI,sans-serif">${lbl}</text>
              </g>`
              )
              .join("")}
          </svg>
        </div>
        <div class="col-span-7 flex flex-col gap-3">
          ${s.spokes
            .map(
              (sp, i) => `
            <div class="flex items-start gap-3.5 rounded-xl bg-white border border-slate-200 border-l-4 border-l-bcs-yellow px-4 py-3 shadow-xs">
              <span class="w-8 h-8 rounded-lg bg-bcs-blue text-bcs-yellow font-extrabold text-xs grid place-items-center shrink-0 mt-0.5">0${i + 1}</span>
              <div>
                <h3 class="text-[14.5px] font-bold text-bcs-navy leading-tight">${esc(sp.title)}</h3>
                <p class="text-[12.5px] text-slate-600 leading-snug mt-0.5">${esc(sp.desc)}</p>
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
      <p class="text-[14.5px] text-slate-700 leading-relaxed max-w-[1000px]">${esc(s.lead)}</p>
      <div class="flex-1 flex flex-col justify-center gap-5 my-2">
        <div class="grid grid-cols-3 gap-6">
          ${s.pillars
            .map((p, idx) => {
              const icons = [
                '<circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
                '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/>',
                '<polygon points="12 2 22 20 2 20 12 2"/><circle cx="12" cy="14" r="2.2"/>',
              ];
              return `
            <div class="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div class="bg-[rgb(28,72,97)] px-6 py-4 border-b-4 border-bcs-yellow flex items-center justify-between">
                <div>
                  <span class="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-bcs-yellow">${esc(p.tag)}</span>
                  <h3 class="text-[16px] font-bold text-white mt-0.5 leading-snug">${esc(p.title)}</h3>
                </div>
                <span class="w-11 h-11 rounded-xl bg-white/10 border border-bcs-yellow/60 text-bcs-yellow grid place-items-center shrink-0">
                  <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[idx]}</svg>
                </span>
              </div>
              <div class="p-6 flex-1 flex items-center">
                <p class="text-[14px] text-slate-700 leading-relaxed">${esc(p.text)}</p>
              </div>
            </div>`;
            })
            .join("")}
        </div>
        <div class="rounded-xl bg-gradient-to-r from-bcs-navy via-bcs-blue to-bcs-navy border-t-4 border-bcs-yellow px-8 py-4 text-center shadow-sm">
          <p class="text-[14px] font-bold tracking-wide text-white uppercase">${esc(s.foundation)}</p>
        </div>
      </div>`
      );

    case "value_prop":
      return slideFrame(
        s,
        `
      <div class="rounded-xl bg-bcs-navy text-white px-5 py-3 flex items-center justify-between gap-4 border-l-4 border-bcs-yellow">
        <p class="text-[13px] text-slate-100 leading-snug">${esc(s.lead)}</p>
        <svg class="w-[260px] h-[38px] shrink-0" viewBox="0 0 260 38" fill="none" aria-hidden="true">
          <rect x="0" y="6" width="84" height="26" rx="6" fill="#2A5F7D"/>
          <text x="42" y="23" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700" font-family="Inter,sans-serif">Business Depth</text>
          <text x="96" y="24" text-anchor="middle" fill="#FFC000" font-size="15" font-weight="800">+</text>
          <rect x="108" y="6" width="84" height="26" rx="6" fill="#2A5F7D"/>
          <text x="150" y="23" text-anchor="middle" fill="#FFFFFF" font-size="9.5" font-weight="700" font-family="Inter,sans-serif">Banking Rigor</text>
          <path d="M196 19 H208" stroke="#FFC000" stroke-width="2.5"/>
          <polygon points="207,14 215,19 207,24" fill="#FFC000"/>
          <rect x="218" y="6" width="42" height="26" rx="6" fill="#FFC000"/>
          <text x="239" y="23" text-anchor="middle" fill="#0F2B3B" font-size="10" font-weight="800" font-family="Inter,sans-serif">ERP</text>
        </svg>
      </div>
      <div class="grid grid-cols-12 gap-5 flex-1 mt-3.5">
        <div class="col-span-7 flex flex-col">
          <h3 class="text-[13px] font-extrabold uppercase tracking-wider text-bcs-blue mb-2.5 flex items-center gap-2"><span class="w-3 h-3 rounded-sm bg-bcs-yellow inline-block"></span>${esc(s.leftTitle)}</h3>
          <div class="grid grid-cols-2 gap-3 flex-1">
            ${s.leftItems
              .map(
                (it, idx) => `
              <div class="rounded-xl bg-white border border-slate-200 border-t-3 border-t-bcs-blue p-3.5 flex flex-col justify-center">
                <h4 class="text-[13px] font-bold text-bcs-navy leading-snug"><span class="text-bcs-gold mr-1">0${idx + 1}.</span>${esc(it.title)}</h4>
                <p class="text-[11.5px] text-slate-600 leading-snug mt-1">${esc(it.desc)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>
        <div class="col-span-5 flex flex-col">
          <h3 class="text-[13px] font-extrabold uppercase tracking-wider text-bcs-blue mb-2.5 flex items-center gap-2"><span class="w-3 h-3 rounded-sm bg-bcs-blue inline-block"></span>${esc(s.rightTitle)}</h3>
          <div class="flex flex-col gap-3 flex-1 justify-between">
            ${s.rightItems
              .map(
                (it) => `
              <div class="rounded-xl bg-bcs-cream/40 border border-bcs-yellow/60 border-l-4 border-l-bcs-blue px-4 py-3 flex-1 flex flex-col justify-center">
                <h4 class="text-[13.5px] font-bold text-bcs-navy leading-tight">${esc(it.title)}</h4>
                <p class="text-[11.8px] text-slate-700 leading-snug mt-1">${esc(it.desc)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>`
      );

    case "why_bcs":
      return slideFrame(
        s,
        `
      <p class="text-[14px] text-slate-700 leading-snug">${esc(s.lead)}</p>
      <div class="grid grid-cols-12 gap-6 items-center flex-1 my-2">
        <div class="col-span-7 flex flex-col gap-2.5">
          <p class="text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">Five Measurable Client Outcomes</p>
          ${s.outcomes
            .map(
              (o, i) => `
            <div class="flex items-center gap-3.5 rounded-xl bg-white border border-slate-200 px-4 py-2.5 shadow-xs">
              <span class="w-8 h-8 rounded-full bg-bcs-yellow text-bcs-navy font-extrabold text-xs grid place-items-center shrink-0">0${i + 1}</span>
              <div>
                <h4 class="text-[13.5px] font-bold text-bcs-navy leading-tight">${esc(o.title)}</h4>
                <p class="text-[12px] text-slate-600 leading-snug">${esc(o.desc)}</p>
              </div>
            </div>`
            )
            .join("")}
        </div>
        <div class="col-span-5 flex flex-col gap-3">
          <p class="text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold">How We Engage</p>
          ${s.lenses
            .map(
              (l) => `
            <div class="rounded-xl bg-white border border-slate-200 border-l-4 border-l-bcs-blue px-4 py-3.5 shadow-xs">
              <h4 class="text-[14px] font-bold text-bcs-blue leading-tight">${esc(l.title)}</h4>
              <p class="text-[12.2px] text-slate-600 leading-snug mt-1">${esc(l.desc)}</p>
            </div>`
            )
            .join("")}
          <div class="rounded-xl bg-bcs-cream/60 border border-bcs-yellow/60 px-4 py-2.5 text-[11.8px] text-bcs-navy font-semibold">
            Multinational Partners: Odoo &middot; Oracle &middot; IDEMIA &middot; Advancing with Ethio telecom
          </div>
        </div>
      </div>
      <div class="rounded-xl bg-[rgb(28,72,97)] text-white border-l-4 border-bcs-yellow px-6 py-3 text-[13.5px] font-semibold">
        <span class="text-bcs-yellow">${esc(s.valueBanner)}</span>
      </div>`
      );

    case "erp_ecosystem":
      return slideFrame(
        s,
        `
      <p class="text-[14px] text-slate-700 leading-snug max-w-[1040px]">${esc(s.lead)}</p>
      <div class="flex flex-col items-center my-2">
        <div class="rounded-xl bg-[rgb(28,72,97)] text-white border-2 border-bcs-yellow px-8 py-3 text-center shadow-sm">
          <p class="text-[14px] font-extrabold text-bcs-yellow uppercase tracking-wider">${esc(s.gateway.title)}</p>
          <p class="text-[12px] text-slate-200 mt-0.5">${esc(s.gateway.sub)}</p>
        </div>
        <svg class="w-[620px] h-[34px]" viewBox="0 0 620 34" fill="none" aria-hidden="true">
          <path d="M310 0 V15 H140 V30" stroke="#1D4860" stroke-width="2.5"/>
          <path d="M310 15 H480 V30" stroke="#1D4860" stroke-width="2.5"/>
          <polygon points="134,26 140,34 146,26" fill="#FFC000"/>
          <polygon points="474,26 480,34 486,26" fill="#1D4860"/>
        </svg>
      </div>
      <div class="grid grid-cols-2 gap-6 flex-1">
        ${s.platforms
          .map(
            (p) => `
          <div class="rounded-2xl ${
            p.highlight
              ? "bg-bcs-cream/40 border-2 border-bcs-yellow"
              : "bg-white border border-slate-200 border-t-4 border-t-bcs-blue"
          } p-6 flex flex-col justify-between shadow-sm">
            <div>
              <span class="inline-block rounded-full ${
                p.highlight ? "bg-bcs-yellow text-bcs-navy" : "bg-bcs-blue text-bcs-yellow"
              } text-[10.5px] font-extrabold uppercase tracking-wider px-3 py-1 mb-3">${esc(p.badge)}</span>
              <h3 class="text-[22px] font-extrabold text-bcs-navy leading-tight">${esc(p.name)}</h3>
              <p class="text-[13px] font-semibold text-bcs-blue mt-1.5 pb-3 border-b border-slate-200">${esc(p.audience)}</p>
              <ul class="mt-3.5 space-y-2">
                ${p.points
                  .map(
                    (pt) => `
                  <li class="flex items-start gap-2.5 text-[13px] text-slate-700 leading-snug">
                    <span class="w-2 h-2 rounded-full ${p.highlight ? "bg-bcs-yellow" : "bg-bcs-blue"} mt-1.5 shrink-0"></span>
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

    case "odoo_ethiopia":
      return slideFrame(
        s,
        `
      <div class="grid grid-cols-12 gap-4 items-center mb-3">
        <p class="col-span-6 text-[13.5px] text-slate-700 leading-snug">${esc(s.lead)}</p>
        <div class="col-span-6 grid grid-cols-3 gap-3">
          ${s.stats
            .map(
              (st) => `
            <div class="rounded-xl bg-[rgb(28,72,97)] text-white px-3.5 py-2.5 border-b-3 border-b-bcs-yellow text-center">
              <b class="block text-[21px] font-extrabold text-bcs-yellow leading-none">${esc(st.value)}</b>
              <span class="block text-[10.5px] text-slate-200 mt-1">${esc(st.label)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3 flex-1">
        ${s.advantages
          .map((a) => {
            const special = a.num === "05" || a.num === "06";
            return `
          <div class="rounded-xl ${
            special ? "bg-bcs-cream/55 border border-bcs-yellow" : "bg-white border border-slate-200"
          } px-4 py-2.5 flex items-start gap-3">
            <span class="w-7 h-7 rounded-lg ${
              special ? "bg-bcs-yellow text-bcs-navy" : "bg-bcs-blue text-bcs-yellow"
            } font-extrabold text-[11px] grid place-items-center shrink-0 mt-0.5">${esc(a.num)}</span>
            <div>
              <h4 class="text-[13px] font-bold text-bcs-navy leading-tight">${esc(a.title)}</h4>
              <p class="text-[11.5px] text-slate-600 leading-snug mt-0.5">${esc(a.desc)}</p>
            </div>
          </div>`;
          })
          .join("")}
      </div>`
      );

    case "odoo_flow":
      return slideFrame(
        s,
        `
      <p class="text-[13.5px] text-slate-700 leading-snug">${esc(s.lead)}</p>
      <div class="my-2">
        <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-2">Six Connected Core Module Domains</p>
        <div class="grid grid-cols-3 gap-3.5">
          ${s.domains
            .map(
              (d) => `
            <div class="rounded-xl bg-white border border-slate-200 border-t-4 border-t-bcs-blue p-3.5 shadow-xs">
              <div class="flex items-center gap-2.5 mb-1.5">
                <span class="w-7 h-7 rounded-md bg-bcs-blue text-bcs-yellow font-extrabold text-xs grid place-items-center shrink-0">${esc(d.code)}</span>
                <h4 class="text-[13.5px] font-bold text-bcs-navy leading-tight">${esc(d.title)}</h4>
              </div>
              <p class="text-[11.8px] text-slate-600 leading-snug">${esc(d.items)}</p>
            </div>`
            )
            .join("")}
        </div>
      </div>
      <div>
        <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-2">Target Ethiopian Industries &amp; Enterprises</p>
        <div class="grid grid-cols-5 gap-3">
          ${s.industries
            .map(
              (ind, i) => `
            <div class="rounded-xl ${
              i === 0 ? "bg-bcs-cream/60 border border-bcs-yellow" : "bg-white border border-slate-200"
            } px-3.5 py-3 border-l-4 border-l-bcs-yellow">
              <h5 class="text-[12.5px] font-bold text-bcs-navy leading-tight">${esc(ind.name)}</h5>
              <p class="text-[11px] text-slate-600 leading-snug mt-1">${esc(ind.sub)}</p>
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
      <p class="text-[13.5px] text-slate-700 leading-snug">${esc(s.lead)}</p>
      <div class="grid grid-cols-12 gap-5 flex-1 my-2.5">
        <div class="col-span-7 flex flex-col justify-between gap-3">
          <div>
            <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-2">Core Oracle Modules &amp; Cloud Capabilities</p>
            <div class="grid grid-cols-2 gap-2.5">
              ${s.stack
                .map(
                  (st, i) => `
                <div class="rounded-lg bg-white border border-slate-200 border-l-4 border-l-bcs-blue px-3.5 py-2.5 flex items-center gap-2.5">
                  <span class="text-[11px] font-extrabold text-bcs-gold">0${i + 1}</span>
                  <span class="text-[12.5px] font-bold text-bcs-navy">${esc(st)}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div>
            <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-2">Target Enterprise Sectors</p>
            <div class="grid grid-cols-2 gap-2">
              ${s.sectors
                .map(
                  (sec) => `
                <div class="rounded-lg bg-bcs-bg border border-slate-200 px-3 py-2 text-[11.8px] font-medium text-slate-700 flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-bcs-yellow shrink-0"></span>
                  <span>${esc(sec)}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
        <div class="col-span-5 flex flex-col justify-between rounded-2xl bg-[rgb(28,72,97)] text-white p-5 border-t-4 border-bcs-yellow">
          <div>
            <p class="text-[10px] font-extrabold uppercase tracking-[0.16em] text-bcs-yellow">Oracle Partner Network · Global Reach</p>
            <h3 class="text-[18px] font-extrabold text-white mt-1">24/7 Support in 24 Languages</h3>
          </div>
          <svg viewBox="0 0 360 190" class="w-full h-auto my-2" aria-label="Oracle 4 Global Support Centers">
            <ellipse cx="180" cy="95" rx="145" ry="68" fill="none" stroke="#FFC000" stroke-width="1.2" stroke-dasharray="4 5" stroke-opacity="0.7"/>
            <ellipse cx="180" cy="95" rx="85" ry="40" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity="0.35"/>
            <line x1="60" y1="60" x2="180" y2="95" stroke="#FFC000" stroke-width="1.5"/>
            <line x1="150" y1="34" x2="180" y2="95" stroke="#FFC000" stroke-width="1.5"/>
            <line x1="255" y1="140" x2="180" y2="95" stroke="#FFC000" stroke-width="1.5"/>
            <line x1="305" y1="62" x2="180" y2="95" stroke="#FFC000" stroke-width="1.5"/>
            <circle cx="180" cy="95" r="28" fill="#FFC000"/>
            <text x="180" y="92" text-anchor="middle" fill="#0F2B3B" font-size="11" font-weight="800" font-family="Inter,sans-serif">24 / 7</text>
            <text x="180" y="106" text-anchor="middle" fill="#0F2B3B" font-size="9" font-weight="700" font-family="Inter,sans-serif">24 Langs</text>
            ${[
              [60, 60, "Buenos Aires"],
              [150, 34, "Bucharest"],
              [255, 140, "Bangalore"],
              [305, 62, "Beijing"],
            ]
              .map(
                ([x, y, c]) => `
              <circle cx="${x}" cy="${y}" r="7" fill="#FFFFFF" stroke="#FFC000" stroke-width="2.5"/>
              <text x="${x}" y="${y + 21}" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="Inter,sans-serif">${c}</text>`
              )
              .join("")}
          </svg>
          <p class="text-[11.5px] text-slate-200 leading-snug border-t border-white/15 pt-3">${esc(s.integrationNote)}</p>
        </div>
      </div>`
      );

    case "approach":
      return slideFrame(
        s,
        `
      <p class="text-[13.5px] text-slate-700 leading-snug">${esc(s.lead)}</p>
      <div class="grid grid-cols-12 gap-6 flex-1 my-2">
        <div class="col-span-5 flex flex-col justify-between">
          <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold">The Three Pillars ("The 3 A's")</p>
          <svg viewBox="0 0 420 205" class="w-full h-auto" aria-label="The 3 A's Triangle">
            <polygon points="210,16 370,185 50,185" fill="#F4F7F9" stroke="#1D4860" stroke-width="2.5"/>
            <polygon points="210,58 310,162 110,162" fill="#FFF9E6" stroke="#FFC000" stroke-width="2"/>
            <text x="210" y="128" text-anchor="middle" fill="#0F2B3B" font-size="13" font-weight="800" font-family="Inter,sans-serif">OUM + PMI</text>
            <text x="210" y="145" text-anchor="middle" fill="#1D4860" font-size="10.5" font-weight="600" font-family="Inter,sans-serif">Business Flows</text>
            <rect x="135" y="4" width="150" height="32" rx="16" fill="#1C4861" stroke="#FFC000" stroke-width="2"/>
            <text x="210" y="25" text-anchor="middle" fill="#FFC000" font-size="12" font-weight="800" font-family="Inter,sans-serif">1. ACCELERATORS</text>
            <rect x="8" y="168" width="160" height="32" rx="16" fill="#1C4861" stroke="#FFC000" stroke-width="2"/>
            <text x="88" y="189" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800" font-family="Inter,sans-serif">2. ARCHITECTURE</text>
            <rect x="252" y="168" width="160" height="32" rx="16" fill="#1C4861" stroke="#FFC000" stroke-width="2"/>
            <text x="332" y="189" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="800" font-family="Inter,sans-serif">3. ADOPTION</text>
          </svg>
          <div class="space-y-1.5">
            ${s.threeAs
              .map(
                (a) => `<p class="text-[11.5px] text-slate-700 leading-snug"><strong class="text-bcs-blue">${esc(a.title)}:</strong> ${esc(a.desc)}</p>`
              )
              .join("")}
          </div>
        </div>
        <div class="col-span-7 flex flex-col justify-between">
          <div>
            <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-2">Two-Tier Joint Governance &amp; Organization Structure</p>
            <div class="rounded-xl border border-slate-200 bg-white overflow-hidden divide-y divide-slate-200">
              <div class="grid grid-cols-12 gap-3 px-4 py-2.5 bg-bcs-navy text-white text-[10.5px] font-bold uppercase tracking-wider border-b-2 border-bcs-yellow">
                <div class="col-span-4">Governance Tier</div>
                <div class="col-span-4">BCS Side</div>
                <div class="col-span-4">Client Side</div>
              </div>
              ${s.governance
                .map(
                  (g, i) => `
                <div class="grid grid-cols-12 gap-3 px-4 py-3 ${i % 2 ? "bg-slate-50/70" : "bg-white"} text-[12px]">
                  <div class="col-span-4 font-bold text-bcs-navy">${esc(g.level)}</div>
                  <div class="col-span-4 text-slate-700">${esc(g.bcs)}</div>
                  <div class="col-span-4 text-slate-700">${esc(g.client)}</div>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2.5 mt-3">
            ${s.controls
              .map(
                (c) => `
              <div class="rounded-lg bg-bcs-cream/60 border border-bcs-yellow/60 px-3.5 py-2 text-[11.8px] font-bold text-bcs-navy flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-bcs-blue shrink-0"></span>
                <span>${esc(c)}</span>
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
      <p class="text-[14px] text-slate-700 leading-snug">${esc(s.lead)}</p>
      <div class="my-2">
        <svg viewBox="0 0 1190 92" class="w-full h-auto" aria-label="Five-Phase Stage-Gate Pipeline">
          ${s.phases
            .map((p, i) => {
              const x = i * 238;
              const fill = i % 2 === 0 ? "#1C4861" : "#2A5F7D";
              const pts =
                i === 0
                  ? `${x},6 ${x + 214},6 ${x + 234},46 ${x + 214},86 ${x},86`
                  : `${x},6 ${x + 214},6 ${x + 234},46 ${x + 214},86 ${x},86 ${x + 20},46`;
              return `
              <polygon points="${pts}" fill="${fill}" stroke="#FFFFFF" stroke-width="2"/>
              <circle cx="${x + 42}" cy="46" r="15" fill="#FFC000"/>
              <text x="${x + 42}" y="51" text-anchor="middle" fill="#0F2B3B" font-size="13" font-weight="800" font-family="Inter,sans-serif">${p.num}</text>
              <text x="${x + 68}" y="42" fill="#FFFFFF" font-size="13.5" font-weight="800" font-family="Inter,sans-serif">${esc(p.name.split(" ")[0])}</text>
              <text x="${x + 68}" y="59" fill="#FFC000" font-size="11" font-weight="700" font-family="Inter,sans-serif">${esc(p.name.split(" ").slice(1).join(" ") || "Phase " + p.num)}</text>`;
            })
            .join("")}
        </svg>
      </div>
      <div class="grid grid-cols-5 gap-3.5 flex-1">
        ${s.phases
          .map(
            (p) => `
          <div class="rounded-xl bg-white border border-slate-200 p-4 flex flex-col justify-between shadow-xs">
            <div>
              <span class="inline-block w-full text-center rounded-md bg-bcs-yellow text-bcs-navy text-[11px] font-extrabold uppercase tracking-wide py-1.5 px-2 mb-3">${esc(p.gate)}</span>
              <h4 class="text-[13.5px] font-extrabold text-bcs-navy leading-snug mb-2">${esc(p.num)}. ${esc(p.name)}</h4>
              <p class="text-[11.8px] text-slate-600 leading-snug">${esc(p.objective)}</p>
            </div>
            <div class="mt-3 pt-2.5 border-t border-slate-100">
              <span class="block text-[9.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-1">Key Deliverables</span>
              <p class="text-[11px] font-medium text-bcs-blue leading-snug">${esc(p.deliverables)}</p>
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
      <p class="text-[13.5px] text-slate-700 leading-snug">${esc(s.lead)}</p>
      <div class="grid grid-cols-2 gap-4 flex-1 mt-3">
        ${s.quadrants
          .map(
            (q) => `
          <div class="rounded-2xl bg-white border border-slate-200 border-t-4 border-t-bcs-blue p-5 flex flex-col justify-between shadow-xs">
            <div>
              <div class="flex items-center justify-between gap-2 mb-2.5">
                <div class="flex items-center gap-2.5">
                  <span class="w-8 h-8 rounded-lg bg-bcs-blue text-bcs-yellow font-extrabold text-xs grid place-items-center shrink-0">${esc(q.num)}</span>
                  <h3 class="text-[16px] font-extrabold text-bcs-navy">${esc(q.title)}</h3>
                </div>
                <span class="rounded-full bg-bcs-cream border border-bcs-yellow/70 px-2.5 py-0.5 text-[10.5px] font-bold text-bcs-navy">${esc(q.badge)}</span>
              </div>
              <ul class="space-y-2 mt-2">
                ${q.points
                  .map(
                    (pt) => `
                  <li class="flex items-start gap-2.5 text-[12.5px] text-slate-700 leading-snug">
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
      <p class="text-[13.5px] text-slate-700 leading-snug">${esc(s.lead)}</p>
      <div class="grid grid-cols-12 gap-5 items-center flex-1 mt-2">
        <div class="col-span-4 flex items-center justify-center">
          <svg viewBox="0 0 360 360" class="w-full max-w-[340px] h-auto" aria-label="BCS Global Partner Constellation">
            <circle cx="180" cy="180" r="136" fill="#F4F7F9" stroke="#DCE5EA" stroke-width="2" stroke-dasharray="5 5"/>
            ${[
              [180, 44, "Odoo", true],
              [298, 112, "Oracle", false],
              [298, 248, "IDEMIA", false],
              [180, 316, "ACI", false],
              [62, 248, "Evolis", false],
              [62, 112, "Mobility", false],
            ]
              .map(
                ([x, y, name, hi]) => `
              <line x1="180" y1="180" x2="${x}" y2="${y}" stroke="${hi ? "#FFC000" : "#1D4860"}" stroke-width="${hi ? 3.5 : 2}"/>
              <circle cx="${x}" cy="${y}" r="36" fill="${hi ? "#FFC000" : "#FFFFFF"}" stroke="#1D4860" stroke-width="2.5"/>
              <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#0F2B3B" font-size="11.5" font-weight="800" font-family="Inter,sans-serif">${name}</text>`
              )
              .join("")}
            <circle cx="180" cy="180" r="52" fill="#1C4861" stroke="#FFC000" stroke-width="4"/>
            <text x="180" y="177" text-anchor="middle" fill="#FFC000" font-size="17" font-weight="800" font-family="Inter,sans-serif">BCS</text>
            <text x="180" y="195" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="600" font-family="Inter,sans-serif">6 Global Partners</text>
          </svg>
        </div>
        <div class="col-span-8 grid grid-cols-2 gap-3.5">
          ${s.partners
            .map(
              (p) => `
            <div class="rounded-xl ${
              p.highlight ? "bg-bcs-cream/50 border-2 border-bcs-yellow" : "bg-white border border-slate-200 border-t-3 border-t-bcs-blue"
            } p-4 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <h4 class="text-[15px] font-extrabold text-bcs-navy">${esc(p.name)}</h4>
                  <span class="rounded-full ${
                    p.highlight ? "bg-bcs-yellow text-bcs-navy" : "bg-bcs-blue text-bcs-yellow"
                  } text-[10px] font-bold px-2.5 py-0.5">${esc(p.status)}</span>
                </div>
                <p class="text-[12px] text-slate-600 leading-snug">${esc(p.desc)}</p>
              </div>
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
      <p class="text-[13.5px] text-slate-700 leading-snug">${esc(s.lead)}</p>
      <div class="grid grid-cols-12 gap-5 flex-1 mt-2.5">
        <div class="col-span-7 flex flex-col">
          <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-2">Enterprise ERP Implementations &amp; Advisory (6 Featured Clients)</p>
          <div class="grid grid-cols-2 gap-3 flex-1">
            ${s.erpClients
              .map(
                (c) => `
              <div class="rounded-xl bg-white border border-slate-200 border-t-3 border-t-bcs-blue p-3.5 flex flex-col justify-between">
                <div>
                  <span class="inline-block rounded-full bg-bcs-blue/10 text-bcs-blue text-[10px] font-bold px-2.5 py-0.5 mb-1.5">${esc(c.sector)}</span>
                  <h4 class="text-[13.5px] font-extrabold text-bcs-navy leading-tight">${esc(c.name)}</h4>
                </div>
                <p class="text-[11.5px] text-slate-600 leading-snug mt-1.5">${esc(c.scope)}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>
        <div class="col-span-5 flex flex-col justify-between gap-3">
          <div>
            <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-gold mb-2">Public Sector IFMIS &amp; Institutions</p>
            <div class="space-y-2.5">
              ${s.publicSector
                .map(
                  (ps) => `
                <div class="rounded-xl bg-bcs-cream/55 border border-bcs-yellow/70 px-4 py-2.5">
                  <h4 class="text-[13px] font-bold text-bcs-navy">${esc(ps.title)}</h4>
                  <p class="text-[11.5px] text-slate-700 leading-snug mt-0.5">${esc(ps.desc)}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div class="flex-1 flex flex-col justify-between rounded-xl bg-[rgb(28,72,97)] text-white p-4 border-l-4 border-bcs-yellow">
            <p class="text-[10.5px] font-extrabold uppercase tracking-wider text-bcs-yellow mb-2">Banking &amp; Digital Payment Milestones</p>
            <ul class="space-y-1.5 flex-1 flex flex-col justify-center">
              ${s.bankingMilestones
                .map(
                  (m) => `
                <li class="flex items-start gap-2 text-[11.8px] text-slate-100 leading-snug">
                  <span class="w-1.5 h-1.5 rounded-full bg-bcs-yellow mt-1.5 shrink-0"></span>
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
  <section class="deck-slide w-[1280px] h-[720px] origin-top-left hero-bg text-white flex flex-col justify-between overflow-hidden relative" data-slide="15" aria-label="Slide 15: Contact BCS">
    <div class="hero-grid-pattern absolute inset-0 pointer-events-none"></div>
    <div class="relative h-[78px] bg-[rgb(28,72,97)] border-b-2 border-bcs-yellow px-12 flex items-center justify-between shrink-0">
      <img src="${BRAND.logoRel}" alt="${esc(BRAND.brandName)}" class="h-12 w-auto">
      <span class="text-xs font-bold uppercase tracking-[0.16em] text-bcs-yellow">15 / 15 &middot; Contact BCS</span>
    </div>

    <div class="relative flex-1 px-12 py-8 flex flex-col justify-center">
      <p class="text-xs font-extrabold uppercase tracking-[0.18em] text-bcs-yellow mb-2">${esc(s.kicker)}</p>
      <h2 class="text-[38px] font-extrabold text-white tracking-tight leading-tight">${esc(s.title)}</h2>
      <p class="text-[16px] text-slate-200 mt-2 mb-7 max-w-[780px]">${esc(s.lead)}</p>

      <div class="grid grid-cols-2 gap-6">
        <div class="rounded-2xl bg-white text-bcs-navy p-7 border-t-4 border-bcs-yellow shadow-lg">
          <h3 class="text-[20px] font-extrabold text-bcs-navy">${esc(s.contactPerson.heading)}</h3>
          <p class="text-[11px] font-extrabold uppercase tracking-wider text-bcs-gold mt-0.5 mb-4">${esc(s.contactPerson.sub)}</p>
          <p class="text-[18px] mb-5"><strong class="font-extrabold text-bcs-navy">${esc(s.contactPerson.name)}</strong>, <span class="text-slate-600">${esc(s.contactPerson.role)}</span></p>
          <div class="space-y-3 text-[15px]">
            <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Phone</span><a href="tel:+251921001155" class="font-bold text-bcs-blue hover:underline">${esc(s.contactPerson.phone)}</a></div>
            <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Email</span><a href="mailto:${esc(s.contactPerson.email)}" class="font-bold text-bcs-blue hover:underline">${esc(s.contactPerson.email)}</a></div>
          </div>
        </div>

        <div class="rounded-2xl bg-white text-bcs-navy p-7 border-t-4 border-bcs-blue shadow-lg">
          <h3 class="text-[20px] font-extrabold text-bcs-navy mb-4">${esc(s.companyContact.heading)}</h3>
          <div class="grid grid-cols-2 gap-4 text-[14.5px]">
            <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Email</span><a href="mailto:${esc(s.companyContact.email)}" class="font-bold text-bcs-blue hover:underline">${esc(s.companyContact.email)}</a></div>
            <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Website</span><a href="${esc(s.companyContact.website)}" target="_blank" rel="noopener noreferrer" class="font-bold text-bcs-blue hover:underline">${esc(s.companyContact.website)}</a></div>
            <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Ethiopia</span><a href="tel:+251928592222" class="font-bold text-bcs-blue hover:underline">${esc(s.companyContact.ethiopia)}</a></div>
            <div><span class="block text-[10px] font-bold uppercase tracking-wider text-bcs-gold">Dubai</span><a href="tel:+971567245699" class="font-bold text-bcs-blue hover:underline">${esc(s.companyContact.dubai)}</a></div>
          </div>
          <div class="mt-5 pt-4 border-t border-slate-200 text-[13px] text-slate-600">
            For more details and other solutions, visit <a href="${esc(s.companyContact.website)}" target="_blank" rel="noopener noreferrer" class="font-bold text-bcs-blue underline">${esc(s.companyContact.website)}</a>
          </div>
        </div>
      </div>
    </div>

    <div class="relative h-[54px] bg-[rgb(28,72,97)] border-t-2 border-bcs-yellow px-12 flex items-center justify-between text-xs text-slate-200 shrink-0">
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
    <span class="w-8 h-8 rounded-lg bg-bcs-blue text-bcs-yellow font-extrabold text-xs grid place-items-center shrink-0">${String(s.id).padStart(2, "0")}</span>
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
  <title>Presentation Deck | ${esc(BRAND.brandName)}</title>
  <meta name="description" content="15-slide executive presentation deck for BCS | Banking and Corporate Services — Enterprise ERP Solutions (Odoo & Oracle).">
  <link rel="icon" href="${BRAND.logoRel}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
  <style>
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
<body class="bg-slate-900 text-white antialiased min-h-screen">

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
          <h2 class="text-xl font-extrabold text-bcs-navy">BCS Executive Presentation (${SLIDES.length} Slides)</h2>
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
