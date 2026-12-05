#!/usr/bin/env python3
"""Build a Trama XPI and its candidate Zotero update manifest."""

import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parents[1]
PACKAGE_FILES = (
    "manifest.json",
    "bootstrap.js",
    "style.css",
    "settings.js",
    "settings-pane.js",
    "settings-pane.css",
    "settings.xhtml",
    "icons/trama.svg",
    "windows-preview.ps1",
    "LICENSE",
)
RELEASES_URL = "https://github.com/bioglp/trama/releases/download"


def main():
    files = {name: (ROOT / name).read_bytes() for name in PACKAGE_FILES}
    manifest = json.loads(files["manifest.json"])
    zotero = manifest["applications"]["zotero"]
    version = manifest["version"]
    package_name = f"trama-{version}.xpi"
    output = ROOT / "dist"
    output.mkdir(exist_ok=True)

    with TemporaryDirectory(dir=output) as temp_dir:
        package = Path(temp_dir) / package_name
        with ZipFile(package, "w", compression=ZIP_DEFLATED) as archive:
            for name, content in files.items():
                archive.writestr(name, content)

        with ZipFile(package) as archive:
            if archive.testzip() is not None or archive.namelist() != list(files):
                raise RuntimeError("The XPI failed verification")

        digest = hashlib.sha256(package.read_bytes()).hexdigest()
        compatibility = {
            key: zotero[key]
            for key in ("strict_min_version", "strict_max_version")
            if key in zotero
        }
        update = {
            "version": version,
            "update_link": f"{RELEASES_URL}/v{version}/{package_name}",
            "update_hash": f"sha256:{digest}",
            "applications": {"zotero": compatibility},
        }
        index = {"addons": {zotero["id"]: {"updates": [update]}}}
        candidate = Path(temp_dir) / "update.json"
        candidate.write_text(json.dumps(index, indent=2) + "\n", encoding="utf-8")
        package.replace(output / package_name)
        candidate.replace(output / candidate.name)

    print(output / package_name)
    print(output / candidate.name)


if __name__ == "__main__":
    main()
