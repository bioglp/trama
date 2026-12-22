# Trama for Zotero

Trama is a visual workspace for Zotero that helps you turn what you highlight into research notes that connect ideas across papers.

Start with a question, a method, or an emerging idea. Find relevant annotations across your library, group them by color in a Kanban board, and drag a selection into a standalone note. The annotations retain their Zotero references, so you can trace them back to their sources. Keep a note pinned as you browse, and link it to other notes as connections emerge. Trama adds those links to Zotero’s Related section for navigation in both directions.

- Browse your library visually. View papers as cards with PDF previews, tags, and reading status. Trama generates previews using the PDF.js bundled with Zotero, without launching external programs.
- Find and compare evidence. Search notes and annotations by text or source paper title. Filter annotations by color and organize them in a Kanban board.
- Build notes across papers. Bring multiple annotations into a single standalone note, see which ones you’ve already added, and link related notes as your thinking develops.

- In the PDF reader, **Citations in library** shows how many bibliographic references Trama found in the paper's library. Select a reference to open it or click **+** to add it to **Related** in both directions. Trama sends the open paper's DOI to [Crossref](https://www.crossref.org/documentation/retrieve-metadata/rest-api/) and matches the returned references locally, using DOI or exact title, first-author surname, and year. Coverage depends on the bibliography deposited with Crossref.

## Screenshots

### Gallery view
![GalleryView](docs/images/galleryView.png)

### Notes
![Notes](docs/images/notes.png)

### Annotations
![Annotations](docs/images/annotations.png)

### Extraction
![Extract notes](docs/images/extractNotes.png)

## Installation

Trama supports Zotero 10 and 11.

1. Download the `trama-<version>.xpi` asset from [GitHub Releases](https://github.com/bioglp/trama/releases).
2. In Zotero, open **Tools → Plugins**. Use the gear menu to choose **Install Plugin From File…** and select the XPI.
3. In the library toolbar, click the mosaic icon to switch to Trama. Open **Zotero Settings → Trama** to customize the plugin.

## Build from source

Run `python3 scripts/build.py` from the source directory. The script uses Python 3.9 or later and writes the XPI and candidate `update.json` outside the source tree. With the local `03.source` layout, the destination is `../04.xpi/dist/`. For a GitHub checkout it is `../trama-distribution/`. Use `--output /path/to/distribution` to choose another directory outside the source tree.

To migrate an existing `03.source/dist`, move the whole directory to `04.xpi/dist` before the first build, provided the destination does not already exist. This also moves any release checkout in that directory with its Git history.

## Publish a release

1. Set the release version in `manifest.json`, build the XPI, and test it in Zotero.
2. In the public release checkout, tag the source release commit as `v<version>` and attach the XPI from the distribution directory to the corresponding GitHub Release.
3. Verify that the XPI is publicly downloadable. In the public release checkout, copy the candidate entry into the root `update.json` on `main` and commit that update separately. Keep earlier entries if they are still needed by Zotero versions with a different compatibility range.
4. Verify the update from an older installed build configured to use the published update URL.

## License

Trama is available under the [MIT License](LICENSE).
