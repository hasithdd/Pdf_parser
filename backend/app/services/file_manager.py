import json
from pathlib import Path
from typing import Optional

from fastapi import UploadFile

BASE_STORAGE = Path(__file__).resolve().parents[1] / "storage"
BASE_STORAGE.mkdir(parents=True, exist_ok=True)


def create_paper_folder(paper_id: str) -> Path:
    p = BASE_STORAGE / f"paper_{paper_id}"
    p.mkdir(parents=True, exist_ok=True)
    return p


def save_pdf_file(paper_dir: Path, file: UploadFile) -> Path:
    dest = paper_dir / "raw.pdf"
    with open(dest, "wb") as f:
        f.write(file.file.read())
    return dest


def save_text(paper_dir: Path, text: str, name: str = "text.txt") -> Path:
    p = paper_dir / name
    p.write_text(text, encoding="utf-8")
    return p


def save_summary(paper_dir: Path, summary: dict) -> Path:
    p = paper_dir / "summary.json"
    p.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    return p


def load_summary(paper_id: str) -> Optional[dict]:
    p = BASE_STORAGE / f"paper_{paper_id}" / "summary.json"
    if not p.exists():
        return None
    return json.loads(p.read_text(encoding="utf-8"))


def load_text(paper_id: str, name: str = "text.txt") -> Optional[str]:
    p = BASE_STORAGE / f"paper_{paper_id}" / name
    if not p.exists():
        return None
    return p.read_text(encoding="utf-8")
