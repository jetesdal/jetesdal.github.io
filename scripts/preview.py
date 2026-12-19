"""Make a local, file-openable copy of the Jekyll site. No server or network needed."""
import os
from pathlib import Path
import re
import shutil
import subprocess

ROOT = Path(__file__).resolve().parents[1]
BUILD = ROOT / "_site"
PREVIEW = ROOT / "local" / "preview"


def page_link(target, page):
    """Make root-relative URLs work with file:// and catch missing assets."""
    path, separator, fragment = target.partition("#")
    if path.endswith("/"):
        path += "index.html"
    dest = (BUILD / path.lstrip("/")).resolve()
    if not dest.is_file() or BUILD not in dest.parents:
        raise ValueError(f"{page.name} links to missing page or file {target}")
    if dest.suffix != ".html":
        copy = PREVIEW / dest.relative_to(BUILD)
        copy.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(dest, copy)
    return os.path.relpath(dest, page.parent) + separator + fragment


def render(page):
    doc = page.read_text(encoding="utf-8")
    if "Redirecting&hellip;" in doc:
        # Jekyll's redirects normally point to the public site.
        doc = re.sub(r'https://jetesdal\.github\.io(/[^" ]*)',
                     lambda m: page_link(m[1], page), doc)
    else:
        doc = re.sub(r'(href|src)="(/[^"]*)"',
                     lambda m: f'{m[1]}="{page_link(m[2], page)}"', doc)
    out = PREVIEW / page.relative_to(BUILD)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(doc, encoding="utf-8")


if __name__ == "__main__":
    subprocess.run(["bundle", "exec", "jekyll", "build"], cwd=ROOT, check=True,
                   env={**os.environ, "JEKYLL_ENV": "production"})
    for page in BUILD.rglob("*.html"):
        render(page)
    print(PREVIEW / "index.html")
