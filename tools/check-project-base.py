#!/usr/bin/env python3
"""Fail the GitHub Pages build if HTML still contains origin-root paths."""
from html.parser import HTMLParser
from pathlib import Path
import sys

BASE = "/rawafed/"

class PathAudit(HTMLParser):
    def __init__(self, file):
        super().__init__(convert_charrefs=True)
        self.file = file
        self.errors = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if not value:
                continue
            name = (name or "").lower()
            value = value.strip()
            if name not in {"href", "src", "action", "poster", "content"} and not name.startswith("data-"):
                continue
            # Ignore protocol-relative URLs, fragments, and non-root-relative values.
            if value.startswith("/") and not value.startswith("//") and not value.startswith(BASE):
                self.errors.append((tag, name, value[:180]))
            if tag == "meta" and name == "http-equiv" and value.lower() == "content-security-policy-report-only":
                self.errors.append((tag, name, "Report-Only لا يعمل داخل meta؛ يلزم ترويسة HTTP"))

def main():
    root = Path(sys.argv[1] if len(sys.argv) > 1 else "out")
    files = sorted([*root.rglob("*.html"), *root.rglob("*.htm")])
    failures = []
    for file in files:
        parser = PathAudit(file)
        try:
            parser.feed(file.read_text(encoding="utf-8"))
        except (UnicodeError, OSError) as exc:
            failures.append((str(file), "read", str(exc)))
            continue
        for tag, attr, value in parser.errors:
            failures.append((str(file), f"{tag}[{attr}]", value))
    print(f"فحص مسارات GitHub Pages: {len(files)} صفحة")
    if failures:
        for file, attr, value in failures[:100]:
            print(f"::error file={file}::مسار غير مهيأ تحت {BASE}: {attr}={value}")
        print(f"فشل الفحص: {len(failures)} مسار")
        return 1
    print("نجاح: كل المسارات المطلقة داخل HTML مهيأة لـ /rawafed/")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
