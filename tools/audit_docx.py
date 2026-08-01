from pathlib import Path
import sys
from zipfile import ZipFile
from docx import Document
from docx.oxml.ns import qn


default_path = Path(__file__).resolve().parents[1] / "output" / "documents" / "Constituicao_de_Design_e_Balanceamento_One_Piece_Daggerheart_v0.1.docx"
path = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else default_path
doc = Document(path)
errors = []

if len(doc.sections) != 1:
    errors.append(f"expected 1 section, got {len(doc.sections)}")
section = doc.sections[0]
for label, actual, expected in (
    ("top margin", section.top_margin.inches, 1.0),
    ("bottom margin", section.bottom_margin.inches, 1.0),
    ("left margin", section.left_margin.inches, 1.0),
    ("right margin", section.right_margin.inches, 1.0),
):
    if abs(actual - expected) > 0.01:
        errors.append(f"{label}: {actual}")

for index, table in enumerate(doc.tables, start=1):
    grid = table._tbl.tblGrid
    widths = [int(col.get(qn("w:w"))) for col in grid]
    if sum(widths) != 9360:
        errors.append(f"table {index} grid sums to {sum(widths)}")
    for row_index, row in enumerate(table.rows, start=1):
        if len(row.cells) != len(widths):
            errors.append(f"table {index} row {row_index} has wrong cell count")

texts = "\n".join(p.text for p in doc.paragraphs)
for bad in ("TODO", "PLACEHOLDER", "[[", "]]", "Hope", "Stress", "Recall Cost"):
    if bad in texts and bad not in ("Hope", "Stress", "Recall Cost"):
        errors.append(f"placeholder token found: {bad}")

with ZipFile(path) as archive:
    bad_parts = [name for name in archive.namelist() if name.endswith("/")]
    if "word/document.xml" not in archive.namelist():
        errors.append("missing word/document.xml")

print(f"paragraphs={len(doc.paragraphs)} tables={len(doc.tables)} sections={len(doc.sections)}")
print(f"headings={sum(1 for p in doc.paragraphs if p.style.name.startswith('Heading'))}")
print(f"characters={len(texts)}")
if errors:
    print("AUDIT FAILED")
    for error in errors:
        print(error)
    raise SystemExit(1)
print("AUDIT PASSED")
