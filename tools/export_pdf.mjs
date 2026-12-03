import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import puppeteer from "puppeteer-core";

const root = path.resolve(import.meta.dirname, "..");
const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];
const executablePath = chromeCandidates.find((p) => fs.existsSync(p));
if (!executablePath) {
  throw new Error("Chrome or Edge executable not found");
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

const run = (cmd, args) =>
  execFileSync(cmd, args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32" && cmd === "npx",
  });

// Build print HTML and ensure Tailwind CSS includes all print utility classes
run("python", ["tools/build.py", "--print"]);
run("npx", ["@tailwindcss/cli", "-i", "./assets/css/input.css", "-o", "./assets/css/styles.css", "--minify"]);

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const filePath = path.join(root, urlPath === "/" ? "index.html" : urlPath);
  if (!filePath.startsWith(root) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const url = `http://127.0.0.1:${port}/dist-print/profile-print.html`;

const headerTemplate = `
<div style="width:100%;font-family:Inter,Segoe UI,Arial,sans-serif;font-size:8px;color:#5B7282;padding:0 13mm;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #E2E8F0;padding-bottom:4px;">
  <span style="font-weight:700;color:#1D4860;">BCS | Banking and Corporate Services</span>
  <span>Company Profile &mdash; Enterprise ERP Solutions</span>
</div>`;

const footerTemplate = `
<div style="width:100%;font-family:Inter,Segoe UI,Arial,sans-serif;font-size:8px;color:#5B7282;padding:0 13mm;display:flex;justify-content:space-between;align-items:center;border-top:1px solid #E2E8F0;padding-top:4px;">
  <span>&copy; BCS Services PLC &middot; https://followbcs.com/</span>
  <span style="font-weight:600;color:#1D4860;">Page <span class="pageNumber"></span> of <span class="totalPages"></span></span>
</div>`;

const pdfOpts = {
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
  displayHeaderFooter: true,
  headerTemplate,
  footerTemplate,
};

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });

  const renderPass = async (outPath) => {
    await page.goto(url, { waitUntil: "networkidle0" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((img) => (img.complete ? Promise.resolve() : new Promise((r) => { img.onload = r; img.onerror = r; })))
      );
    });
    await page.pdf({ ...pdfOpts, path: outPath });
  };

  // Pass 1: discover exact page number of each section
  const pass1Rel = "dist-print/pass1.pdf";
  const pagesRel = "dist-print/pages.json";
  const pass1Pdf = path.join(root, pass1Rel);
  await renderPass(pass1Pdf);
  run("python", ["tools/find_pdf_pages.py", pass1Rel, pagesRel]);

  // Pass 2: rebuild print HTML with live page numbers, render body + clean headerless cover, merge
  run("python", ["tools/build.py", "--print", "--pages-json", pagesRel]);
  const bodyRel = "dist-print/body.pdf";
  const coverRel = "dist-print/cover.pdf";
  const bodyPdf = path.join(root, bodyRel);
  const coverPdf = path.join(root, coverRel);
  await renderPass(bodyPdf);

  await page.pdf({
    path: coverPdf,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
    pageRanges: "1",
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });

  const finalPdf = path.join(root, "BCS-Company-Profile-A4.pdf");
  run("python", ["tools/merge_cover_pdf.py", coverRel, bodyRel, "BCS-Company-Profile-A4.pdf"]);

  fs.unlinkSync(pass1Pdf);
  fs.unlinkSync(bodyPdf);
  fs.unlinkSync(coverPdf);
  console.log("Generated:", finalPdf);
} finally {
  await browser.close();
  server.close();
}
