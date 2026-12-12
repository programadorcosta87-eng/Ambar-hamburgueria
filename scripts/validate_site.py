#!/usr/bin/env python3
"""Structural checks for the static Âmbar demo site. Uses only Python stdlib."""
from __future__ import annotations

import json
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
REQUIRED_FILES = (
    "index.html",
    "css/styles.css",
    "js/app.js",
    "README.md",
    "SECURITY.md",
    "LICENSE",
    ".gitignore",
    "vercel.json",
)
REQUIRED_SECURITY_HEADERS = {
    "X-Content-Type-Options",
    "X-Frame-Options",
    "Referrer-Policy",
    "Permissions-Policy",
    "Content-Security-Policy",
}


class SiteParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: set[str] = set()
        self.duplicates: set[str] = set()
        self.anchors: list[str] = []
        self.resources: list[tuple[str, str]] = []
        self.html_lang: str | None = None
        self.viewport = False
        self.charset = False
        self.csp = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        element_id = values.get("id")
        if element_id:
            if element_id in self.ids:
                self.duplicates.add(element_id)
            self.ids.add(element_id)

        if tag == "html":
            self.html_lang = values.get("lang")
        if tag == "meta":
            name = (values.get("name") or "").lower()
            equiv = (values.get("http-equiv") or "").lower()
            self.viewport |= name == "viewport"
            self.charset |= "charset" in values
            self.csp |= equiv == "content-security-policy"
        if tag == "a":
            href = values.get("href") or ""
            if href.startswith("#") and len(href) > 1:
                self.anchors.append(href[1:])
        if tag in {"link", "script", "img", "source"}:
            attr = "href" if tag == "link" else "src"
            value = values.get(attr)
            if value:
                # Only validate local resources. SVG fragment references and remote URLs
                # are intentionally outside this filesystem check.
                parsed = urlsplit(value)
                if not parsed.scheme and not parsed.netloc and parsed.path:
                    self.resources.append((tag, unquote(parsed.path)))


def fail(message: str) -> None:
    print(f"FAIL: {message}")
    raise SystemExit(1)


def main() -> None:
    missing = [name for name in REQUIRED_FILES if not (ROOT / name).is_file()]
    if missing:
        fail("arquivos obrigatórios ausentes: " + ", ".join(missing))

    html_path = ROOT / "index.html"
    html = html_path.read_text(encoding="utf-8")
    parser = SiteParser()
    parser.feed(html)
    parser.close()

    if parser.html_lang != "pt-BR":
        fail("index.html precisa declarar <html lang=\"pt-BR\">")
    if not parser.viewport:
        fail("meta viewport ausente")
    if not parser.charset:
        fail("declaração de charset ausente")
    if not parser.csp:
        fail("Content-Security-Policy meta ausente")
    if parser.duplicates:
        fail("IDs HTML duplicados: " + ", ".join(sorted(parser.duplicates)))

    missing_anchors = sorted(set(parser.anchors) - parser.ids)
    if missing_anchors:
        fail("links internos sem destino: " + ", ".join(missing_anchors))

    missing_resources = []
    for tag, raw_path in parser.resources:
        # Root-relative URLs are resolved from the repository root.
        relative = raw_path.lstrip("/")
        target = (ROOT / relative).resolve()
        if ROOT.resolve() not in target.parents and target != ROOT.resolve():
            fail(f"referência local sai da raiz do projeto: {raw_path}")
        if not target.is_file():
            missing_resources.append(f"{tag}: {raw_path}")
    if missing_resources:
        fail("recursos locais não encontrados: " + ", ".join(missing_resources))

    try:
        config = json.loads((ROOT / "vercel.json").read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError) as exc:
        fail(f"vercel.json inválido: {exc}")

    configured_headers = {
        item.get("key")
        for rule in config.get("headers", [])
        for item in rule.get("headers", [])
    }
    missing_headers = sorted(REQUIRED_SECURITY_HEADERS - configured_headers)
    if missing_headers:
        fail("cabeçalhos de segurança ausentes em vercel.json: " + ", ".join(missing_headers))

    print("PASS: arquivos obrigatórios, estrutura HTML, âncoras, recursos locais e cabeçalhos de segurança.")


if __name__ == "__main__":
    main()
