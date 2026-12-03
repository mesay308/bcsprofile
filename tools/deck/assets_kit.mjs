import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";

const root = path.resolve(import.meta.dirname, "..", "..");
const iconDir = path.join(root, "node_modules", "lucide-static", "icons");
const cacheDir = path.join(root, "dist-deck-assets");
fs.mkdirSync(cacheDir, { recursive: true });

// Fallback map in case a Lucide v1 icon name differs slightly
const ALIAS = {
  "bar-chart-3": "chart-column",
  "pie-chart": "chart-pie",
  "check-circle-2": "circle-check",
  "sliders": "sliders-horizontal",
  "blocks": "blocks",
};

function resolveIconFile(name) {
  const candidates = [name, ALIAS[name], "circle-check"].filter(Boolean);
  for (const c of candidates) {
    const p = path.join(iconDir, `${c}.svg`);
    if (fs.existsSync(p)) return p;
  }
  throw new Error(`Lucide icon not found: ${name}`);
}

export function iconSvg(name, cls = "w-5 h-5", stroke = "currentColor", strokeWidth = 2) {
  const raw = fs.readFileSync(resolveIconFile(name), "utf-8");
  const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/i, "").replace(/<\/svg>\s*$/i, "").trim();
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

export function iconPng(name, hexColor = "FFC000", size = 96, strokeWidth = 2.1) {
  const safeHex = hexColor.replace("#", "");
  const outPath = path.join(cacheDir, `ico_${name}_${safeHex}_${size}.png`);
  if (!fs.existsSync(outPath)) {
    const raw = fs.readFileSync(resolveIconFile(name), "utf-8");
    const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/i, "").replace(/<\/svg>\s*$/i, "").trim();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="#${safeHex}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
    const resvg = new Resvg(svg, { fitTo: { mode: "width", value: size } });
    fs.writeFileSync(outPath, resvg.render().asPng());
  }
  return outPath;
}

// Stylized minimal vector World Map SVG (440x230) with glowing arcs from Addis Ababa to Oracle's 4 Global Support Centers
export function worldMapSvg({ width = 440, height = 230, labels = true } = {}) {
  // Clean simplified geographic continent polygons (equirectangular projection scaled to 440x230)
  // Addis Ababa ~ (267, 118), Buenos Aires ~ (136, 178), Bucharest ~ (251, 69), Bangalore ~ (314, 114), Beijing ~ (361, 76)
  const addis = [267, 118];
  const centers = [
    { city: "Buenos Aires", reg: "Americas", x: 136, y: 178, lx: 136, ly: 200 },
    { city: "Bucharest", reg: "EMEA", x: 251, y: 66, lx: 251, ly: 49 },
    { city: "Bangalore", reg: "South Asia", x: 318, y: 118, lx: 350, ly: 138 },
    { city: "Beijing", reg: "Asia-Pacific", x: 368, y: 74, lx: 376, ly: 56 },
  ];

  const arcs = centers
    .map((c) => {
      const mx = (addis[0] + c.x) / 2;
      const my = Math.min(addis[1], c.y) - 26;
      return `<path d="M ${addis[0]} ${addis[1]} Q ${mx} ${my} ${c.x} ${c.y}" fill="none" stroke="#FFC000" stroke-width="2" stroke-dasharray="4 3" stroke-opacity="0.92"/>`;
    })
    .join("");

  const pins = centers
    .map(
      (c) => `
      <circle cx="${c.x}" cy="${c.y}" r="8" fill="#FFC000" fill-opacity="0.22"/>
      <circle cx="${c.x}" cy="${c.y}" r="4.5" fill="#FFFFFF" stroke="#FFC000" stroke-width="2"/>
      ${
        labels
          ? `<text x="${c.lx}" y="${c.ly}" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="Inter,Segoe UI,sans-serif">${c.city}</text>`
          : ""
      }`
    )
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 440 230" fill="none">
    <defs>
      <radialGradient id="ethGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFC000" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#FFC000" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <!-- Subtle latitude/longitude grid -->
    <line x1="20" y1="60" x2="420" y2="60" stroke="#FFFFFF" stroke-opacity="0.06"/>
    <line x1="20" y1="115" x2="420" y2="115" stroke="#FFFFFF" stroke-opacity="0.09" stroke-dasharray="3 4"/>
    <line x1="20" y1="170" x2="420" y2="170" stroke="#FFFFFF" stroke-opacity="0.06"/>
    <!-- North America -->
    <path d="M 38 42 L 88 34 L 136 40 L 146 58 L 122 86 L 106 96 L 94 114 L 84 106 L 76 92 L 54 78 L 42 58 Z" fill="#2A5F7D" fill-opacity="0.58" stroke="#4D86A6" stroke-width="0.9"/>
    <!-- South America -->
    <path d="M 102 122 L 132 126 L 154 146 L 146 176 L 128 206 L 116 202 L 112 172 L 98 144 Z" fill="#2A5F7D" fill-opacity="0.58" stroke="#4D86A6" stroke-width="0.9"/>
    <!-- Europe -->
    <path d="M 206 44 L 246 36 L 274 44 L 268 68 L 244 74 L 222 72 L 204 62 Z" fill="#2A5F7D" fill-opacity="0.58" stroke="#4D86A6" stroke-width="0.9"/>
    <!-- Africa -->
    <path d="M 204 86 L 246 82 L 272 96 L 284 118 L 272 146 L 254 178 L 236 184 L 224 156 L 216 132 L 196 112 Z" fill="#2A5F7D" fill-opacity="0.72" stroke="#5A95B5" stroke-width="1"/>
    <!-- Ethiopia Highlight -->
    <path d="M 260 112 L 274 110 L 280 120 L 268 126 L 258 122 Z" fill="#FFC000" fill-opacity="0.85"/>
    <!-- Asia -->
    <path d="M 274 42 L 352 38 L 404 56 L 392 88 L 368 106 L 344 126 L 324 134 L 306 112 L 284 96 L 270 72 Z" fill="#2A5F7D" fill-opacity="0.58" stroke="#4D86A6" stroke-width="0.9"/>
    <!-- Australia -->
    <path d="M 356 154 L 396 150 L 410 172 L 394 192 L 362 186 L 352 168 Z" fill="#2A5F7D" fill-opacity="0.55" stroke="#4D86A6" stroke-width="0.9"/>
    ${arcs}
    <!-- Addis Ababa / Ethiopia Origin -->
    <circle cx="${addis[0]}" cy="${addis[1]}" r="20" fill="url(#ethGlow)"/>
    <circle cx="${addis[0]}" cy="${addis[1]}" r="5.5" fill="#FFC000" stroke="#0B1F2C" stroke-width="1.8"/>
    ${labels ? `<text x="${addis[0] - 6}" y="${addis[1] + 19}" text-anchor="end" fill="#FFC000" font-size="10.5" font-weight="800" font-family="Inter,Segoe UI,sans-serif">Addis Ababa</text>` : ""}
    ${pins}
  </svg>`;
}

export function worldMapPng() {
  const outPath = path.join(cacheDir, "world_map_oracle.png");
  const svg = worldMapSvg({ width: 1320, height: 690, labels: true });
  const resvg = new Resvg(svg, { fitTo: { mode: "width", value: 1320 } });
  fs.writeFileSync(outPath, resvg.render().asPng());
  return outPath;
}

// Africa + East Africa Hub Graphic SVG for Slide 02
export function africaHubSvg({ width = 340, height = 270 } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 340 270" fill="none">
    <defs>
      <radialGradient id="eaGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFC000" stop-opacity="0.6"/>
        <stop offset="100%" stop-color="#FFC000" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="175" cy="130" r="115" stroke="#FFC000" stroke-opacity="0.16" stroke-width="1.5" stroke-dasharray="5 5"/>
    <circle cx="175" cy="130" r="78" stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="1"/>
    <!-- Stylized Africa Continent Silhouette -->
    <path d="M 112 34 L 164 26 L 210 40 L 228 66 L 258 96 L 244 134 L 226 174 L 198 228 L 166 240 L 146 202 L 138 158 L 106 132 L 88 94 L 94 58 Z"
      fill="#1D4860" stroke="#5A95B5" stroke-width="1.5"/>
    <!-- East Africa & Ethiopia Highlight -->
    <path d="M 206 86 L 236 82 L 254 98 L 240 124 L 216 140 L 198 122 L 198 98 Z"
      fill="#FFC000" fill-opacity="0.28" stroke="#FFC000" stroke-width="1.5"/>
    <circle cx="222" cy="102" r="28" fill="url(#eaGlow)"/>
    <circle cx="222" cy="102" r="6" fill="#FFC000" stroke="#0B1F2C" stroke-width="2"/>
    <!-- Regional reach arcs -->
    <path d="M 222 102 Q 204 128 214 152" stroke="#FFC000" stroke-width="1.6" stroke-dasharray="3 3"/>
    <path d="M 222 102 Q 252 62 284 56" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.4" stroke-dasharray="3 3"/>
    <circle cx="214" cy="152" r="4" fill="#FFFFFF" stroke="#FFC000" stroke-width="1.5"/>
    <circle cx="284" cy="56" r="4" fill="#FFFFFF" stroke="#FFC000" stroke-width="1.5"/>
    <text x="228" y="96" fill="#FFC000" font-size="11.5" font-weight="800" font-family="Inter,Segoe UI,sans-serif">Ethiopia</text>
    <text x="222" y="164" fill="#DCE9F0" font-size="10" font-weight="600" font-family="Inter,Segoe UI,sans-serif">East Africa</text>
    <text x="284" y="46" text-anchor="middle" fill="#DCE9F0" font-size="9.5" font-weight="600" font-family="Inter,Segoe UI,sans-serif">Dubai Hub</text>
  </svg>`;
}

export function africaHubPng() {
  const outPath = path.join(cacheDir, "africa_hub.png");
  const svg = africaHubSvg({ width: 1020, height: 810 });
  const resvg = new Resvg(svg, { fitTo: { mode: "width", value: 1020 } });
  fs.writeFileSync(outPath, resvg.render().asPng());
  return outPath;
}
