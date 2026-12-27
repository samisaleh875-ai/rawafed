#!/usr/bin/env python3
"""Diagnostic audit of local HTML links and static resources in a built Pages tree."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json, sys

BASE = "/rawafed/"

class Collector(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.refs = []
    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if not value:
                continue
            name = (name or "").lower()
            if name in {"href", "src", "poster", "action"}:
                self.refs.append((tag, name, value.strip()))

def resolve(root: Path, page: Path, raw: str):
    value = raw.strip()
    if not value or value.startswith(("#", "//")):
        return None, "skip"
    low = value.lower()
    if low.startswith(("http://", "https://", "mailto:", "tel:", "javascript:", "data:", "blob:")):
        return None, "skip"
    parts = urlsplit(value)
    path = unquote(parts.path)
    if not path:
        return page, "local"
    if path.startswith(BASE):
        rel = path[len(BASE):]
        candidate = root / rel
    elif path.startswith("/"):
        return None, "outside-base"
    else:
        candidate = (root / page.parent.relative_to(root) / path).resolve()
        try:
            candidate.relative_to(root.resolve())
        except ValueError:
            return None, "outside-base"
    candidates = [candidate]
    if path.endswith("/") or candidate.is_dir():
        candidates.insert(0, candidate / "index.html")
    elif not candidate.suffix:
        candidates.extend([candidate.with_suffix(".html"), candidate / "index.html"])
    for c in candidates:
        if c.is_file():
            return c, "local"
    return candidate, "missing"

def main():
    root = Path(sys.argv[1] if len(sys.argv) > 1 else "out").resolve()
    pages = sorted([*root.rglob("*.html"), *root.rglob("*.htm")])
    missing, outside, total = [], [], 0
    for page in pages:
        try:
            parser = Collector()
            parser.feed(page.read_text(encoding="utf-8"))
        except Exception as exc:
            missing.append({"page":str(page.relative_to(root)), "tag":"html", "attr":"read", "url":str(exc)})
            continue
        for tag, attr, url in parser.refs:
            total += 1
            target, status = resolve(root, page, url)
            if status == "missing":
                missing.append({"page":str(page.relative_to(root)), "tag":tag, "attr":attr, "url":url})
            elif status == "outside-base":
                outside.append({"page":str(page.relative_to(root)), "tag":tag, "attr":attr, "url":url})
    report = {
        "pages":len(pages), "references":total,
        "missing_local_references":len(missing),
        "outside_project_base":len(outside),
        "missing_samples":missing[:250], "outside_samples":outside[:100]
    }
    Path("local-link-report.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
    print(f"تدقيق الروابط المحلية: {len(pages)} صفحة · {total} مرجع")
    print(f"مراجع محلية غير موجودة: {len(missing)}")
    print(f"مسارات خارج نطاق المشروع: {len(outside)}")
    for item in missing[:30]:
        print("MISSING", item["page"], item["attr"], item["url"])
    for item in outside[:20]:
        print("OUTSIDE", item["page"], item["attr"], item["url"])
    # Diagnostic only: do not block publication until findings are classified.
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
