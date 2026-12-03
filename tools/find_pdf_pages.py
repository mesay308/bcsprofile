import sys, json, re, pathlib
from pypdf import PdfReader

pdf_path = pathlib.Path(sys.argv[1])
out_path = pathlib.Path(sys.argv[2])
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "BCS Profile Content (Odoo-First).md").read_text(encoding="utf-8").splitlines()

def norm(s):
    s = re.sub(r"-\s+", "-", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip().lower()

targets = []
secn = 0
for line in src:
    if line.startswith("## "):
        secn += 1
        heading = re.sub(r"^\d+\. ", "", line[3:].strip())
        targets.append((f"s{secn}", heading))
targets.append(("contact", "Contact BCS"))

reader = PdfReader(str(pdf_path))
page_texts = [norm(p.extract_text() or "") for p in reader.pages]

pages_map = {}
start_idx = 2  # Skip Page 1 (Cover) and Page 2 (TOC)
for sid, heading in targets:
    key = norm(heading)
    short_key = key[:28]
    found = None
    for idx in range(start_idx, len(page_texts)):
        if key in page_texts[idx] or short_key in page_texts[idx]:
            found = idx + 1
            start_idx = idx
            break
    if found:
        pages_map[sid] = found

out_path.write_text(json.dumps(pages_map, indent=2), encoding="utf-8")
print("mapped", len(pages_map), "sections across", len(reader.pages), "pages")
