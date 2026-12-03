import re, html, pathlib, sys, json

PRINT_MODE = "--print" in sys.argv
PAGES_MAP = {}
if "--pages-json" in sys.argv:
    idx = sys.argv.index("--pages-json")
    if idx + 1 < len(sys.argv):
        p = pathlib.Path(sys.argv[idx + 1])
        if p.exists():
            PAGES_MAP = json.loads(p.read_text(encoding="utf-8"))

root = pathlib.Path(__file__).resolve().parent.parent
SRC = root / "BCS Profile Content (Odoo-First).md"
ASSET_PREFIX = "/assets" if PRINT_MODE else "assets"

def esc(s):
    s = html.escape(s.strip(), quote=False)
    return re.sub(r"\*\*(.+?)\*\*", r'<strong class="font-semibold text-bcs-navy">\1</strong>', s)

def esc_dark(s):
    s = html.escape(s.strip(), quote=False)
    return re.sub(r"\*\*(.+?)\*\*", r'<strong class="font-bold text-bcs-yellow">\1</strong>', s)

def plain(s):
    return re.sub(r"\*\*(.+?)\*\*", r"\1", s).strip()

def cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]

def parse(path):
    L = path.read_text(encoding="utf-8").splitlines()
    out, i = [], 0
    while i < len(L):
        l = L[i]
        if not l.strip():
            i += 1; continue
        m = re.match(r"^(#{1,4}) (.*)", l)
        if m:
            out.append(("h", len(m.group(1)), m.group(2).strip())); i += 1
        elif l.startswith("|"):
            rows = []
            while i < len(L) and L[i].startswith("|"):
                rows.append(L[i]); i += 1
            out.append(("table", cells(rows[0]), [cells(r) for r in rows[2:]]))
        elif l.startswith("- "):
            items = []
            while i < len(L) and L[i].startswith("- "):
                items.append(L[i][2:].strip()); i += 1
            out.append(("ul", items))
        else:
            out.append(("p", l.strip())); i += 1
    return out

blocks = parse(SRC)

ICONS = {
    "manufacturing": '<path d="M3 21V9l6 4V9l6 4V5h3v16z"/>',
    "supply": '<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
    "finance": '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    "budget": '<circle cx="12" cy="12" r="9"/><path d="M12 12V3M12 12l6 6"/>',
    "sales": '<circle cx="9" cy="8" r="3.5"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 100-6M22 20c0-3-2-5-5-5"/>',
    "analytics": '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 15l3-4 3 2 4-6"/>',
    "roles": '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    "default": '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
}

def icon_for(t):
    t = t.lower()
    for k, key in [
        ("manufactur", "manufacturing"), ("supply", "supply"), ("inventory", "supply"),
        ("finance", "finance"), ("budget", "budget"), ("sales", "sales"),
        ("analytics", "analytics"), ("planning, projects", "budget"), ("roles", "roles")
    ]:
        if k in t:
            return ICONS[key]
    return ICONS["default"]

def svg(p, cls="w-5 h-5"):
    return f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>'

def grid_wrap(n):
    if PRINT_MODE:
        if n in (2, 4, 6, 10):
            return "grid grid-cols-2 gap-3.5"
        if n == 5:
            return "grid grid-cols-6 gap-3.5"
        if n == 3:
            return "grid grid-cols-3 gap-3.5"
        return "grid grid-cols-2 gap-3.5"
    if n in (2, 4, 10):
        return "grid grid-cols-1 md:grid-cols-2 gap-5"
    if n == 5:
        return "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
    return "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"

def grid_span(idx, n):
    if PRINT_MODE:
        if n == 5:
            return "col-span-3" if idx < 2 else "col-span-2"
        return ""
    if n == 3 and idx == 0:
        return "md:col-span-2 lg:col-span-1"
    if n == 5:
        if idx == 0:
            return "md:col-span-2 lg:col-span-3"
        if idx == 1:
            return "lg:col-span-3"
        return "lg:col-span-2"
    return ""

def render_spec_panel(h, data):
    rows_html = []
    if PRINT_MODE:
        for idx, (a, b) in enumerate(data):
            zebra = "bg-white" if idx % 2 == 0 else "bg-slate-50/70"
            rnd = "rounded-b-[7px]" if idx == len(data) - 1 else ""
            rows_html.append(
                f'<div class="spec-row grid grid-cols-12 gap-4 px-4 py-2.5 {zebra} {rnd}">'
                f'<div class="col-span-4 font-semibold text-bcs-blue text-[9.3pt] leading-snug">{esc(a)}</div>'
                f'<div class="col-span-8 text-slate-700 text-[9.2pt] leading-relaxed">{esc(b)}</div>'
                f'</div>'
            )
        keep_panel = "avoid-break" if len(data) <= 4 else ""
        return (
            f'<div class="spec-panel {keep_panel} rounded-lg border border-slate-200 bg-white divide-y divide-slate-200">'
            f'<div class="spec-head rounded-t-[7px] grid grid-cols-12 gap-4 px-4 py-2 bg-bcs-blue text-white text-[10px] font-bold uppercase tracking-wider">'
            f'<div class="col-span-4">{esc(h[0])}</div>'
            f'<div class="col-span-8">{esc(h[1])}</div>'
            f'</div>'
            + "".join(rows_html) +
            '</div>'
        )

    for idx, (a, b) in enumerate(data):
        zebra = "bg-white" if idx % 2 == 0 else "bg-slate-50/60"
        rows_html.append(
            f'<div class="spec-row grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 px-5 sm:px-6 py-4 {zebra} hover:bg-bcs-cream/40 transition-colors">'
            f'<div class="md:col-span-4 font-semibold text-bcs-blue text-[0.95rem]">{esc(a)}</div>'
            f'<div class="md:col-span-8 text-slate-700 text-[0.94rem] leading-relaxed">{esc(b)}</div>'
            f'</div>'
        )
    return (
        '<div class="spec-panel rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden divide-y divide-slate-200">'
        f'<div class="spec-head hidden md:grid md:grid-cols-12 gap-6 px-6 py-3 bg-bcs-blue text-white text-xs font-bold uppercase tracking-wider">'
        f'<div class="md:col-span-4">{esc(h[0])}</div>'
        f'<div class="md:col-span-8">{esc(h[1])}</div>'
        f'</div>'
        + "".join(rows_html) +
        '</div>'
    )

def render_matrix_panel(h, data):
    rows_html = []
    is_gov = (h[0] == "Level")
    if PRINT_MODE:
        c2_cls = "col-span-4" if is_gov else "col-span-3"
        c3_cls = "col-span-5" if is_gov else "col-span-6"
        for idx, row in enumerate(data):
            zebra = "bg-white" if idx % 2 == 0 else "bg-slate-50/70"
            rnd = "rounded-b-[7px]" if idx == len(data) - 1 else ""
            c2_val = esc(row[1]) if is_gov else f'<span class="inline-block rounded-full bg-bcs-blue/10 text-bcs-blue text-[10px] font-bold px-2 py-0.5">{esc(row[1])}</span>'
            rows_html.append(
                f'<div class="spec-row grid grid-cols-12 gap-4 px-4 py-2.5 {zebra} {rnd}">'
                f'<div class="col-span-3 font-bold text-bcs-navy text-[9.2pt] leading-snug">{esc(row[0])}</div>'
                f'<div class="{c2_cls} text-slate-700 text-[9.1pt] leading-relaxed">{c2_val}</div>'
                f'<div class="{c3_cls} text-slate-700 text-[9.1pt] leading-relaxed">{esc(row[2])}</div>'
                f'</div>'
            )
        keep_panel = "avoid-break" if len(data) <= 4 else ""
        return (
            f'<div class="spec-panel {keep_panel} rounded-lg border border-slate-200 bg-white divide-y divide-slate-200">'
            f'<div class="spec-head rounded-t-[7px] grid grid-cols-12 gap-4 px-4 py-2 bg-bcs-navy text-white text-[10px] font-bold uppercase tracking-wider border-b-2 border-bcs-yellow">'
            f'<div class="col-span-3">{esc(h[0])}</div>'
            f'<div class="{c2_cls}">{esc(h[1])}</div>'
            f'<div class="{c3_cls}">{esc(h[2])}</div>'
            f'</div>'
            + "".join(rows_html) +
            '</div>'
        )

    for idx, row in enumerate(data):
        zebra = "bg-white" if idx % 2 == 0 else "bg-slate-50/60"
        c2_cls = "md:col-span-4" if is_gov else "md:col-span-3"
        c3_cls = "md:col-span-5" if is_gov else "md:col-span-6"
        c2_val = esc(row[1]) if is_gov else f'<span class="inline-block rounded-full bg-bcs-blue/10 text-bcs-blue text-xs font-bold px-2.5 py-0.5">{esc(row[1])}</span>'
        rows_html.append(
            f'<div class="spec-row grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-5 sm:px-6 py-4 {zebra}">'
            f'<div class="md:col-span-3 font-bold text-bcs-navy text-[0.95rem]">{esc(row[0])}</div>'
            f'<div class="{c2_cls} text-slate-700 text-[0.93rem]"><span class="md:hidden block text-[11px] font-bold uppercase tracking-wider text-bcs-gold mb-0.5">{esc(h[1])}</span>{c2_val}</div>'
            f'<div class="{c3_cls} text-slate-700 text-[0.93rem]"><span class="md:hidden block text-[11px] font-bold uppercase tracking-wider text-bcs-gold mb-0.5">{esc(h[2])}</span>{esc(row[2])}</div>'
            f'</div>'
        )
    c2_h = "md:col-span-4" if is_gov else "md:col-span-3"
    c3_h = "md:col-span-5" if is_gov else "md:col-span-6"
    return (
        '<div class="spec-panel rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden divide-y divide-slate-200">'
        f'<div class="spec-head hidden md:grid md:grid-cols-12 gap-6 px-6 py-3 bg-bcs-navy text-white text-xs font-bold uppercase tracking-wider border-b-2 border-bcs-yellow">'
        f'<div class="md:col-span-3">{esc(h[0])}</div>'
        f'<div class="{c2_h}">{esc(h[1])}</div>'
        f'<div class="{c3_h}">{esc(h[2])}</div>'
        f'</div>'
        + "".join(rows_html) +
        '</div>'
    )

def render_lifecycle_stepper(h, data):
    cards = []
    for idx, row in enumerate(data):
        num = idx + 1
        title_txt = re.sub(r"^\d+\.\s*", "", row[0])
        if PRINT_MODE:
            span = "col-span-3" if idx < 2 else "col-span-2"
            pad = "p-3.5"
            title_cls = "text-[10pt]"
            body_cls = "text-[8.8pt]"
        else:
            span = "sm:col-span-2 lg:col-span-1" if idx == 0 else ""
            pad = "p-5"
            title_cls = "text-base"
            body_cls = "text-sm"
        cards.append(
            f'<article class="card {span} flex flex-col justify-between rounded-xl border border-slate-200 bg-white {pad} shadow-xs hover:shadow-md hover:border-bcs-yellow/80 transition-all relative overflow-hidden">'
            f'<div class="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-bcs-blue to-bcs-yellow"></div>'
            f'<div>'
            f'<div class="flex items-center gap-2 mb-2.5">'
            f'<span class="w-7 h-7 rounded-lg bg-bcs-blue text-bcs-yellow font-extrabold text-xs grid place-items-center shrink-0">{num}</span>'
            f'<h5 class="font-bold text-bcs-navy {title_cls} leading-snug">{esc(title_txt)}</h5>'
            f'</div>'
            f'<div class="mb-3">'
            f'<span class="block text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold mb-0.5">{esc(h[1])}</span>'
            f'<p class="{body_cls} text-slate-600 leading-relaxed">{esc(row[1])}</p>'
            f'</div>'
            f'</div>'
            f'<div class="pt-2.5 border-t border-slate-100">'
            f'<span class="block text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold mb-1">{esc(h[2])}</span>'
            f'<span class="inline-block rounded-md bg-bcs-cream border border-bcs-yellow/50 text-bcs-navy text-[11px] font-bold px-2 py-0.5">{esc(row[2])}</span>'
            f'</div>'
            f'</article>'
        )
    wrap_cls = "grid grid-cols-6 gap-3" if PRINT_MODE else "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
    return f'<div class="{wrap_cls}">' + "".join(cards) + '</div>'

def render_table(h, data, cur_h3):
    if len(h) == 2 and any(cur_h3.startswith(p) for p in ("5.4", "5.5", "6.3", "6.4")):
        return render_spec_panel(h, data)
    if len(h) == 3 and h[0] in ("Level", "Role"):
        return render_matrix_panel(h, data)
    if len(h) == 3 and h[0] == "Phase":
        return render_lifecycle_stepper(h, data)

    n = len(data)
    wrap_cls = grid_wrap(n)
    cards = []
    pad = "p-3.5" if PRINT_MODE else "p-5 sm:p-6"
    body_txt = "text-[9.2pt]" if PRINT_MODE else "text-[0.94rem]"

    if len(h) == 2:
        numbered = cur_h3.startswith("5.2")
        for idx, (a, b) in enumerate(data):
            span = grid_span(idx, n)
            num_badge = (
                f'<span class="shrink-0 w-6 h-6 rounded-md bg-bcs-blue/10 text-bcs-blue font-bold text-[11px] grid place-items-center">{idx+1:02d}</span>'
                if numbered else
                '<span class="w-8 h-1 rounded-full bg-bcs-yellow mb-2.5 block"></span>'
            )
            h5_cls = "text-[9.8pt]" if PRINT_MODE else "text-[1.03rem]"
            title_row = (
                f'<div class="flex items-start gap-2.5 mb-1.5">{num_badge}<h5 class="font-bold text-bcs-blue {h5_cls} leading-snug">{esc(a)}</h5></div>'
                if numbered else
                f'{num_badge}<h5 class="font-bold text-bcs-blue {h5_cls} leading-snug mb-1.5">{esc(a)}</h5>'
            )
            cards.append(
                f'<article class="card {span} h-full flex flex-col rounded-xl border border-slate-200 bg-white {pad} shadow-xs hover:shadow-md hover:border-bcs-yellow transition-all">'
                f'{title_row}'
                f'<p class="{body_txt} text-slate-600 leading-relaxed">{esc(b)}</p>'
                f'</article>'
            )
    else:
        is_platforms = (h[0] == "Platform")
        for idx, row in enumerate(data):
            span = grid_span(idx, n)
            is_odoo_highlight = (is_platforms or h[0] == "Partner") and row[0].startswith("Odoo")
            border_cls = "border-bcs-yellow ring-1 ring-bcs-yellow/40 bg-bcs-cream/30" if is_odoo_highlight else "border-slate-200 bg-white"
            top_bar = "bg-bcs-yellow" if is_odoo_highlight else "bg-bcs-blue"

            badge = ""
            rest = list(zip(h[1:], row[1:]))
            if h[1] in ("Status", "Industry"):
                badge = f'<span class="inline-block self-start rounded-full bg-bcs-blue text-bcs-yellow text-[10px] font-bold px-2.5 py-0.5 mb-2 tracking-wide">{esc(row[1])}</span>'
                rest = list(zip(h[2:], row[2:]))
            elif is_platforms and is_odoo_highlight:
                badge = '<span class="inline-block self-start rounded-full bg-bcs-yellow text-bcs-navy text-[10px] font-extrabold px-2.5 py-0.5 mb-2 uppercase tracking-wider">Lead Enterprise ERP</span>'

            fields = []
            for lab, val in rest:
                fields.append(
                    f'<div class="mt-2 pt-2 border-t border-slate-100 first:mt-0 first:pt-0 first:border-t-0">'
                    f'<span class="block text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold mb-0.5">{esc(lab)}</span>'
                    f'<p class="{body_txt} text-slate-700 leading-relaxed">{esc(val)}</p>'
                    f'</div>'
                )

            h5_cls = "text-[10pt]" if PRINT_MODE else "text-[1.06rem]"
            cards.append(
                f'<article class="card {span} h-full flex flex-col rounded-xl border {border_cls} {pad} shadow-xs hover:shadow-md transition-all relative overflow-hidden">'
                f'<div class="absolute top-0 inset-x-0 h-1 {top_bar}"></div>'
                f'<h5 class="font-bold text-bcs-navy {h5_cls} leading-snug mb-1.5">{esc(row[0])}</h5>'
                f'{badge}'
                f'<div class="flex-1 flex flex-col justify-between gap-1.5">{"".join(fields)}</div>'
                f'</article>'
            )

    return f'<div class="{wrap_cls}">' + "".join(cards) + '</div>'

def render_ul(items):
    if all(re.match(r"^\*\*.+?:\*\*", it) for it in items):
        n = len(items)
        wrap_cls = grid_wrap(n)
        cards = []
        pad = "p-3.5" if PRINT_MODE else "p-5"
        h5_cls = "text-[9.8pt]" if PRINT_MODE else "text-[1.02rem]"
        p_cls = "text-[9.1pt]" if PRINT_MODE else "text-[0.93rem]"
        for idx, it in enumerate(items):
            m = re.match(r"^\*\*(.+?):\*\*\s*(.*)", it)
            span = grid_span(idx, n)
            cards.append(
                f'<article class="card {span} h-full flex flex-col rounded-xl border border-slate-200 border-l-4 border-l-bcs-yellow bg-white {pad} shadow-xs hover:shadow-md transition-all">'
                f'<h5 class="font-bold text-bcs-blue {h5_cls} leading-snug mb-1">{esc(m.group(1))}</h5>'
                f'<p class="{p_cls} text-slate-600 leading-relaxed">{esc(m.group(2))}</p>'
                f'</article>'
            )
        return f'<div class="{wrap_cls}">' + "".join(cards) + '</div>'
    return '<ul class="list-disc pl-5 space-y-1.5 text-slate-700">' + "".join(f"<li>{esc(i)}</li>" for i in items) + '</ul>'

def render_phase(title, inner):
    num = re.search(r"Phase (\d)", title).group(1)
    obj, acts, dels, mode = "", [], [], None
    for b in inner:
        if b[0] == "p":
            t = b[1]
            if t.startswith("**Objective:**"):
                obj = t.replace("**Objective:**", "").strip()
            elif t.startswith("**Key activities**"):
                mode = "a"
            elif t.startswith("**Gate exit deliverables**"):
                mode = "d"
        elif b[0] == "ul":
            (acts if mode == "a" else dels).extend(b[1])

    p_sz = "text-[9.1pt]" if PRINT_MODE else "text-[0.94rem]"
    act_li = "".join(f'<li class="flex items-start gap-2 {p_sz} text-slate-700"><span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-bcs-yellow shrink-0"></span><span>{esc(a)}</span></li>' for a in acts)
    del_chips = "".join(f'<span class="inline-flex items-center rounded-md bg-bcs-bg border border-slate-200 border-l-3 border-l-bcs-yellow px-2.5 py-1 text-[11px] font-medium text-bcs-navy">{esc(d)}</span>' for d in dels)

    if PRINT_MODE:
        return (
            f'<article class="phase-card relative pl-10" id="phase-{num}">'
            f'<div class="absolute left-0 top-4 w-7 h-7 rounded-full bg-bcs-yellow text-bcs-navy font-extrabold text-xs grid place-items-center ring-3 ring-white z-10">{num}</div>'
            f'<div class="rounded-xl border border-slate-200 bg-white p-4">'
            f'<div class="flex flex-row items-start justify-between gap-4">'
            f'<div class="w-7/12">'
            f'<h3 class="text-[11pt] font-bold text-bcs-navy mb-1.5">{esc(title)}</h3>'
            f'<p class="text-[9.2pt] text-slate-700 mb-2.5"><strong class="font-bold text-bcs-blue">Objective:</strong> {esc(obj)}</p>'
            f'<h6 class="text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold mb-1">Key activities</h6>'
            f'<ul class="space-y-1">{act_li}</ul>'
            f'</div>'
            f'<div class="w-5/12 border-l border-slate-200 pl-4">'
            f'<h6 class="text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold mb-1.5">Gate exit deliverables</h6>'
            f'<div class="flex flex-wrap gap-1.5">{del_chips}</div>'
            f'</div>'
            f'</div>'
            f'</div>'
            f'</article>'
        )

    return (
        f'<article class="phase-card relative pl-10 sm:pl-14" id="phase-{num}">'
        f'<div class="absolute left-0 top-5 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-bcs-yellow text-bcs-navy font-extrabold text-sm sm:text-base grid place-items-center ring-4 ring-white shadow-sm z-10">{num}</div>'
        f'<div class="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs hover:shadow-md transition-shadow">'
        f'<div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">'
        f'<div class="lg:w-7/12">'
        f'<h3 class="text-lg sm:text-xl font-bold text-bcs-navy mb-2">{esc(title)}</h3>'
        f'<p class="text-[0.95rem] text-slate-700 mb-4"><strong class="font-bold text-bcs-blue">Objective:</strong> {esc(obj)}</p>'
        f'<h6 class="text-[11px] font-bold uppercase tracking-wider text-bcs-gold mb-2">Key activities</h6>'
        f'<ul class="space-y-1.5">{act_li}</ul>'
        f'</div>'
        f'<div class="lg:w-5/12 lg:border-l lg:border-slate-200 lg:pl-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">'
        f'<h6 class="text-[11px] font-bold uppercase tracking-wider text-bcs-gold mb-2.5">Gate exit deliverables</h6>'
        f'<div class="flex flex-wrap gap-2">{del_chips}</div>'
        f'</div>'
        f'</div>'
        f'</div>'
        f'</article>'
    )

ALL_NAV = [
    ("s1", "1. Overview"),
    ("s2", "2. Value Proposition"),
    ("s3", "3. Why Choose BCS"),
    ("s4", "4. Enterprise ERP"),
    ("s5", "5. Odoo ERP"),
    ("s6", "6. Oracle ERP"),
    ("s7", "7. Project Approach"),
    ("s8", "8. Five-Phase Methodology"),
    ("s9", "9. Banking & Payments"),
    ("s10", "10. Global Partners"),
    ("s11", "11. Track Record"),
    ("contact", "12. Contact BCS"),
]

TOP_NAV = [
    ("s1", "Overview"),
    ("s5", "Odoo ERP"),
    ("s6", "Oracle ERP"),
    ("s7", "Approach"),
    ("s9", "Banking"),
    ("downloads", "Downloads"),
    ("contact", "Contact"),
]

title = blocks[0][2]
meta = blocks[1][1]
tagline = blocks[2][1]
body, toc_items, secn, sec_open = [], [], 0, False
cur_h3 = ""
n = len(blocks)
i = 3
phases_open = False

while i < n:
    b = blocks[i]
    if b[0] == "h":
        lvl, t = b[1], b[2]
        if lvl == 2:
            if phases_open:
                body.append("</div>"); phases_open = False
            if sec_open:
                body.append("</div></section>")
            secn += 1
            heading = re.sub(r"^\d+\. ", "", t)
            toc_items.append((f"s{secn}", secn, heading))
            is_odoo = heading.startswith("Odoo")

            if PRINT_MODE:
                pad_y = "py-5"
                container = "px-0"
                sec_bg = "bg-bcs-cream/40 border-t-4 border-bcs-yellow p-4 rounded-xl" if is_odoo else ("bg-white border-t border-slate-200" if secn > 1 else "bg-white")
                badge = '<span class="inline-block mb-3 rounded-full bg-bcs-navy text-bcs-yellow text-[10px] font-bold uppercase tracking-widest px-3 py-0.5">Lead Enterprise ERP</span>' if is_odoo else ""
                num_cls = "w-9 h-9 rounded-lg bg-bcs-blue text-bcs-yellow font-extrabold text-sm grid place-items-center shrink-0"
                h2_cls = "text-[16pt] font-extrabold text-bcs-navy tracking-tight leading-tight"
                hdr_cls = "keep-with-next flex items-center gap-3 pb-2.5 mb-3.5 border-b border-slate-200"
            else:
                pad_y = "py-14 sm:py-20"
                container = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
                if is_odoo:
                    sec_bg = "bg-gradient-to-b from-bcs-cream/70 via-white to-white border-t-4 border-bcs-yellow"
                    badge = '<span class="inline-block mb-5 rounded-full bg-bcs-navy text-bcs-yellow text-xs font-bold uppercase tracking-widest px-3.5 py-1">Lead Enterprise ERP</span>'
                elif secn % 2 == 0:
                    sec_bg = "bg-bcs-bg border-t border-slate-200/70"
                    badge = ""
                else:
                    sec_bg = "bg-white border-t border-slate-200/70"
                    badge = ""
                num_cls = "w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-bcs-blue text-bcs-yellow font-extrabold text-lg sm:text-xl grid place-items-center shrink-0 shadow-sm"
                h2_cls = "text-2xl sm:text-3xl font-extrabold text-bcs-navy tracking-tight leading-tight"
                hdr_cls = "flex items-center gap-4 pb-4 mb-6 border-b border-slate-200"

            body.append(
                f'<section class="{pad_y} {sec_bg}" id="s{secn}" data-sec>'
                f'<div class="{container}">'
                f'<div class="{hdr_cls}">'
                f'<span class="{num_cls}">{secn:02d}</span>'
                f'<h2 class="{h2_cls}">{esc(heading)}</h2>'
                f'</div>'
                f'{badge}'
            )
            cur_h3 = ""
            sec_open = True
        elif lvl == 3 and re.search(r"Phase \d:", t):
            if not phases_open:
                rail = "before:left-3.5" if PRINT_MODE else "before:left-4 sm:before:left-5"
                gap = "space-y-3.5 mt-4" if PRINT_MODE else "space-y-6 mt-6"
                body.append(f'<div class="relative {gap} before:content-[\'\'] before:absolute {rail} before:top-5 before:bottom-5 before:w-0.5 before:bg-gradient-to-b before:from-bcs-yellow before:to-bcs-blue">')
                phases_open = True
            inner = []
            i += 1
            while i < n and blocks[i][0] != "h":
                inner.append(blocks[i]); i += 1
            body.append(render_phase(t, inner)); continue
        elif lvl == 3:
            if phases_open:
                body.append("</div>"); phases_open = False
            cur_h3 = t
            h3_cls = "mt-5 mb-2.5 pl-3 border-l-4 border-bcs-yellow text-[12pt] font-bold text-bcs-blue" if PRINT_MODE else "mt-10 mb-4 pl-3.5 border-l-4 border-bcs-yellow text-lg sm:text-xl font-bold text-bcs-blue tracking-tight"
            body.append(f'<h3 class="{h3_cls}">{esc(t)}</h3>')
        else:
            h4_cls = "flex items-center gap-2.5 mt-4 mb-2 text-[10.5pt] font-bold text-bcs-navy" if PRINT_MODE else "flex items-center gap-3 mt-8 mb-3 text-base sm:text-lg font-bold text-bcs-navy"
            ico_box = "w-7 h-7 rounded-md" if PRINT_MODE else "w-9 h-9 rounded-lg"
            ico_svg = "w-4 h-4" if PRINT_MODE else "w-5 h-5"
            body.append(
                f'<h4 class="{h4_cls}">'
                f'<span class="{ico_box} bg-bcs-blue text-bcs-yellow grid place-items-center shrink-0 shadow-xs">{svg(icon_for(t), ico_svg)}</span>'
                f'<span>{esc(t)}</span></h4>'
            )
    elif b[0] == "table":
        body.append(render_table(b[1], b[2], cur_h3))
    elif b[0] == "ul":
        body.append(render_ul(b[1]))
    else:
        t = b[1]
        if t.startswith("**") and t.endswith("**") and t.count("**") == 2:
            ban_pad = "mt-4 px-5 py-3.5 text-[10.5pt]" if PRINT_MODE else "mt-8 px-6 py-5 sm:px-8 sm:py-6 text-base sm:text-lg"
            body.append(
                f'<div class="avoid-break rounded-xl bg-gradient-to-r from-bcs-navy to-bcs-blue text-white border-l-4 border-bcs-yellow {ban_pad} shadow-sm">{esc_dark(t)}</div>'
            )
        elif cur_h3 == "3.1 Our Values":
            p_cls = "px-4 py-3 text-[9.5pt]" if PRINT_MODE else "px-5 py-4"
            body.append(
                f'<div class="avoid-break rounded-r-xl border-l-4 border-bcs-yellow bg-slate-50 {p_cls} text-slate-700 leading-relaxed max-w-4xl">{esc(t)}</div>'
            )
        else:
            next_is_block = (i + 1 < n and blocks[i + 1][0] in ("table", "ul"))
            keep_intro = "keep-with-next" if (PRINT_MODE and next_is_block and len(t) < 240) else ""
            p_cls = f"{keep_intro} text-[9.6pt] leading-relaxed my-2" if PRINT_MODE else "text-[0.98rem] leading-relaxed max-w-4xl my-3.5"
            body.append(f'<p class="text-slate-700 {p_cls}">{esc(t)}</p>')
    i += 1

if phases_open:
    body.append("</div>")
body.append("</div></section>")

toc_items.append(("contact", 12, "Contact BCS"))

if PRINT_MODE:
    toc_cards_html = "".join(
        f'<div class="flex items-center gap-3 rounded-xl border border-slate-200 bg-bcs-bg/60 px-3.5 py-2.5">'
        f'<span class="w-8 h-8 rounded-lg bg-bcs-blue text-bcs-yellow font-extrabold text-xs grid place-items-center shrink-0">{num:02d}</span>'
        f'<span class="flex-1 text-[9.6pt] font-semibold text-bcs-navy leading-snug">{esc(lbl)}</span>'
        + (f'<span class="shrink-0 rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-bold text-bcs-blue tabular-nums">p. {PAGES_MAP[sid]:02d}</span>' if sid in PAGES_MAP else f'<span class="toc-page hidden" data-target="{sid}"></span>') +
        f'</div>'
        for sid, num, lbl in toc_items
    )
else:
    toc_cards_html = "".join(
        f'<a href="#{sid}" class="group flex items-center gap-3.5 rounded-xl border border-slate-200 bg-bcs-bg/60 px-4 py-3.5 hover:bg-white hover:border-bcs-yellow hover:shadow-sm transition-all">'
        f'<span class="w-9 h-9 rounded-lg bg-bcs-blue text-bcs-yellow font-extrabold text-xs grid place-items-center shrink-0 group-hover:bg-bcs-yellow group-hover:text-bcs-navy transition-colors">{num:02d}</span>'
        f'<span class="flex-1 text-sm font-semibold text-bcs-navy leading-snug group-hover:text-bcs-blue">{esc(lbl)}</span>'
        f'<svg class="w-4 h-4 text-slate-400 group-hover:text-bcs-blue group-hover:translate-x-0.5 transition-all shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clip-rule="evenodd"/></svg>'
        f'</a>'
        for sid, num, lbl in toc_items
    )

top_nav_html = "".join(
    f'<a href="#{s}" class="nav-link px-2 xl:px-3 py-1.5 rounded-full text-[12.5px] xl:text-[13px] font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0">{esc(t)}</a>'
    for s, t in TOP_NAV
)
outline_nav_html = "".join(
    f'<a href="#{s}" class="outline-link block rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-bcs-navy hover:bg-bcs-bg hover:border-slate-200 transition-colors">{esc(t)}</a>'
    for s, t in ALL_NAV
)
mobile_nav_html = "".join(
    f'<a href="#{s}" class="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-100 hover:bg-white/10 hover:text-bcs-yellow transition-colors">{esc(t)}</a>'
    for s, t in ALL_NAV
)

stats = [
    ("100", "Odoo core applications"),
    ("16,000+", "Odoo community modules"),
    ("2", "World-leading ERP partners: Odoo and Oracle"),
]
stats_html = "".join(
    f'<div class="rounded-xl bg-white border border-slate-200 border-b-4 border-b-bcs-yellow px-5 py-4 shadow-sm">'
    f'<b class="block text-2xl sm:text-3xl font-extrabold text-bcs-navy tracking-tight">{a}</b>'
    f'<span class="block text-xs sm:text-[13px] text-slate-600 mt-0.5">{b}</span>'
    f'</div>'
    for a, b in stats
)

title_parts = [p.strip() for p in title.split(":", 1)]
title_main = title_parts[0]
title_sub = title_parts[1] if len(title_parts) > 1 else ""

if PRINT_MODE:
    page = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(plain(title))}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{ASSET_PREFIX}/css/styles.css">
</head>
<body class="antialiased bg-white">
<main id="top">
  <!-- Page 1: Full-Bleed A4 Cover -->
  <section class="hero-bg relative text-white overflow-hidden h-[297mm] flex flex-col justify-between" style="break-after: page;">
    <div class="hero-grid-pattern absolute inset-0 pointer-events-none"></div>

    <div class="relative bg-[rgb(28,72,97)] border-b-2 border-bcs-yellow px-12 py-6 flex items-center justify-between">
      <img src="{ASSET_PREFIX}/img/logo.png" alt="BCS | Banking and Corporate Services" class="h-13 w-auto">
      <span class="text-xs font-bold uppercase tracking-widest text-bcs-yellow">Company Profile &middot; {esc(meta)}</span>
    </div>

    <div class="relative px-12 py-10 flex-1 flex flex-col justify-center">
      <p class="inline-flex self-start items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-bcs-yellow mb-6">
        Company Profile - Enterprise ERP Solutions &middot; Ethiopia &amp; Africa
      </p>
      <h1 class="tracking-tight leading-[1.15] max-w-4xl">
        <span class="block text-[2.55rem] font-extrabold text-white">{esc(title_main)}</span>
        {f'<span class="block text-[1.75rem] font-bold text-bcs-yellow mt-3">{esc(title_sub)}</span>' if title_sub else ''}
      </h1>
      <div class="w-20 h-1.5 rounded-full bg-bcs-yellow my-7"></div>
      <p class="text-[1.12rem] text-slate-100/95 leading-relaxed max-w-2xl">{esc(tagline)}</p>
      <p class="text-sm font-semibold text-slate-300 mt-5">{esc(meta)}</p>
    </div>

    <div class="relative bg-bcs-bg/95 border-t-2 border-bcs-yellow/60 px-12 py-7">
      <div class="grid grid-cols-3 gap-4">
        {stats_html}
      </div>
    </div>
  </section>

  <!-- Page 2: Table of Contents -->
  <section class="py-4 bg-white" id="toc" style="break-before: page; break-after: page;">
    <div class="flex items-end justify-between gap-4 pb-3 mb-5 border-b-2 border-bcs-blue">
      <div>
        <p class="text-[10px] font-bold uppercase tracking-widest text-bcs-gold mb-1">Document Index</p>
        <h2 class="text-2xl font-extrabold text-bcs-navy tracking-tight">Table of Contents</h2>
      </div>
      <p class="text-xs font-medium text-slate-500">12 Sections &middot; Enterprise ERP &amp; Banking Profile</p>
    </div>
    <div class="grid grid-cols-2 gap-3">
      {toc_cards_html}
    </div>
    <div class="mt-8 rounded-xl bg-bcs-bg border border-slate-200 border-l-4 border-l-bcs-yellow p-5">
      <p class="text-[10px] font-bold uppercase tracking-widest text-bcs-gold mb-1">About This Document</p>
      <p class="text-[9.5pt] text-slate-700 leading-relaxed">
        Prepared by <strong>BCS Services PLC</strong> (<strong>BCS | Banking and Corporate Services</strong>). This profile details our Enterprise ERP solutions built on <strong>Odoo ERP</strong> and <strong>Oracle ERP</strong>, our five-phase implementation methodology, banking and payment modernization capabilities, global technology partnerships, and verified client track record across Ethiopia and Africa.
      </p>
    </div>
  </section>

  {chr(10).join(body)}

  <section class="py-5 bg-white border-t border-slate-200" id="contact" data-sec>
    <div class="keep-with-next flex items-center gap-3 pb-2.5 mb-4 border-b border-slate-200">
      <span class="w-9 h-9 rounded-lg bg-bcs-blue text-bcs-yellow font-extrabold text-sm grid place-items-center shrink-0">12</span>
      <h2 class="text-[16pt] font-extrabold text-bcs-navy tracking-tight">Contact BCS</h2>
    </div>
    <div class="grid grid-cols-2 gap-4">
      <article class="card h-full rounded-xl border border-slate-200 bg-white p-4 relative overflow-hidden">
        <div class="absolute top-0 inset-x-0 h-1 bg-bcs-yellow"></div>
        <h5 class="font-bold text-bcs-navy text-[11pt] mb-0.5">Contact Person</h5>
        <p class="text-[10px] font-bold uppercase tracking-wider text-bcs-gold mb-2.5">For ERP Enquiries</p>
        <p class="text-[10pt] text-slate-800 mb-3"><strong class="font-bold text-bcs-navy">Mesay Alemayehu</strong>, Account Manager</p>
        <dl class="space-y-2 text-[9.3pt]">
          <div>
            <dt class="text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold">Phone</dt>
            <dd class="mt-0.5 font-semibold text-bcs-blue">+251 921 001155</dd>
          </div>
          <div>
            <dt class="text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold">Email</dt>
            <dd class="mt-0.5 font-semibold text-bcs-blue">mesay.alemayehu@followbcs.com</dd>
          </div>
        </dl>
      </article>

      <article class="card h-full rounded-xl border border-slate-200 bg-white p-4 relative overflow-hidden">
        <div class="absolute top-0 inset-x-0 h-1 bg-bcs-blue"></div>
        <h5 class="font-bold text-bcs-navy text-[11pt] mb-3">Company Contact</h5>
        <dl class="space-y-2 text-[9.3pt]">
          <div>
            <dt class="text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold">Email</dt>
            <dd class="mt-0.5 font-semibold text-bcs-blue">info@followbcs.com</dd>
          </div>
          <div>
            <dt class="text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold">Ethiopia</dt>
            <dd class="mt-0.5 font-semibold text-bcs-blue">+251928592222</dd>
          </div>
          <div>
            <dt class="text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold">Dubai</dt>
            <dd class="mt-0.5 font-semibold text-bcs-blue">+971567245699</dd>
          </div>
          <div>
            <dt class="text-[9.5px] font-bold uppercase tracking-wider text-bcs-gold">Website</dt>
            <dd class="mt-0.5 font-semibold text-bcs-blue">https://followbcs.com/</dd>
          </div>
        </dl>
      </article>
    </div>

    <div class="avoid-break mt-4 rounded-xl bg-gradient-to-r from-bcs-navy to-bcs-blue text-white border-l-4 border-bcs-yellow px-5 py-3.5">
      <p class="text-[9.8pt] text-slate-100">
        For more details and other solutions, visit our website:
        <strong class="font-bold text-bcs-yellow ml-1">https://followbcs.com/</strong>
      </p>
    </div>

    <footer class="avoid-break mt-6 rounded-xl bg-[rgb(28,72,97)] text-white border-t-4 border-bcs-yellow px-6 py-4 flex items-center justify-between">
      <img src="{ASSET_PREFIX}/img/logo.png" alt="BCS | Banking and Corporate Services" class="h-10 w-auto">
      <p class="text-xs text-slate-200">&copy; BCS Services PLC &middot; BCS | Banking and Corporate Services</p>
    </footer>
  </section>
</main>
</body>
</html>'''
    out_dir = root / "dist-print"
    out_dir.mkdir(exist_ok=True)
    out_file = out_dir / "profile-print.html"
    out_file.write_text(page, encoding="utf-8")
    print("ok print", len(page))
else:
    page = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(plain(title))}</title>
  <meta name="description" content="{html.escape(tagline[:155])}">
  <link rel="icon" href="assets/img/logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css?v=202604">
</head>
<body class="antialiased selection:bg-bcs-yellow selection:text-bcs-navy">

<header class="site-header sticky top-0 z-50 bg-[rgb(28,72,97)] border-b-2 border-bcs-yellow shadow-sm no-print">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-16 gap-4">
      <a href="#top" class="shrink-0 flex items-center">
        <img src="assets/img/logo.png" alt="BCS | Banking and Corporate Services" class="h-10 sm:h-11 w-auto rounded">
      </a>

      <nav class="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary navigation">
        {top_nav_html}
        <div class="relative ml-1.5 pl-1.5 border-l border-white/15 flex items-center gap-1.5">
          <button id="outline-menu-btn" type="button" aria-expanded="false" aria-controls="outline-panel"
            class="inline-flex items-center gap-1 rounded-full border border-bcs-yellow/60 bg-white/5 px-2.5 xl:px-3 py-1.5 text-xs font-semibold text-bcs-yellow hover:bg-bcs-yellow hover:text-bcs-navy transition-colors cursor-pointer whitespace-nowrap shrink-0">
            <span>All Sections</span>
            <svg class="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>
          </button>
          <a href="deck.html" class="inline-flex items-center gap-1.5 rounded-full bg-bcs-yellow px-3 xl:px-3.5 py-1.5 text-xs font-extrabold text-bcs-navy hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 shadow-xs">
            <span>Presentation</span>
          </a>
          <div id="outline-panel" class="hidden absolute right-0 top-full mt-3 w-[440px] rounded-xl bg-white border border-slate-200 shadow-xl p-4 z-50">
            <p class="text-[11px] font-bold uppercase tracking-wider text-bcs-gold px-2 mb-2">Document Contents (12 Sections)</p>
            <div class="grid grid-cols-2 gap-1">{outline_nav_html}</div>
          </div>
        </div>
      </nav>

      <button id="mobile-menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer"
        class="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-bcs-yellow hover:bg-white/10 focus:outline-none cursor-pointer">
        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    </div>

    <div id="mobile-drawer" class="hidden lg:hidden border-t border-white/15 py-3 pb-4">
      <div class="flex flex-wrap gap-2 mb-3 pb-3 border-b border-white/15">
        <a href="deck.html" class="inline-flex items-center justify-center rounded-lg bg-bcs-yellow px-3.5 py-2 text-xs font-extrabold text-bcs-navy">View Presentation Deck</a>
        <a href="#downloads" class="inline-flex items-center justify-center rounded-lg border border-bcs-yellow/60 px-3.5 py-2 text-xs font-bold text-bcs-yellow">Downloads (PDF &amp; PPTX)</a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-1">{mobile_nav_html}</div>
    </div>
  </div>
</header>

<main id="top">
  <section class="hero-bg relative text-white overflow-hidden">
    <div class="hero-grid-pattern absolute inset-0 pointer-events-none"></div>
    <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16">
      <p class="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-bcs-yellow mb-5">
        Company Profile - Enterprise ERP Solutions &middot; Ethiopia &amp; Africa
      </p>
      <h1 class="tracking-tight leading-[1.15] max-w-4xl">
        <span class="block text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white">{esc(title_main)}</span>
        {f'<span class="block text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-bcs-yellow mt-2.5">{esc(title_sub)}</span>' if title_sub else ''}
      </h1>
      <div class="w-20 h-1.5 rounded-full bg-bcs-yellow my-6"></div>
      <p class="text-base sm:text-xl text-slate-100/95 leading-relaxed max-w-3xl">{esc(tagline)}</p>
      <p class="text-sm text-slate-300 mt-4">{esc(meta)}</p>

      <div class="flex flex-wrap gap-3 mt-8">
        <a href="#s5" class="inline-flex items-center justify-center rounded-full bg-bcs-yellow px-6 py-3 text-sm sm:text-base font-bold text-bcs-navy shadow-md hover:bg-amber-300 transition-colors">Enterprise Odoo ERP</a>
        <a href="deck.html" class="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm sm:text-base font-bold text-bcs-navy shadow-md hover:bg-bcs-cream transition-colors">View Presentation Deck</a>
        <a href="#s6" class="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/5 px-5 py-3 text-sm sm:text-base font-semibold text-white hover:border-bcs-yellow hover:text-bcs-yellow transition-colors">Oracle ERP</a>
        <a href="#downloads" class="inline-flex items-center justify-center rounded-full border border-bcs-yellow/60 bg-white/5 px-5 py-3 text-sm sm:text-base font-semibold text-bcs-yellow hover:bg-bcs-yellow hover:text-bcs-navy transition-colors">Downloads</a>
      </div>
    </div>

    <div class="relative bg-bcs-bg/95 border-t border-bcs-yellow/40 py-6">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats_html}
        </div>
      </div>
    </div>
  </section>

  <section class="py-12 sm:py-16 bg-white" id="toc" aria-label="Table of Contents">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-4 mb-6 border-b border-slate-200">
        <div>
          <p class="text-[11px] font-bold uppercase tracking-widest text-bcs-gold mb-1">Document Index</p>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-bcs-navy tracking-tight">Table of Contents</h2>
        </div>
        <p class="text-sm text-slate-500">12 Sections &middot; Select any section to jump directly</p>
      </div>
      <nav aria-label="Table of contents" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {toc_cards_html}
      </nav>
    </div>
  </section>

  {chr(10).join(body)}

  <section class="py-12 sm:py-16 bg-white border-t border-slate-200 no-print" id="downloads" data-sec>
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-4 mb-7 border-b border-slate-200">
        <div>
          <p class="text-[11px] font-bold uppercase tracking-widest text-bcs-gold mb-1">Presentation &amp; Downloads</p>
          <h2 class="text-2xl sm:text-3xl font-extrabold text-bcs-navy tracking-tight">Executive Deck &amp; Offline Downloads</h2>
        </div>
        <p class="text-sm text-slate-500">Present online or download for offline sharing &amp; printing</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <a href="deck.html" class="group h-full flex flex-col justify-between rounded-xl border-2 border-bcs-yellow bg-bcs-cream/40 p-5 shadow-xs hover:shadow-md transition-all">
          <div>
            <span class="inline-block rounded-full bg-bcs-yellow text-bcs-navy text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 mb-3">Interactive Web</span>
            <h3 class="text-base font-extrabold text-bcs-navy group-hover:text-bcs-blue">Presentation Deck</h3>
            <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">15-slide widescreen executive deck with diagrams, keyboard controls, and slide grid.</p>
          </div>
          <span class="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-bcs-blue">Open Online &rarr;</span>
        </a>

        <a href="BCS-Company-Profile-Deck.pptx" download class="group h-full flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-bcs-blue bg-white p-5 shadow-xs hover:shadow-md hover:border-bcs-yellow transition-all">
          <div>
            <span class="inline-block rounded-full bg-bcs-blue text-bcs-yellow text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3">Editable PPTX</span>
            <h3 class="text-base font-extrabold text-bcs-navy group-hover:text-bcs-blue">PowerPoint Deck</h3>
            <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">15 native-shape PowerPoint slides with full presenter speaker notes.</p>
          </div>
          <span class="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-bcs-blue">Download .pptx &darr;</span>
        </a>

        <a href="BCS-Company-Profile-Deck.pdf" download class="group h-full flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-bcs-blue bg-white p-5 shadow-xs hover:shadow-md hover:border-bcs-yellow transition-all">
          <div>
            <span class="inline-block rounded-full bg-bcs-blue text-bcs-yellow text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3">16:9 Slide PDF</span>
            <h3 class="text-base font-extrabold text-bcs-navy group-hover:text-bcs-blue">Presentation PDF</h3>
            <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">Widescreen 15-slide PDF ready for email sharing or boardroom projection.</p>
          </div>
          <span class="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-bcs-blue">Download Deck PDF &darr;</span>
        </a>

        <a href="BCS-Company-Profile.pdf" download class="group h-full flex flex-col justify-between rounded-xl border border-slate-200 border-t-4 border-t-bcs-blue bg-white p-5 shadow-xs hover:shadow-md hover:border-bcs-yellow transition-all">
          <div>
            <span class="inline-block rounded-full bg-bcs-blue text-bcs-yellow text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 mb-3">Print-Ready A4</span>
            <h3 class="text-base font-extrabold text-bcs-navy group-hover:text-bcs-blue">Full A4 Profile PDF</h3>
            <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">Complete 25-page ISO A4 document with cover, table of contents, and page numbers.</p>
          </div>
          <span class="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-bcs-blue">Download A4 PDF &darr;</span>
        </a>
      </div>
    </div>
  </section>

  <section class="py-14 sm:py-20 bg-bcs-bg border-t border-slate-200" id="contact" data-sec>
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center gap-4 pb-4 mb-8 border-b border-slate-200">
        <span class="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-bcs-blue text-bcs-yellow font-extrabold text-lg sm:text-xl grid place-items-center shrink-0 shadow-sm">12</span>
        <h2 class="text-2xl sm:text-3xl font-extrabold text-bcs-navy tracking-tight">Contact BCS</h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article class="card h-full rounded-xl border border-slate-200 bg-white p-6 shadow-xs relative overflow-hidden">
          <div class="absolute top-0 inset-x-0 h-1 bg-bcs-yellow"></div>
          <h5 class="font-bold text-bcs-navy text-lg mb-1">Contact Person</h5>
          <p class="text-xs font-bold uppercase tracking-wider text-bcs-gold mb-4">For ERP Enquiries</p>
          <p class="text-base text-slate-800 mb-4"><strong class="font-bold text-bcs-navy">Mesay Alemayehu</strong>, Account Manager</p>
          <dl class="space-y-3 text-sm sm:text-[0.95rem]">
            <div>
              <dt class="text-[11px] font-bold uppercase tracking-wider text-bcs-gold">Phone</dt>
              <dd class="mt-0.5"><a href="tel:+251921001155" class="font-semibold text-bcs-blue hover:underline">+251 921 001155</a></dd>
            </div>
            <div>
              <dt class="text-[11px] font-bold uppercase tracking-wider text-bcs-gold">Email</dt>
              <dd class="mt-0.5"><a href="mailto:mesay.alemayehu@followbcs.com" class="font-semibold text-bcs-blue hover:underline break-all">mesay.alemayehu@followbcs.com</a></dd>
            </div>
          </dl>
        </article>

        <article class="card h-full rounded-xl border border-slate-200 bg-white p-6 shadow-xs relative overflow-hidden">
          <div class="absolute top-0 inset-x-0 h-1 bg-bcs-blue"></div>
          <h5 class="font-bold text-bcs-navy text-lg mb-4">Company Contact</h5>
          <dl class="space-y-3 text-sm sm:text-[0.95rem]">
            <div>
              <dt class="text-[11px] font-bold uppercase tracking-wider text-bcs-gold">Email</dt>
              <dd class="mt-0.5"><a href="mailto:info@followbcs.com" class="font-semibold text-bcs-blue hover:underline">info@followbcs.com</a></dd>
            </div>
            <div>
              <dt class="text-[11px] font-bold uppercase tracking-wider text-bcs-gold">Ethiopia</dt>
              <dd class="mt-0.5"><a href="tel:+251928592222" class="font-semibold text-bcs-blue hover:underline">+251928592222</a></dd>
            </div>
            <div>
              <dt class="text-[11px] font-bold uppercase tracking-wider text-bcs-gold">Dubai</dt>
              <dd class="mt-0.5"><a href="tel:+971567245699" class="font-semibold text-bcs-blue hover:underline">+971567245699</a></dd>
            </div>
            <div>
              <dt class="text-[11px] font-bold uppercase tracking-wider text-bcs-gold">Website</dt>
              <dd class="mt-0.5"><a href="https://followbcs.com/" target="_blank" rel="noopener noreferrer" class="font-semibold text-bcs-blue hover:underline">https://followbcs.com/</a></dd>
            </div>
          </dl>
        </article>
      </div>

      <div class="mt-6 rounded-xl bg-gradient-to-r from-bcs-navy to-bcs-blue text-white border-l-4 border-bcs-yellow px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
        <p class="text-sm sm:text-base text-slate-100">
          For more details and other solutions, visit our website:
          <a href="https://followbcs.com/" target="_blank" rel="noopener noreferrer" class="font-bold text-bcs-yellow underline underline-offset-4 hover:text-amber-300 ml-1">https://followbcs.com/</a>
        </p>
        <a href="https://followbcs.com/" target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center justify-center rounded-full bg-bcs-yellow px-5 py-2.5 text-xs sm:text-sm font-bold text-bcs-navy hover:bg-amber-300 transition-colors">Visit Website</a>
      </div>
    </div>
  </section>
</main>

<footer class="bg-[rgb(28,72,97)] text-white border-t-4 border-bcs-yellow py-10">
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
    <img src="assets/img/logo.png" alt="BCS | Banking and Corporate Services" class="h-12 w-auto rounded">
    <div class="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-bcs-yellow">
      <a href="deck.html" class="hover:underline">Presentation Deck</a>
      <span class="text-white/30">&middot;</span>
      <a href="#downloads" class="hover:underline">Downloads (PPTX / PDF)</a>
    </div>
    <p class="text-sm text-slate-300">&copy; BCS Services PLC &middot; BCS | Banking and Corporate Services</p>
  </div>
</footer>

<script src="assets/js/main.js?v=202604"></script>
</body>
</html>'''
    (root / "index.html").write_text(page, encoding="utf-8")
    print("ok", len(page))
