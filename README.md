# Trama for Zotero

Trama adds a visual workspace to Zotero for browsing papers, notes, and annotations.

- Browse papers as cards with PDF previews, tags, and reading status.
- Browse notes and annotations in dedicated views. Filter annotations by color and organize them in a Kanban board.
- Assign your own labels to Zotero's annotation colors. Import and export those labels from Trama's settings.

## Installation

Trama currently targets Zotero 10.0.x.

1. Download the `trama-<version>.xpi` asset from [GitHub Releases](https://github.com/bioglp/trama/releases).
2. In Zotero, open **Tools → Plugins**. Use the gear menu to choose **Install Plugin From File…** and select the XPI.
3. In the library toolbar, click the mosaic icon to switch to Trama. Open **Zotero Settings → Trama** to customize the plugin.

## Build from source

Run `python3 scripts/build.py` from the repository root. The script uses Python's standard library and writes the installable XPI and a candidate update manifest to `dist/`.

## Publish a release

1. Set the release version in `manifest.json`, build the XPI, and test it in Zotero.
2. Tag the release commit as `v<version>` and attach the XPI from `dist/` to the corresponding GitHub Release.
3. Verify that the XPI is publicly downloadable. Then copy the new entry from `dist/update.json` into the repository's `update.json` on `main`. Keep earlier entries if they are still needed by Zotero versions with a different compatibility range.
4. Verify the update from an older installed build configured to use the published update URL.

## License

Trama is available under the [MIT License](LICENSE).
