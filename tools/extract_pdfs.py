from pathlib import Path
from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "tmp" / "pdfs"
OUT.mkdir(parents=True, exist_ok=True)

for name in (
    "main.pdf",
    "Daggerheart-Homebrew-Kit-v1.0-July-31-2025.pdf",
    "Daggerheart-Livro-Basico.pdf",
):
    source = ROOT / name
    reader = PdfReader(str(source))
    target = OUT / f"{source.stem}.txt"
    with target.open("w", encoding="utf-8") as handle:
        handle.write(f"SOURCE: {source.name}\nPAGES: {len(reader.pages)}\n")
        for index, page in enumerate(reader.pages, start=1):
            handle.write(f"\n\n===== PAGE {index} =====\n")
            try:
                handle.write(page.extract_text() or "")
            except Exception as exc:
                handle.write(f"[EXTRACTION ERROR: {exc}]")
    print(f"{source.name}: {len(reader.pages)} pages -> {target}")
