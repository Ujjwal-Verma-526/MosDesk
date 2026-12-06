"""
Crop figures out of the Pytel PDF into public/book/fig-<chapter>-<n>.png.

Pytel puts most figures as vector drawings in the page margin with a "FIG. 1.6" caption underneath.
For each caption this finds the drawings that sit above it (growing upward while they touch), adds
the labels inside that region, and renders just that region.

Usage (PyMuPDF required, not a project dependency):
  python scripts/crop_figures.py <pdf> <out_dir> <first_pdf_page> <last_pdf_page> [--only 1.6,1.7]
  python scripts/crop_figures.py <pdf> <out_dir> --rect <pdf_page> x0,y0,x1,y1 <name>
    (manual region in PDF points, for sample-problem figures that have no "FIG." caption)

The PDF is never committed. Page numbers are PDF pages (printed page = PDF page - 18).
"""
import re
import sys
from pathlib import Path

import pymupdf

CAPTION = re.compile(r"^\s*FIG\.\s*(P?)(\d+)\.(\d+)")
DPI = 220


def column_of(cap: pymupdf.Rect, page_w: float) -> tuple[float, float]:
    """Horizontal extent of the figure: the caption's own column, widened a little."""
    return max(0.0, cap.x0 - 6), min(page_w, cap.x1 + 6)


def figure_rect(page: pymupdf.Page, cap: pymupdf.Rect) -> pymupdf.Rect | None:
    x0, x1 = column_of(cap, page.rect.width)
    items = []
    for d in page.get_drawings():
        r = d["rect"]
        if r.width < 0.2 and r.height < 0.2:
            continue
        if r.x1 < x0 or r.x0 > x1 or r.y1 > cap.y0 + 2:
            continue
        items.append(r)
    for img in page.get_image_info():
        r = pymupdf.Rect(img["bbox"])
        if r.x1 >= x0 and r.x0 <= x1 and r.y1 <= cap.y0 + 2:
            items.append(r)
    if not items:
        return None
    # grow upward from the caption while the next drawing is within a small gap
    items.sort(key=lambda r: -r.y1)
    top = cap.y0
    chosen: list[pymupdf.Rect] = []
    for r in items:
        if r.y1 >= top - 16:
            chosen.append(r)
            top = min(top, r.y0)
    if not chosen:
        return None
    box = pymupdf.Rect(chosen[0])
    for r in chosen[1:]:
        box |= r
    # labels: short text lines inside the region (not paragraph text, which is far wider than the column)
    region = pymupdf.Rect(box.x0 - 14, box.y0 - 10, box.x1 + 14, box.y1 + 10)
    for b in page.get_text("dict")["blocks"]:
        if b.get("type") != 0:
            continue
        br = pymupdf.Rect(b["bbox"])
        if br.intersects(cap):
            continue
        if br.width > (x1 - x0) * 1.15:
            continue
        if region.intersects(br) and br.y1 <= cap.y0:
            box |= br
    box = pymupdf.Rect(box.x0 - 4, box.y0 - 4, box.x1 + 4, min(box.y1 + 4, cap.y0 - 1))
    return box & page.rect


def crop_rect(pdf: str, out_dir: Path, pno: int, coords: str, name: str) -> None:
    x0, y0, x1, y1 = (float(v) for v in coords.split(","))
    out_dir.mkdir(parents=True, exist_ok=True)
    page = pymupdf.open(pdf)[pno - 1]
    page.get_pixmap(dpi=DPI, clip=pymupdf.Rect(x0, y0, x1, y1)).save(out_dir / f"{name}.png")
    print(f"rect: PDF p.{pno} (printed {pno - 18}) -> {name}.png")


def main() -> None:
    if "--rect" in sys.argv:
        pdf, out_dir = sys.argv[1], Path(sys.argv[2])
        i = sys.argv.index("--rect")
        crop_rect(pdf, out_dir, int(sys.argv[i + 1]), sys.argv[i + 2], sys.argv[i + 3])
        return
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    only = None
    if "--only" in sys.argv:
        only = set(sys.argv[sys.argv.index("--only") + 1].split(","))
        args = [a for a in args if a not in only and a != ",".join(sorted(only))]
        args = [a for a in args if "," not in a]
    pdf, out_dir, first, last = args[0], Path(args[1]), int(args[2]), int(args[3])
    out_dir.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(pdf)
    for pno in range(first, last + 1):
        page = doc[pno - 1]
        seen: dict[str, int] = {}
        for b in page.get_text("blocks"):
            m = CAPTION.match(b[4])
            if not m:
                continue
            label = f"{m.group(1)}{m.group(2)}.{m.group(3)}"
            if only and label not in only:
                continue
            cap = pymupdf.Rect(b[:4])
            box = figure_rect(page, cap)
            if box is None or box.width < 20 or box.height < 20:
                print(f"fig {label}: nothing found above the caption on PDF page {pno}")
                continue
            seen[label] = seen.get(label, 0) + 1
            suffix = "" if seen[label] == 1 else f"-{seen[label]}"
            name = f"fig-{m.group(1).lower()}{m.group(2)}-{m.group(3)}{suffix}.png"
            page.get_pixmap(dpi=DPI, clip=box).save(out_dir / name)
            print(f"fig {label}: PDF p.{pno} (printed {pno - 18}) -> {name} {box.width:.0f}x{box.height:.0f}pt")


if __name__ == "__main__":
    main()
