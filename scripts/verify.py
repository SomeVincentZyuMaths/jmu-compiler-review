"""用 uv run scripts/verify.py 离线复核清单、PDF 页面与压缩包。"""
# /// script
# requires-python = ">=3.10"
# dependencies = ["pymupdf"]
# ///
from collections import Counter
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
import json
import sys

import pymupdf

ROOT = Path(__file__).resolve().parents[1] / "download"
DIRS = ("互动课件", "作业", "资料")


def check_file(p):
    suffix = p.suffix.lower()
    pages = 0
    if suffix == ".pdf":
        with pymupdf.open(p) as doc:
            if doc.needs_pass or not doc.page_count:
                raise ValueError("PDF 加密或缺页")
            for page in doc:
                if page.rect.is_empty:
                    raise ValueError(f"第 {page.number + 1} 页的尺寸异常")
                # 生成内存缩略图，确保页面可以实际解码。
                page.get_pixmap(matrix=pymupdf.Matrix(0.12, 0.12), alpha=False)
                pages += 1
    elif suffix in (".zip", ".docx"):
        with ZipFile(p) as z:
            if suffix == ".docx" and "word/document.xml" not in z.namelist():
                raise ValueError("未找到 Word 正文")
            if bad := z.testzip():
                raise ValueError(f"压缩包校验失败 {bad}")
    elif suffix == ".exe":
        with p.open("rb") as f:
            if f.read(2) != b"MZ":
                raise ValueError("无效的文件头")
            f.seek(60)
            offset = int.from_bytes(f.read(4), "little")
            f.seek(offset)
            if f.read(4) != b"PE\0\0":
                raise ValueError("无效的 PE 标志")
    elif suffix == ".md":
        if not p.read_text(encoding="utf-8").startswith("# "):
            raise ValueError("作业正文缺失")
    return pages


def digest(path):
    h = sha256()
    with path.open("rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def main():
    manifest = ROOT / "清单.json"
    if not manifest.is_file():
        raise SystemExit("请先生成 download/清单.json")
    data = json.loads(manifest.read_text(encoding="utf-8"))
    seen = set()
    counts, kinds = Counter(), Counter()
    errors = []
    pages = 0
    for item in data["items"]:
        group, name = item["group"], item["name"]
        path = ROOT / group / name
        try:
            if group not in DIRS or path.resolve().parent != ROOT.resolve() / group or path in seen:
                raise ValueError("路径或重名异常")
            seen.add(path)
            if path.stat().st_size != item["bytes"] or digest(path) != item["sha256"]:
                raise ValueError("文件大小或 SHA-256 与清单不符")
            pages += check_file(path)
            counts[group] += 1
            kinds[path.suffix] += 1
        except Exception as e:
            errors.append((name, str(e)))
    print(f"通过 {dict(counts)}    类型 {dict(kinds)}    PDF 页数 {pages}")
    if counts != Counter(data["counts"]) or not seen:
        errors.append(("清单", "各栏目数量与记录不一致"))
    for name, message in errors:
        print(f"[异常] {name}    {message}")
    print(f"异常 {len(errors)} 项")
    return int(bool(errors))


if __name__ == "__main__":
    sys.exit(main())
