import sys
from pypdf import PdfReader, PdfWriter

cover_path, body_path, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
cover = PdfReader(cover_path)
body = PdfReader(body_path)
writer = PdfWriter()
writer.add_page(cover.pages[0])
for page in body.pages[1:]:
    writer.add_page(page)
with open(out_path, "wb") as f:
    writer.write(f)
print("merged", len(writer.pages), "pages into", out_path)
