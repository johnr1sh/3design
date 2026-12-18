#!/usr/bin/env python3
"""Run a deterministic first-pass audit of rendered HTML and CSS.

Usage:
    python3 design_audit.py --file index.html
    python3 design_audit.py --file dist/index.html --css dist/assets/site.css --strict
    python3 design_audit.py --file index.html --report audit.txt --strict
    python3 design_audit.py --file index.html --json

Uses only the Python standard library. It does not execute JavaScript or replace
browser-based accessibility, responsive, and interaction testing.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from typing import Any


class PageParser(HTMLParser):
    """Collect semantic, metadata, media, form, and interaction details."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.html_attrs: dict[str, str | None] = {}
        self.metas: list[dict[str, str | None]] = []
        self.images: list[dict[str, str | None]] = []
        self.fields: list[dict[str, str | None]] = []
        self.links: list[dict[str, str | None]] = []
        self.buttons: list[dict[str, str | None]] = []
        self.headings: list[int] = []
        self.stylesheets: list[str] = []
        self.scripts: list[dict[str, str | None]] = []
        self.semantic: set[str] = set()
        self.labels_for: set[str] = set()
        self.label_depth = 0
        self.skip_link = False
        self.title_text = ""
        self._title_open = False
        self._title_parts: list[str] = []
        self._captures: list[dict[str, Any]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr = dict(attrs)
        if tag == "label":
            self.label_depth += 1
        if tag == "html":
            self.html_attrs = attr
        if tag in {"header", "nav", "main", "footer", "article", "section"}:
            self.semantic.add(tag)
        if tag == "meta":
            self.metas.append(attr)
        if tag == "link" and "stylesheet" in (attr.get("rel") or "").lower():
            href = attr.get("href")
            if href:
                self.stylesheets.append(href)
        if tag == "script":
            self.scripts.append(attr)
        if tag == "img":
            self.images.append(attr)
        if tag in {"input", "select", "textarea"} and (attr.get("type") or "").lower() != "hidden":
            field = dict(attr)
            if self.label_depth:
                field["_wrapped_label"] = "true"
            self.fields.append(field)
        if tag == "label" and attr.get("for"):
            self.labels_for.add(str(attr["for"]))
        if tag == "title":
            self._title_open = True
            self._title_parts = []
        if tag in {"a", "button"} or tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            self._captures.append({"tag": tag, "attrs": attr, "text": []})
        if tag == "a":
            href = (attr.get("href") or "").strip().lower()
            label = (attr.get("aria-label") or "").lower()
            if href in {"#main", "#content"} or "skip" in label:
                self.skip_link = True

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)

    def handle_data(self, data: str) -> None:
        if self._title_open:
            self._title_parts.append(data)
        for capture in self._captures:
            capture["text"].append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "label" and self.label_depth:
            self.label_depth -= 1
        if tag == "title" and self._title_open:
            self.title_text = " ".join("".join(self._title_parts).split())
            self._title_open = False
        if tag in {"a", "button", "h1", "h2", "h3", "h4", "h5", "h6"}:
            for index in range(len(self._captures) - 1, -1, -1):
                if self._captures[index]["tag"] == tag:
                    item = self._captures.pop(index)
                    text = " ".join(" ".join(item["text"]).split())
                    attrs = item["attrs"]
                    if tag == "a":
                        self.links.append({"text": text, **attrs})
                    elif tag == "button":
                        self.buttons.append({"text": text, **attrs})
                    else:
                        self.headings.append(int(tag[1]))
                    break


class Auditor:
    """Collect findings and produce a stable report."""

    def __init__(self, html_path: Path, css_paths: list[Path]) -> None:
        self.html_path = html_path
        self.css_paths = css_paths
        self.issues: list[str] = []
        self.warnings: list[str] = []
        self.passes: list[str] = []

    def issue(self, message: str) -> None:
        self.issues.append(message)

    def warning(self, message: str) -> None:
        self.warnings.append(message)

    def passed(self, message: str) -> None:
        self.passes.append(message)

    def run(self) -> dict[str, Any]:
        html = self.html_path.read_text(encoding="utf-8", errors="replace")
        page = PageParser()
        page.feed(html)

        if not page.html_attrs.get("lang"):
            self.issue("The html element is missing a lang attribute.")
        else:
            self.passed("The html element declares a language.")
        if not page.title_text:
            self.issue("The document is missing a non-empty title.")
        else:
            self.passed("The document title is present.")

        meta = {str(item.get("name", "")).lower(): item.get("content") for item in page.metas}
        if not meta.get("description"):
            self.warning("Add a useful meta description.")
        else:
            self.passed("A meta description is present.")
        if not meta.get("viewport"):
            self.issue("The viewport meta tag is missing.")
        else:
            self.passed("The viewport meta tag is present.")
        if not any(item.get("charset") for item in page.metas):
            self.warning("Declare the document character set.")

        h1_count = sum(1 for level in page.headings if level == 1)
        if h1_count != 1:
            self.issue("Use exactly one meaningful h1 on a marketing page.")
        else:
            self.passed("Exactly one h1 is present.")
        previous = 0
        for level in page.headings:
            if previous and level > previous + 1:
                self.warning("Heading levels skip from h%d to h%d." % (previous, level))
            previous = level

        if "main" not in page.semantic:
            self.issue("Add a main landmark for the primary page content.")
        else:
            self.passed("A main landmark is present.")
        if not page.skip_link:
            self.warning("Add a skip-to-content link for keyboard users.")

        for index, image in enumerate(page.images, start=1):
            if "alt" not in image:
                self.issue("Image %d is missing an alt attribute." % index)
            if not (image.get("width") and image.get("height")) and not image.get("style"):
                self.warning("Image %d has no intrinsic dimensions; check layout-shift risk." % index)
        if page.images:
            self.passed("Found %d image element(s)." % len(page.images))

        for index, field in enumerate(page.fields, start=1):
            if (field.get("type") or "").lower() in {"submit", "button", "reset"}:
                continue
            named = bool(field.get("aria-label") or field.get("aria-labelledby"))
            labelled = field.get("_wrapped_label") == "true" or bool(
                field.get("id") and field.get("id") in page.labels_for
            )
            if not (named or labelled):
                self.issue("Form control %d has no associated label or accessible name." % index)

        for index, link in enumerate(page.links, start=1):
            href = (link.get("href") or "").strip()
            name = bool(link.get("text") or link.get("aria-label") or link.get("title"))
            if not name:
                self.issue("Link %d has no accessible name." % index)
            if not href or href == "#":
                self.warning("Link %d has an empty or placeholder destination." % index)
            if href.lower().startswith("javascript:"):
                self.issue("Link %d uses a javascript: URL; use a real control instead." % index)
            if (link.get("target") or "").lower() == "_blank":
                rel = set((link.get("rel") or "").lower().split())
                if not {"noopener", "noreferrer"}.intersection(rel):
                    self.warning("External link %d opens a new tab without noopener or noreferrer." % index)

        for index, button in enumerate(page.buttons, start=1):
            if not (button.get("text") or button.get("aria-label") or button.get("title")):
                self.issue("Button %d has no accessible name." % index)

        css_parts = [match.group(1) for match in re.finditer(
            r"<style\b[^>]*>(.*?)</style\s*>", html, re.I | re.S
        )]
        for raw_path in page.stylesheets:
            if raw_path.startswith(("http://", "https://", "//", "data:")):
                continue
            local_path = (self.html_path.parent / raw_path.split("?", 1)[0].split("#", 1)[0]).resolve()
            if local_path.is_file():
                css_parts.append(local_path.read_text(encoding="utf-8", errors="replace"))
        for css_path in self.css_paths:
            if css_path.is_file():
                css_parts.append(css_path.read_text(encoding="utf-8", errors="replace"))
            else:
                self.warning("Stylesheet not found: %s" % css_path)

        css = "\n".join(css_parts)
        if re.search(r"@media\s*[^{}]*", css, re.I):
            self.passed("Responsive media queries are present.")
        elif re.search(r"clamp\(|min\(|max\(", css, re.I):
            self.passed("Fluid CSS sizing is present.")
        else:
            self.warning("No media query or fluid sizing pattern was found in the inspected CSS.")

        if re.search(r"animation\s*:|transition\s*:", css, re.I):
            if not re.search(r"prefers-reduced-motion", css, re.I):
                self.warning("Motion styles exist but no prefers-reduced-motion rule was found.")
            else:
                self.passed("Reduced-motion handling is present.")
        if re.search(r"(?:width|min-width)\s*:\s*100vw", css, re.I):
            self.warning("A 100vw width may create horizontal overflow when scrollbars are present.")
        if len(re.findall(r"\bstyle\s*=", html, re.I)) > 15:
            self.warning("Many inline style attributes are present; move repeated styling into CSS.")
        if re.search(r"(?:lorem ipsum|your logo|sample text|coming soon|replace this)", html, re.I):
            self.warning("Placeholder copy or template residue appears in the HTML.")

        generic = (
            "unlock your potential",
            "seamless experience",
            "cutting-edge solution",
            "in today's fast-paced world",
            "take it to the next level",
            "revolutionize your business",
        )
        found = [phrase for phrase in generic if phrase in html.lower()]
        if found:
            self.warning("Review generic copy phrases: %s." % ", ".join(found))

        blocking = [
            item for item in page.scripts
            if item.get("src") and not item.get("async") and not item.get("defer")
            and (item.get("type") or "") != "module"
        ]
        if blocking:
            self.warning("%d external script(s) block HTML parsing; review defer/async needs." % len(blocking))

        self.passed("Static audit completed; browser validation is still required.")
        total = len(self.issues) + len(self.warnings) + len(self.passes)
        return {
            "file": str(self.html_path),
            "issues": self.issues,
            "warnings": self.warnings,
            "passes": self.passes,
            "summary": {
                "issues": len(self.issues),
                "warnings": len(self.warnings),
                "passes": len(self.passes),
                "score": round(100 * len(self.passes) / max(1, total), 1),
            },
        }


def format_report(result: dict[str, Any]) -> str:
    summary = result["summary"]
    lines = [
        "Design Taste Frontend Audit",
        "=" * 32,
        "File: %s" % result["file"],
        "Issues: %d | Warnings: %d | Passes: %d | Score: %.1f/100"
        % (summary["issues"], summary["warnings"], summary["passes"], summary["score"]),
        "",
    ]
    for label, key in (("ISSUES", "issues"), ("WARNINGS", "warnings"), ("PASSES", "passes")):
        lines.append(label)
        lines.append("-" * len(label))
        lines.extend("- %s" % item for item in (result[key] or ["None"]))
        lines.append("")
    lines.append("A static audit is not a browser, screen-reader, or performance test.")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Audit HTML and CSS against practical frontend quality checks.")
    parser.add_argument("--file", required=True, help="HTML file to audit.")
    parser.add_argument("--css", action="append", default=[], help="Additional local stylesheet. May be repeated.")
    parser.add_argument("--report", help="Optional report output path.")
    parser.add_argument("--json", action="store_true", help="Print JSON instead of a formatted report.")
    parser.add_argument("--strict", action="store_true", help="Exit with status 1 when issues are found.")
    args = parser.parse_args()

    html_path = Path(args.file).expanduser().resolve()
    if not html_path.is_file():
        print("Error: HTML file not found: %s" % html_path, file=sys.stderr)
        return 2
    css_paths = [Path(item).expanduser().resolve() for item in args.css]
    result = Auditor(html_path, css_paths).run()
    output = json.dumps(result, indent=2) if args.json else format_report(result)
    if args.report:
        Path(args.report).expanduser().resolve().write_text(output + "\n", encoding="utf-8")
    print(output)
    return 1 if args.strict and result["summary"]["issues"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
