/* Trama for Zotero - Gallery & Notes View */

var G = null;

const NS_HTML = "http://www.w3.org/1999/xhtml";
const CARD_STEP = 300;
const MAX_MEMORY_PREVIEWS = 450;
const PREVIEW_MANIFEST_SAVE_DELAY = 1000;
const MAX_PREVIEW_LOOKUPS = 4;
const PREVIEW_OBSERVER_MARGIN = 300;
const BACKGROUND_PREVIEW_DELAY = 900;
const MAX_RETAINED_PREVIEWS = 96;
var TramaSettings;

const STR = {
	en: {
		citations: "Trama: Citations in library", citationsLoading: "Checking references…",
		citationsUnavailable: "Bibliography unavailable in Crossref.",
		citationsNoDOI: "This item has no DOI.",
		citationsFailed: "Could not retrieve or check the references.",
		citationsRetry: "Retry", citationsClose: "Close",
		citationsCount: "{found} of {total} references in this library",
		citationsAdd: "Add to Related", citationsLinked: "Already related",
		citationsAdded: "Added to Related.",
		citationsCollection: "Also add to “{name}”",
		citationsAddedToCollection: "Added to Related and to “{name}”.",
		citationsReadOnly: "This item is read-only.",
		citationsLinkFailed: "Could not add the relation.",
		citationsOpenFailed: "Could not open the cited item.",
		toggle: "Gallery view", items: "Items", notes: "Notes", annotations: "Annotations",
		empty: "Nothing to show here.", more: "Show more", untitled: "(untitled)",
		standalone: "Standalone note", page: "p.",
		standaloneFilter: "Standalone notes",
		selected: "selected", dragLabel: "annotations",
		childNote: "Note", childNotes: "Notes",
		openChildNote: "Open note in the right pane",
		preview: "Preview", copyAnnotation: "Copy as text", copiedAnnotation: "Copied",
		changeAnnotationColor: "Change annotation color",
		pinNote: "Pin note", unpinNote: "Unpin note", pinnedNote: "Pinned note",
		resizePinnedNote: "Resize pinned note",
		noteBack: "Previous note", noteForward: "Next note", noteHistory: "Note history",
		recentNotes: "Recent notes",
		itemOpenInReader: "Open in Zotero reader", itemsUnread: "Unread / No status", itemsGrid: "Grid", itemsLayout: "Items layout",
		itemsSort: "Sort by", itemsSortYear: "Year", itemsSortAuthor: "Author", itemsSortJournal: "Journal",
		itemsSortLastRead: "Last read", itemsSortDateAdded: "Date added",
		itemsSortNative: "Zotero order", itemsSortAdd: "Add field", itemsSortAsc: "Ascending", itemsSortDesc: "Descending",
		itemsSortUp: "Move up", itemsSortDown: "Move down", itemsSortRemove: "Remove", readingMoveFailed: "Could not update reading status.",
		readingFilter: "Reading status", readingShowAll: "Show all", readingHidden: "hidden", readingHiddenOne: "hidden",
		summaryLabel: "Summary",
		fullNoteLabel: "Full note",
		editNote: "Edit",
		editNoteTooltip: "Edit in a separate window",
		allNotes: "All notes", literatureNotes: "Literature", permanentNotes: "Permanent", allColors: "All colors", annOne: "annotation", annMany: "annotations", paperOne: "paper", paperMany: "papers", notFound: "not found", autoColor: "Automatic color", neutralColor: "Neutral", changeColor: "Choose note color",
		dropTitle: "Add PDF",
		dropHasPdf: "This item already has a PDF attachment.",
		dropNoPdf: "Only PDF files can be added.",
		dropOne: "Drop one PDF at a time.",
		dropReadOnly: "This library is read-only.",
		dropNotRegular: "Files can only be added to regular items.",
		dropConfirm: "Add “{file}” to “{title}”?",
		dropEmpty: "Drop a PDF here to import it.",
		dropNewConfirm: "Import “{file}” into “{title}”?",
		dropClearSearch: "The search will be cleared to show the imported item.",
		dropChooseCollection: "Select one collection or library to import the PDF.",
		extractPDF: "Extract PDF annotations",
		refreshPDF: "Update extracted annotations",
		exportNoteMarkdown: "Export as Markdown…",
		exportNoteMarkdownFailed: "Could not export the note as Markdown.",
		extractAlready: "This note already has an extraction. Use Update extracted annotations.",
		extractMissing: "This note has no Trama extraction.",
		extractInvalid: "The markers around the extracted block are incomplete. The note was left untouched.",
		extractSource: "The source PDF is unavailable or does not belong to this note’s item.",
		extractFailed: "Could not save the extraction. See the debug log.",
		extractEmpty: "No annotations in this PDF.",
		extractImageUnavailable: "Annotation image unavailable",
		extractRules: "The note already has horizontal rules that would make the extracted block ambiguous.",
		dropDone: "PDF added.",
		dropFail: "Import failed. See the debug log.",
		previewCorrectionFailed: "Could not regenerate the preview with the corrected crop.",
		noteDropFailed: "Could not insert the dragged content into the note.",
		linkNote: "Link a standalone note", linkNoteEmpty: "No matching notes",
		linkNoteLoading: "Loading notes…",
		linkNoteRelationFailed: "The link was inserted, but the notes could not be added to Related.",
	},

	it: {
		citations: "Trama: Citazioni in libreria", citationsLoading: "Ricerca dei riferimenti…",
		citationsUnavailable: "Bibliografia non disponibile in Crossref.",
		citationsNoDOI: "Questo elemento non ha un DOI.",
		citationsFailed: "Impossibile recuperare o verificare i riferimenti.",
		citationsRetry: "Riprova", citationsClose: "Chiudi",
		citationsCount: "{found} di {total} riferimenti in questa libreria",
		citationsAdd: "Aggiungi a Related", citationsLinked: "Già collegato",
		citationsAdded: "Aggiunto a Related.",
		citationsCollection: "Aggiungi anche a «{name}»",
		citationsAddedToCollection: "Aggiunto a Related e a «{name}».",
		citationsReadOnly: "Questo elemento è in sola lettura.",
		citationsLinkFailed: "Impossibile aggiungere il collegamento.",
		citationsOpenFailed: "Impossibile aprire il riferimento.",
		toggle: "Vista a schede", items: "Elementi", notes: "Note", annotations: "Annotazioni",
		empty: "Niente da mostrare.", more: "Mostra altri", untitled: "(senza titolo)",
		standalone: "Nota indipendente", page: "p.",
		standaloneFilter: "Note indipendenti",
		selected: "selezionate", dragLabel: "annotazioni",
		childNote: "Nota", childNotes: "Note",
		openChildNote: "Apri la nota nel pannello di destra",
		preview: "Anteprima", copyAnnotation: "Copia come testo", copiedAnnotation: "Copiato",
		changeAnnotationColor: "Cambia colore dell’annotazione",
		pinNote: "Fissa nota", unpinNote: "Sblocca nota", pinnedNote: "Nota fissata",
		resizePinnedNote: "Ridimensiona la nota fissata",
		noteBack: "Nota precedente", noteForward: "Nota successiva", noteHistory: "Cronologia delle note",
		recentNotes: "Note recenti",
		itemOpenInReader: "Aperto nel lettore Zotero", itemsUnread: "Non letto / Senza stato", itemsGrid: "Griglia", itemsLayout: "Vista Items",
		itemsSort: "Ordina per", itemsSortYear: "Anno", itemsSortAuthor: "Autore", itemsSortJournal: "Rivista",
		itemsSortLastRead: "Ultima lettura", itemsSortDateAdded: "Data di aggiunta",
		itemsSortNative: "Ordine Zotero", itemsSortAdd: "Aggiungi campo", itemsSortAsc: "Crescente", itemsSortDesc: "Decrescente",
		itemsSortUp: "Sposta su", itemsSortDown: "Sposta giù", itemsSortRemove: "Rimuovi", readingMoveFailed: "Impossibile aggiornare lo stato di lettura.",
		readingFilter: "Stato di lettura", readingShowAll: "Mostra tutti", readingHidden: "nascosti", readingHiddenOne: "nascosto",
		summaryLabel: "Summary",
		fullNoteLabel: "Nota completa",
		editNote: "Modifica",
		editNoteTooltip: "Modifica in una finestra separata",
		allNotes: "Tutte le note", literatureNotes: "Letteratura", permanentNotes: "Permanenti", allColors: "Tutti i colori", annOne: "annotazione", annMany: "annotazioni", paperOne: "paper", paperMany: "paper", notFound: "non trovate", autoColor: "Colore automatico", neutralColor: "Neutro", changeColor: "Scegli il colore della nota",		
		dropTitle: "Aggiungi PDF",
		dropHasPdf: "Questo elemento ha già un allegato PDF.",
		dropNoPdf: "Si possono aggiungere solo file PDF.",
		dropOne: "Trascina un solo PDF alla volta.",
		dropReadOnly: "Questa libreria è in sola lettura.",
		dropNotRegular: "I file si possono aggiungere solo a elementi bibliografici.",
		dropConfirm: "Aggiungere «{file}» a «{title}»?",
		dropEmpty: "Trascina qui un PDF per importarlo.",
		dropNewConfirm: "Importare «{file}» in «{title}»?",
		dropClearSearch: "La ricerca verrà azzerata per mostrare l’elemento importato.",
		dropChooseCollection: "Seleziona una sola collezione o libreria per importare il PDF.",
		extractPDF: "Estrai annotazioni dal PDF",
		refreshPDF: "Aggiorna annotazioni estratte",
		exportNoteMarkdown: "Esporta in Markdown…",
		exportNoteMarkdownFailed: "Impossibile esportare la nota in Markdown.",
		extractAlready: "Questa nota contiene già un’estrazione. Usa Aggiorna annotazioni estratte.",
		extractMissing: "Questa nota non contiene un’estrazione di Trama.",
		extractInvalid: "I delimitatori del blocco estratto sono incompleti. La nota è rimasta intatta.",
		extractSource: "Il PDF sorgente non è disponibile o non appartiene all’elemento della nota.",
		extractFailed: "Impossibile salvare l’estrazione. Vedi il registro di debug.",
		extractEmpty: "Questo PDF non contiene annotazioni.",
		extractImageUnavailable: "Immagine dell’annotazione non disponibile",
		extractRules: "La nota contiene già linee orizzontali che renderebbero ambiguo il blocco da aggiornare.",
		dropDone: "PDF aggiunto.",
		dropFail: "Importazione non riuscita. Vedi il registro di debug.",
		previewCorrectionFailed: "Impossibile rigenerare l’anteprima con il ritaglio corretto.",
		noteDropFailed: "Impossibile inserire nella nota il contenuto trascinato.",
		linkNote: "Collega una nota standalone", linkNoteEmpty: "Nessuna nota corrispondente",
		linkNoteLoading: "Caricamento delle note…",
		linkNoteRelationFailed: "Il link è stato inserito, ma non è stato possibile aggiungere le note a Related.",
	},
};

// Inject the toolbar layout with the markup so an older cached stylesheet
// cannot place the reading filter below the tabs after a plugin update.
const WINDOW_CSS = `
#gnv-tab-bar {
  position: relative;
  z-index: 4;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  border-bottom: 1px solid rgba(128, 128, 128, .25);
  flex: none;
}

#gnv-tabs {
  display: flex;
  gap: 4px;
  padding: 8px 12px 0;
  min-width: 0;
  flex-wrap: nowrap;
  flex: 0 1 auto;
  overflow-x: auto;
  scrollbar-width: none;
  border-bottom: 0;
}

.gnv-reading-filter {
  position: relative;
  flex: none;
  white-space: nowrap;
}

.gnv-reading-filter summary {
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid rgba(128, 128, 128, .35);
  background: var(--material-background, Field);
  cursor: pointer;
}

.gnv-reading-options {
  position: absolute;
  inset-inline-end: 0;
  min-width: max-content;
  margin: 4px 0 0;
  padding: 8px 10px;
  border: 1px solid rgba(128, 128, 128, .4);
  border-radius: 8px;
  background: var(--material-background, Field);
  box-shadow: 0 6px 16px rgba(0, 0, 0, .22);
}

.gnv-reading-options label {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 0;
}

.gnv-reading-options button {
  margin-top: 6px;
}

#gnv-tabs .gnv-tab { flex: none; white-space: nowrap; }

.gnv-annot { -moz-user-select: none; user-select: none; cursor: grab; }
.gnv-annot:active { cursor: grabbing; }
.gnv-card.gnv-annot.gnv-selected {
  border-color: var(--gnv-color, #ffd400);
  outline: 2px solid var(--accent-blue, #4072e5);
  outline-offset: 2px;
}
.gnv-annot.gnv-dragging { opacity: .45; }
.gnv-sel-info { align-self: center; white-space: nowrap; font-size: .9em; color: var(--fill-secondary, GrayText); }
.gnv-sel-info:empty { display: none; }
.gnv-drag-ghost { position: fixed; left: -1000px; top: 0; padding: 6px 12px; border-radius: 6px; background: var(--accent-blue, #4072e5); color: #fff; font: menu; font-weight: 600; }
`;

function s(key) {
	const lang = (Zotero.locale || "en").toLowerCase().startsWith("it") ? "it" : "en";
	return STR[lang][key];
}

function h(doc, tag, props = {}, ...kids) {
	const el = doc.createElementNS(NS_HTML, tag);
	for (const [k, v] of Object.entries(props)) {
		if (v == null) continue;
		if (k === "class") el.className = v;
		else if (k === "style") el.style.cssText = v;
		else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
		else el.setAttribute(k, v);
	}
	for (const kid of kids.flat()) {
		if (kid == null || kid === false) continue;
		el.append(kid.nodeType ? kid : doc.createTextNode(String(kid)));
	}
	return el;
}

// Bibliographic titles can contain Zotero's inline italic markup.
function previewTitle(doc, title) {
	return title.split(/<(i|em)>([^<>]*)<\/\1>/gi)
		.flatMap((part, index) => index % 3 === 1 ? [] : index % 3 === 2 ? [h(doc, "em", {}, part)] : [part]);
}

function paperTitleMatches(paper, query) {
	const title = paper?.getDisplayTitle();
	return Boolean(title && cleanInlineText(title.replace(/<\/?(?:i|em)>/gi, "")).toLowerCase().includes(query));
}

function hashHue(str) {
	let n = 0;
	for (let i = 0; i < str.length; i++) n = (n * 31 + str.charCodeAt(i)) >>> 0;
	return n % 360;
}

/* ---------- icons ---------- */
const SVG_NS = "http://www.w3.org/2000/svg";
const ICONS = {
	star: [["path", { d: "M12 2.8 14.9 8.7 21.4 9.6 16.7 14.2 17.8 20.7 12 17.6 6.2 20.7 7.3 14.2 2.6 9.6 9.1 8.7Z" }]],
	person: [["circle", { cx: 12, cy: 8, r: 4 }], ["path", { d: "M4 21a8 8 0 0 1 16 0" }]],
	calendar: [["rect", { x: 3, y: 4, width: 18, height: 18, rx: 2 }], ["path", { d: "M16 2v4M8 2v4M3 10h18" }]],
	journal: [["path", { d: "M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" }], ["path", { d: "M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" }]],
	status: [["circle", { cx: 12, cy: 12, r: 8 }], ["circle", { cx: 12, cy: 12, r: 3 }]],
	tag: [["path", { d: "M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z" }], ["circle", { cx: 7, cy: 7, r: 1 }]],
	note: [
		["path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }],
		["polyline", { points: "14 2 14 8 20 8" }],
		["line", { x1: 8, y1: 13, x2: 16, y2: 13 }],
		["line", { x1: 8, y1: 17, x2: 13, y2: 17 }],
	],
	eye: [
		["path", { d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" }],
		["circle", { cx: 12, cy: 12, r: 3 }],
	],
	pin: [["path", { d: "M16 3l5 5-2 2-1.5-.5-3 3v3L12 18l-6-6 2.5-2.5h3l3-3L14 5zM9 15l-6 6" }]],
	bulb: [["path", { d: "M9 18h6M10 22h4" }], ["path", { d: "M9 15c0-2-4-3.500-4-7a7 7 0 0 1 14 0c0 3.500-4 5-4 7z" }]],
};

function icon(doc, name) {
	const svg = doc.createElementNS(SVG_NS, "svg");
	svg.setAttribute("viewBox", "0 0 24 24");
	svg.setAttribute("class", "gnv-ico");
	for (const [tag, attrs] of ICONS[name]) {
		const el = doc.createElementNS(SVG_NS, tag);
		for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
		svg.append(el);
	}
	return svg;
}

// Zotero's own CSS item-type icon (same markup as its React icons).
function typeIcon(doc, item) {
	let name = item.itemType;
	try { name = item.getItemTypeIconName() || name; } catch (e) { }
	return h(doc, "span", { class: "icon icon-css icon-item-type gnv-typeicon", "data-item-type": name });
}

function row(doc, iconName, ...kids) {
	return h(doc, "div", { class: "gnv-row" }, icon(doc, iconName), h(doc, "span", { class: "gnv-row-text" }, kids));
}

/* ---------- PDF first-page previews ----------
 * Render the first page with Zotero’s PDF.js worker.
 * A single render queue and two cache levels cover visible and idle requests. */

function attachmentPreviewID(att) {
	return `${att.libraryID}:${att.key}`;
}

async function cacheKeyForAttachment(att) {
	const path = await att.getFilePathAsync();
	if (!path) return null;
	try {
		const info = await IOUtils.stat(path);
		return `${attachmentPreviewID(att)}_${Math.round(info.lastModified)}_${info.size}`;
	}
	catch (e) {
		return null;
	}
}

function matchesPreviewID(key, id) {
	return key === id || key.startsWith(id + "_");
}

function getPreviewCacheDir() {
	const profileDir = Zotero.Profile?.dir || Services.dirsvc.get("ProfD", Ci.nsIFile).path;
	return PathUtils.join(profileDir, "cache", "gallery-notes-view");
}

function getPreviewManifestPath() {
	return PathUtils.join(getPreviewCacheDir(), "manifest.json");
}

function fileNameForCacheKey(cacheKey) {
	return `${cacheKey.replace(/[^a-zA-Z0-9_-]/g, "_")}.jpg`;
}

function base64ToBytes(dataUrl) {
	const comma = dataUrl.indexOf(",");
	const b64 = comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl;
	const bin = atob(b64);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
	return bytes;
}

function bytesToDataURL(bytes, mime = "image/jpeg") {
	let bin = "";
	for (let i = 0; i < bytes.length; i++) {
		bin += String.fromCharCode(bytes[i]);
	}
	return `data:${mime};base64,${btoa(bin)}`;
}

function ensureDiskCacheLoaded() {
	const state = G;
	if (!state.diskManifestLoad) {
		state.diskManifestLoad = (async () => {
			await IOUtils.makeDirectory(getPreviewCacheDir(), { createAncestors: true });
			let manifest = {};
			try {
				const raw = await IOUtils.readUTF8(getPreviewManifestPath());
				const parsed = JSON.parse(raw);
				if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) manifest = parsed;
			}
			catch (e) { }
			let changed = false;
			const entries = Object.entries(manifest);
			for (let i = 0; i < entries.length; i += 32) {
				await Promise.all(entries.slice(i, i + 32).map(async ([key, meta]) => {
					if (meta?.file !== fileNameForCacheKey(key)) {
						delete manifest[key];
						changed = true;
						return;
					}
					if (!Number.isSafeInteger(meta.bytes) || meta.bytes <= 0) {
						try {
							const { size } = await IOUtils.stat(PathUtils.join(getPreviewCacheDir(), meta.file));
							if (size > 0) meta.bytes = size;
							else delete manifest[key];
						}
						catch (e) {
							delete manifest[key];
						}
						changed = true;
					}
				}));
			}
			// A forced exit can leave a JPEG on disk before its index batch is saved.
			const indexed = new Set(Object.values(manifest).map(meta => meta.file));
			try {
				const children = await IOUtils.getChildren(getPreviewCacheDir());
				for (const path of children) {
					const name = PathUtils.filename(path);
					if (!indexed.has(name) && /^(?:worker-)?\d+_[A-Z0-9]{8}_\d+_\d+(?:_pdfkit)?\.jpg(?:\.tmp)?$/.test(name)) {
						await IOUtils.remove(path, { ignoreAbsent: true }).catch(error => Zotero.logError(error));
					}
				}
			}
			catch (error) {
				Zotero.logError(error);
			}
			state.diskManifest = manifest;
			state.diskPreviewBytes = Object.values(manifest).reduce((total, meta) => total + meta.bytes, 0);
			if (changed && G === state) scheduleManifestSave();
			return manifest;
		})().catch(error => {
			state.diskManifestLoad = null;
			throw error;
		});
	}
	return state.diskManifestLoad;
}

async function saveDiskManifest() {
	const state = G;
	if (!state?.diskManifest || !state.manifestDirty) return;
	state.manifestDirty = false;
	try {
		const path = getPreviewManifestPath();
		await IOUtils.writeUTF8(path, JSON.stringify(state.diskManifest), { tmpPath: path + ".tmp" });
	}
	catch (e) {
		state.manifestDirty = true;
		Zotero.logError(e);
	}
}

function scheduleManifestSave() {
	const state = G;
	if (!state) return;
	state.manifestDirty = true;
	if (state.manifestSavePending || state.manifestClosing) return;
	state.manifestSavePending = true;
	// Anchor the batch to its first change so continuous rendering still flushes.
	Zotero.Promise.delay(PREVIEW_MANIFEST_SAVE_DELAY).then(() => {
		if (G !== state || state.manifestClosing) return;
		return queuePreviewWrite(() => {
			state.manifestSavePending = false;
			return saveDiskManifest();
		});
	});
}

function forgetDiskPreview(state, key, meta) {
	if (state.diskManifest[key] !== meta) return;
	delete state.diskManifest[key];
	state.diskPreviewBytes -= meta.bytes;
}

async function removeDiskPreview(state, key, meta) {
	await IOUtils.remove(PathUtils.join(getPreviewCacheDir(), meta.file), { ignoreAbsent: true });
	forgetDiskPreview(state, key, meta);
}

function diskPreviewLimit(state) {
	return state.settings.items.previewCacheMB * 1000000;
}

async function trimDiskPreviewCache() {
	const state = G;
	const manifest = await ensureDiskCacheLoaded();
	const limit = diskPreviewLimit(state);
	if (state.diskPreviewBytes <= limit) return;
	const oldestFirst = Object.entries(manifest).sort((a, b) => (a[1].lastUsed || 0) - (b[1].lastUsed || 0));
	for (const [key, meta] of oldestFirst) {
		if (state.diskPreviewBytes <= limit) break;
		try {
			await removeDiskPreview(state, key, meta);
			scheduleManifestSave();
		}
		catch (error) {
			Zotero.logError(error);
		}
	}
}

function putPreviewCache(key, entry) {
	if (!G || !G.previewCache) return;
	if (G.previewCache.has(key)) G.previewCache.delete(key);
	G.previewCache.set(key, entry);
	while (G.previewCache.size > MAX_MEMORY_PREVIEWS) {
		const oldestKey = G.previewCache.keys().next().value;
		G.previewCache.delete(oldestKey);
	}
}

async function getPersistentPreview(cacheKey, stale) {
	if (!G) return null;
	if (G.previewCache && G.previewCache.has(cacheKey)) {
		const entry = G.previewCache.get(cacheKey);
		putPreviewCache(cacheKey, entry);
		const meta = G.diskManifest?.[cacheKey];
		if (meta) {
			meta.lastUsed = Date.now();
			scheduleManifestSave();
		}
		return entry;
	}
	let manifest;
	try {
		manifest = await ensureDiskCacheLoaded();
	}
	catch (e) {
		Zotero.logError(e);
		return null;
	}
	const meta = manifest && manifest[cacheKey];
	if (!meta || !meta.file) return null;

	const filePath = PathUtils.join(getPreviewCacheDir(), meta.file);
	try {
		const bytes = await IOUtils.read(filePath);
		if (stale() || manifest[cacheKey] !== meta) return null;
		const entry = {
			src: bytesToDataURL(bytes, "image/jpeg"),
			ratio: meta.ratio || 0.75,
		};
		meta.lastUsed = Date.now();
		putPreviewCache(cacheKey, entry);
		scheduleManifestSave();
		Zotero.debug(`[gallery-notes-view] disk cache hit: ${cacheKey}`);
		return entry;
	}
	catch (e) {
		Zotero.debug(`[gallery-notes-view] disk cache miss/error (${cacheKey}): ${e}`);
		if (!stale() && manifest[cacheKey] === meta) {
			forgetDiskPreview(G, cacheKey, meta);
			scheduleManifestSave();
		}
		return null;
	}
}

function queuePreviewWrite(write) {
	const state = G;
	state.previewWrites = state.previewWrites
		.then(() => { if (G === state) return write(); })
		.catch(e => Zotero.logError(e));
	return state.previewWrites;
}

async function putPersistentPreview(id, cacheKey, extracted, invalidated) {
	if (invalidated()) return;
	const state = G;
	const manifest = await ensureDiskCacheLoaded();

	if (invalidated()) return;
	const bytes = base64ToBytes(extracted.src);
	if (bytes.length > diskPreviewLimit(state)) return;
	const file = fileNameForCacheKey(cacheKey);
	const filePath = PathUtils.join(getPreviewCacheDir(), file);
	try {
		await IOUtils.write(filePath, bytes, { tmpPath: filePath + ".tmp" });
		if (invalidated()) {
			await IOUtils.remove(filePath);
			return;
		}
		for (const k of Object.keys(manifest)) {
			if (k === cacheKey || !matchesPreviewID(k, id)) continue;
			try { await removeDiskPreview(state, k, manifest[k]); } catch (e) { Zotero.logError(e); }
		}
		state.diskPreviewBytes += bytes.length - (manifest[cacheKey]?.bytes ?? 0);
		manifest[cacheKey] = {
			file,
			bytes: bytes.length,
			ratio: extracted.ratio || 0.75,
			lastUsed: Date.now(),
		};

		scheduleManifestSave();
		if (state.diskPreviewBytes > diskPreviewLimit(state)) await trimDiskPreviewCache();
		Zotero.debug(`[gallery-notes-view] disk cache saved: ${filePath}`);
	}
	catch (e) {
		Zotero.logError(e);
	}
}

function invalidatePreviewCache(ids) {
	if (!G || !ids.length) return;
	const state = G;
	for (const id of ids) {
		state.previewRevisions.set(id, (state.previewRevisions.get(id) || 0) + 1);
	}
	const matches = key => ids.some(id => matchesPreviewID(key, id) || matchesPreviewID(key, "worker-" + id));
	for (const key of state.previewCache.keys()) {
		if (matches(key)) state.previewCache.delete(key);
	}
	queuePreviewWrite(async () => {
		const manifest = await ensureDiskCacheLoaded();
		let changed = false;
		for (const key of Object.keys(manifest)) {
			if (!matches(key)) continue;
			const meta = manifest[key];
			try {
				await removeDiskPreview(state, key, meta);
			}
			catch (error) {
				Zotero.logError(error);
				forgetDiskPreview(state, key, meta);
			}
			changed = true;
		}
		if (changed) {
			state.manifestDirty = true;
			await saveDiskManifest();
		}
	});
	const pending = state.previewWrites;
	for (const id of ids) state.previewInvalidations.set(id, pending);
	pending.then(() => {
		for (const id of ids) {
			if (state.previewInvalidations.get(id) === pending) state.previewInvalidations.delete(id);
		}
	});
	return pending;
}

function mountCachedPreview(win, st, cover, cached) {
	const img = h(win.document, "img", {
		class: "gnv-cached-preview gnv-preview-surface",
		alt: "",
	});
	cover.append(img);
	st.live.add(img);
	cover._gnvEl = img;
	img.addEventListener("load", () => {
		if (cover._gnvEl === img) img.classList.add("gnv-preview-ready");
	}, { once: true });
	img.src = cached.src;
}

function teardownPreviews(st) {
	stopBackgroundPreviews(st);
	st.noteExcerptObserver?.disconnect();
	st.tagRowsObserver?.disconnect();
	for (const card of st.itemCards.values()) {
		if (card._gnvCover) stopPreview(st, card._gnvCover);
	}
	st.itemCards.clear();
	if (st.io) { st.io.disconnect(); st.io = null; }
	for (const el of st.live) { try { el.remove(); } catch (e) { } }
	st.live.clear();
}

function makeObserver(win, st) {
	return new win.IntersectionObserver((entries) => {
		for (const e of entries) {
			if (e.isIntersecting) {
				if (!promoteBackgroundPreview(e.target._gnvRequest)) startPreview(win, st, e.target);
			}
			else stopPreview(st, e.target, { retainImage: true });
		}
	}, { root: st.itemsGrid, rootMargin: `${PREVIEW_OBSERVER_MARGIN}px 0px` });
}

function promoteBackgroundPreview(request) {
	if (!request?.background || request.stale()) return false;
	request.background = false;
	if (G.backgroundPreview === request) G.backgroundPreview = null;
	return true;
}

function stopBackgroundPreviews(st, keepNearby = false) {
	const win = st.host.ownerDocument.defaultView;
	if (st.backgroundPreviewTimer != null) win.clearTimeout(st.backgroundPreviewTimer);
	if (st.backgroundPreviewIdle != null) win.cancelIdleCallback(st.backgroundPreviewIdle);
	st.backgroundPreviewTimer = null;
	st.backgroundPreviewIdle = null;
	const request = G?.backgroundPreview;
	if (request?.st !== st) return;
	// Scroll events can arrive before the intersection observer promotes the card.
	if (keepNearby && visiblePreview(request, PREVIEW_OBSERVER_MARGIN)) {
		promoteBackgroundPreview(request);
	}
	else request.abort.abort();
}

function finishBackgroundPreview(request) {
	if (!request.background) return;
	if (G?.backgroundPreview === request) G.backgroundPreview = null;
	if (request.cover._gnvRequest === request) request.cover._gnvRequest = null;
}

function scheduleBackgroundPreviews(win, st) {
	if (st.backgroundPreviewTimer != null || st.backgroundPreviewIdle != null
		|| !st.active || st.tab !== "items" || !isLibraryTabSelected(win)
		|| !G?.settings.items.covers) return;
	st.backgroundPreviewTimer = win.setTimeout(() => {
		st.backgroundPreviewTimer = null;
		st.backgroundPreviewIdle = win.requestIdleCallback(() => {
			st.backgroundPreviewIdle = null;
			if (G?.windows.get(win) !== st || !st.active || st.tab !== "items"
				|| !isLibraryTabSelected(win)
				|| !G.settings.items.covers) return;
			if (!win.document.hasFocus() || G.backgroundPreview || G.renderingPreview || G.activePreviewLookups
				|| win.performance.now() - st.lastPreviewScroll < BACKGROUND_PREVIEW_DELAY) {
				scheduleBackgroundPreviews(win, st);
				return;
			}
			const viewport = st.itemsGrid.getBoundingClientRect();
			if (!viewport.height) {
				scheduleBackgroundPreviews(win, st);
				return;
			}
			for (const { _gnvCover: cover } of st.itemCards.values()) {
				if (!cover || cover._gnvRequest || cover._gnvPreviewKey || st.preparedCovers.has(cover)
					|| !cover._gnvItem.isRegularItem() || cover.getBoundingClientRect().top < viewport.bottom) continue;
				st.preparedCovers.add(cover);
				startPreview(win, st, cover, { background: true });
				scheduleBackgroundPreviews(win, st);
				break;
			}
		});
	}, BACKGROUND_PREVIEW_DELAY);
}

function runPreviewLookups(state) {
	state.previewLookups = state.previewLookups.filter(request => !request.stale());
	while (state.previewLookups.length && state.activePreviewLookups < MAX_PREVIEW_LOOKUPS) {
		const visible = state.previewLookups.findIndex(request => visiblePreview(request));
		const foreground = visible >= 0 ? visible : state.previewLookups.findIndex(request => !request.background);
		const [request] = state.previewLookups.splice(Math.max(0, foreground), 1);
		state.activePreviewLookups++;
		loadPreview(request, request.force).then(queued => {
			if (!queued) finishBackgroundPreview(request);
		}).catch(e => {
			Zotero.logError(e);
			if (request.background) finishBackgroundPreview(request);
			else retryPreview(request);
		}).finally(() => {
			state.activePreviewLookups--;
			if (G === state) runPreviewLookups(state);
		});
	}
}

function startPreview(win, st, cover, { recheck = false, force = false, retried = false, background = false } = {}) {
	if (!st.active || !G?.settings.items.covers || (cover._gnvRequest && !recheck && !force)) return;
	const state = G;
	st.retainedPreviews.delete(cover);
	cover._gnvRequest?.abort.abort();
	const abort = new win.AbortController();
	const request = {
		win, st, cover, abort, force, retried, background,
	};
	request.stale = () => G !== state || abort.signal.aborted || !cover.isConnected
		|| (background && (!st.active || st.tab !== "items"));
	cover._gnvRequest = request;
	if (background) {
		state.backgroundPreview = request;
		abort.signal.addEventListener("abort", () => {
			st.preparedCovers.delete(cover);
			finishBackgroundPreview(request);
		}, { once: true });
	}
	state.previewLookups.push(request);
	runPreviewLookups(state);
}

function retryPreview(request) {
	if (request.background || request.force || request.retried || request.stale()) return;
	Zotero.Promise.delay(250).then(() => {
		if (!request.stale()) {
			startPreview(request.win, request.st, request.cover, { recheck: true, retried: true });
		}
	});
}

function clearPreview(st, cover) {
	st.retainedPreviews.delete(cover);
	const el = cover._gnvEl;
	if (el) {
		el.remove();
		st.live.delete(el);
	}
	cover._gnvEl = null;
	cover._gnvPreviewKey = null;
}

function stopPreview(st, cover, { retainImage = false } = {}) {
	cover._gnvRequest?.abort.abort();
	cover._gnvRequest = null;
	if (!retainImage || cover._gnvEl?.localName !== "img") {
		clearPreview(st, cover);
		return;
	}
	// Keep recently viewed JPEGs mounted. Native readers are always released.
	st.retainedPreviews.delete(cover);
	st.retainedPreviews.add(cover);
	if (st.retainedPreviews.size > MAX_RETAINED_PREVIEWS) {
		clearPreview(st, st.retainedPreviews.values().next().value);
	}
}

async function loadPreview(request, force) {
	const { win, st, cover, stale } = request;
	if (stale()) return;
	const item = cover._gnvItem;
	let att = null;
	if (item.isAttachment() && item.isPDFAttachment()) att = item;
	else if (item.isRegularItem()) {
		cover._gnvAttachmentURL = item.getField("url");
		att = await findAvailablePDF(item);
	}
	if (stale()) return;
	cover._gnvAttachmentID = att?.id;
	if (!att) {
		if (!force) clearPreview(st, cover);
		return;
	}

	const state = G;
	const id = attachmentPreviewID(att);
	const revision = state.previewRevisions.get(id);
	const invalidated = () => G !== state || state.previewRevisions.get(id) !== revision;
	const attachmentKey = await cacheKeyForAttachment(att);
	if (stale() || invalidated()) return;
	if (!attachmentKey) {
		if (!force) clearPreview(st, cover);
		return;
	}
	const cacheKey = "worker-" + attachmentKey;
	if (force) {
		await state.previewInvalidations.get(id);
		if (!stale() && !invalidated()) return queuePreviewRender(state, cacheKey, id, att, revision, request);
		return;
	}
	if (cover._gnvPreviewKey === cacheKey) return;
	clearPreview(st, cover);

	// A deletion may still be removing this attachment's old JPEG.
	await state.previewInvalidations.get(id);
	if (stale() || invalidated()) return;
	if (request.background) {
		const manifest = await ensureDiskCacheLoaded().catch(() => null);
		if (stale() || invalidated()) return;
		if (request.background) {
			if (state.previewCache.has(cacheKey) || manifest?.[cacheKey]?.file
				|| state.previewCache.has(attachmentKey) || manifest?.[attachmentKey]?.file) return;
			return queuePreviewRender(state, cacheKey, id, att, revision, request);
		}
	}
	const canceled = () => stale() || invalidated();
	let cached = await getPersistentPreview(cacheKey, canceled);
	// Older releases used the unprefixed cache key for the same PDF revision.
	if (!cached && !canceled()) cached = await getPersistentPreview(attachmentKey, canceled);
	if (stale() || invalidated()) return;
	// Another render may have populated memory while this request read the disk.
	const entry = G.previewCache.get(cacheKey) || cached;
	if (entry) {
		mountCachedPreview(win, st, cover, entry);
		cover._gnvPreviewKey = cacheKey;
		return;
	}
	queuePreviewRender(state, cacheKey, id, att, revision, request);
}

function queuePreviewRender(state, cacheKey, id, att, revision, request) {
	const queueKey = request.force ? cacheKey + "_manual" : cacheKey;
	let job = state.previewJobs.get(queueKey);
	if (!job || job.revision !== revision) {
		job = { cacheKey, queueKey, id, att, revision, requests: new Set() };
		job.invalidated = () => G !== state || state.previewRevisions.get(id) !== revision;
		state.previewJobs.set(queueKey, job);
	}
	const background = state.backgroundPreview;
	if (!request.background && background && !job.requests.has(background)) {
		if (visiblePreview(background, PREVIEW_OBSERVER_MARGIN)) promoteBackgroundPreview(background);
		else background.abort.abort();
	}
	job.requests.add(request);
	runPreviewRenders(state).catch(e => Zotero.logError(e));
	return true;
}

function visiblePreview({ cover, st }, margin = 0) {
	if (!st.active || st.tab !== "items") return false;
	const card = cover.getBoundingClientRect();
	const grid = st.itemsGrid.getBoundingClientRect();
	return card.bottom > grid.top - margin && card.top < grid.bottom + margin;
}

async function runPreviewRenders(state) {
	if (state.renderingPreview) return;
	state.renderingPreview = true;
	try {
		while (G === state && state.previewJobs.size) {
			const pending = [];
			for (const job of state.previewJobs.values()) {
				for (const request of job.requests) {
					if (request.stale() || job.invalidated()) {
						job.requests.delete(request);
						finishBackgroundPreview(request);
					}
				}
				if (job.invalidated() || !job.requests.size) {
					state.previewJobs.delete(job.queueKey);
					continue;
				}
				const requests = [...job.requests];
				const visible = requests.find(request => visiblePreview(request));
				const foreground = visible || requests.find(request => !request.background);
				pending.push({ job, request: foreground || requests[0], visible: !!visible, foreground: !!foreground });
			}
			const next = pending.find(entry => entry.visible) || pending.find(entry => entry.foreground) || pending[0];
			if (!next) break;
			try {
				await renderPreviewJob(next.job, next.request);
			}
			catch (e) {
				Zotero.logError(e);
				failPreviewJob(next.job);
			}
			finally {
				finishBackgroundPreview(next.request);
			}
			// A job with remaining requests lost its source card during rendering.
			if (!next.job.requests.size && state.previewJobs.get(next.job.queueKey) === next.job) {
				state.previewJobs.delete(next.job.queueKey);
			}
		}
	}
	finally {
		state.renderingPreview = false;
	}
}

function failPreviewJob(job) {
	for (const request of job.requests) {
		if (request.force && !request.stale()) showMessage("Trama", s("previewCorrectionFailed"));
		else retryPreview(request);
	}
	job.requests.clear();
}

async function publishCorrectedPreview(job, request, entry) {
	const img = new request.win.Image();
	img.src = entry.src;
	await img.decode();
	if (request.stale() || job.invalidated()) {
		job.requests.delete(request);
		return;
	}
	const waiting = G.previewJobs.get(job.cacheKey);
	if (waiting && waiting.revision === job.revision) {
		for (const consumer of waiting.requests) job.requests.add(consumer);
		G.previewJobs.delete(job.cacheKey);
	}
	for (const consumer of job.requests) {
		if (!consumer.background && !consumer.stale()) clearPreview(consumer.st, consumer.cover);
	}
	publishPreview(job, entry);
}

function publishPreview(job, entry) {
	putPreviewCache(job.cacheKey, entry);
	queuePreviewWrite(() => putPersistentPreview("worker-" + job.id, job.cacheKey, entry, job.invalidated));
	for (const consumer of job.requests) {
		if (consumer.stale() || consumer.background) continue;
		mountCachedPreview(consumer.win, consumer.st, consumer.cover, entry);
		consumer.cover._gnvPreviewKey = job.cacheKey;
	}
	job.requests.clear();
}

function getPDFPreviewWorker(win, st) {
	if (!st.pdfPreviewFrame) {
		// Read the XPI entry as a local resource. Zotero.HTTP's URL handling
		// can throw on jar: URLs in Zotero 11, before the worker starts.
		G.pdfPreviewSource ??= Zotero.File.getContentsFromURL(G.rootURI + "preview-worker.mjs");
		const doc = win.document;
		const frame = doc.createXULElement("browser");
		frame.setAttribute("type", "content");
		frame.setAttribute("disablefastfind", "true");
		frame.setAttribute("src", "resource://zotero/reader/reader.html");
		frame.style.cssText = "position:fixed; width:1px; height:1px; opacity:0; pointer-events:none";
		st.pdfPreviewFrame = frame;
		st.pdfPreviewReady = new Promise((resolve, reject) => {
			const onLoad = event => {
				const renderingDoc = frame.contentDocument;
				if ((event.originalTarget ?? event.target) !== renderingDoc || !renderingDoc?.head
					|| !renderingDoc.documentURI.endsWith("/reader/reader.html")) return;
				frame.removeEventListener("load", onLoad, true);
				try {
					if (st.pdfPreviewFrame !== frame) return;
					renderingDoc.addEventListener("TramaPreviewWorkerReady", () => {
						resolve(frame.contentWindow.wrappedJSObject.tramaPreviewWorker);
					}, { once: true }, true);
					const script = h(renderingDoc, "script", { type: "module" }, G.pdfPreviewSource
						+ '\n document.dispatchEvent(new Event("TramaPreviewWorkerReady"));');
					script.addEventListener("error", () => reject(new Error("Could not load the PDF preview worker")), { once: true });
					renderingDoc.head.append(script);
				}
				catch (error) {
					reject(error);
				}
			};
			frame.addEventListener("load", onLoad, true);
		});
		doc.documentElement.append(frame);
	}
	return st.pdfPreviewReady;
}

function closePDFPreviewWorker(st) {
	const frame = st.pdfPreviewFrame;
	st.pdfPreviewFrame = null;
	st.pdfPreviewReady = null;
	try {
		frame?.contentWindow?.wrappedJSObject?.tramaPreviewWorker?.close();
	}
	catch (error) {
		Zotero.logError(error);
	}
	finally {
		frame?.remove();
	}
}

async function renderPreviewJob(job, request) {
	const { win, st, stale } = request;
	const controller = new win.AbortController();
	let engine;
	const cancel = () => {
		controller.abort();
		engine?.cancel();
	};
	const signal = request.abort.signal;
	let timer;
	signal.addEventListener("abort", cancel, { once: true });
	try {
		const result = await Promise.race([
			(async () => {
				if (stale() || job.invalidated()) return null;
				engine = await getPDFPreviewWorker(win, st);
				if (controller.signal.aborted) return null;
				const path = await job.att.getFilePathAsync();
				if (!path || controller.signal.aborted) return null;
				const bytes = await IOUtils.read(path);
				if (controller.signal.aborted) return null;
				const frame = st.pdfPreviewFrame;
				return engine.render(Components.utils.cloneInto(bytes, frame.contentWindow));
			})(),
			new Promise(resolve => {
				timer = win.setTimeout(() => {
					Zotero.debug("[gallery-notes-view] PDF preview worker timed out");
					cancel();
					closePDFPreviewWorker(st);
					resolve(null);
				}, 6000);
			}),
		]);
		if (stale() || job.invalidated()) job.requests.delete(request);
		else if (result && request.force) await publishCorrectedPreview(job, request, result);
		else if (result) publishPreview(job, result);
		else failPreviewJob(job);
	}
	catch (error) {
		if (stale()) job.requests.delete(request);
		else {
			Zotero.logError(error);
			closePDFPreviewWorker(st);
			failPreviewJob(job);
		}
	}
	finally {
		win.clearTimeout(timer);
		signal.removeEventListener("abort", cancel);
	}
}

function htmlToText(win, html) {
	const doc = new win.DOMParser().parseFromString(html || "", "text/html");
	return (doc.body.textContent || "").replace(/\n{3,}/g, "\n\n").trim();
}

const SUMMARY_KEYWORDS = "(?:ai\\s+summary|executive\\s+summary|summary|riassunto|sintesi|abstract|tl;?dr)";
// Tolerates "##", "**", emoji, "1." and similar decorations before the keyword.
const SUMMARY_PREFIX = "^[^\\p{L}\\p{N}]*(?:\\d+[.)]\\s*)?";
const SUMMARY_HEADING_RE = new RegExp(SUMMARY_PREFIX + SUMMARY_KEYWORDS + "[^\\p{L}\\p{N}]*$", "iu");
const SUMMARY_INLINE_RE = new RegExp(SUMMARY_PREFIX + SUMMARY_KEYWORDS + "[*_]*(?:\\s*:|\\s+[-–—])[*_]*\\s*(.*[\\p{L}\\p{N}].*)$", "iu");
const SUMMARY_TITLE_RE = new RegExp(SUMMARY_PREFIX + SUMMARY_KEYWORDS + "(?![\\p{L}\\p{N}])", "iu");
const ABSTRACT_RE = new RegExp(SUMMARY_PREFIX + "abstract", "iu");
const ANY_HEADING_TAG_RE = /^H[1-6]$/i;
// Used only when the Summary label is a plain paragraph (not an H1-H6 heading).
const NEXT_SECTION_RE = /^[^\p{L}\p{N}]*(?:\d+[.)]\s*)?(?:abstract|introduction|introduzione|methods?|metodi|results?|risultati|discussion|discussione|conclusions?|conclusioni|notes?|note|appunti|comments?|commenti|quotes?|citazioni|annotations?|annotazioni|keywords|parole chiave|references|bibliografia)\s*:?[*_\s]*$/iu;
const BULLET_LINE_RE = /^(\s*)(?:[-*•▪▸‣–—]|(?:\d+|[a-zA-Z])[.)])\s+(.+)$/;
const SUMMARY_BULLETS = ["•", "◦", "▪"];
const HIGHLIGHTS_RE = new RegExp(SUMMARY_PREFIX + "highlights?[^\\p{L}\\p{N}]*$", "iu");
const HAS_CONTENT_RE = /[\p{L}\p{N}]/u;
const IDEA_RE = new RegExp(SUMMARY_PREFIX + "idea[^\\p{L}\\p{N}]*$", "iu");
// Zotero's highlighter colours.
// The colour chosen by the user for a note is stored in a technical tag, so that it syncs with the note.
const NOTE_COLOR_TAG_PREFIX = "gnv-color:";
const NOTE_COLOR_TAG_RE = /^gnv-color:(#[0-9a-f]{6})$/i;

function cleanInlineText(str) {
	return (str || "").replace(/\s+/g, " ").trim();
}

function noteBulletColor(item) {
	const ownNodes = selector => [...item.querySelectorAll(selector)].filter(node => node.closest("li") === item);
	for (const marker of ownNodes("span[style]")) {
		if (marker.textContent === "\u2060" && marker.style.color) return marker.style.color;
	}
	for (const node of ownNodes("[data-annotation]")) {
		try {
			const raw = node.getAttribute("data-annotation");
			const { color } = JSON.parse(raw.startsWith("{") ? raw : decodeURIComponent(raw));
			if (typeof color === "string" && /^#[0-9a-f]{6}$/i.test(color)) return color;
		}
		catch (error) {
			// A note may contain malformed or incomplete annotation data.
		}
	}
	return "";
}

function colorNoteEditorMarkers(entry) {
	const { doc } = entry;
	const itemsByColor = new Map();
	const items = doc.querySelectorAll(".ProseMirror ul > li");
	for (const item of items) {
		const color = noteBulletColor(item);
		if (!color) continue;
		if (!itemsByColor.has(color)) itemsByColor.set(color, []);
		// Target the DOM position without adding attributes to ProseMirror's editable content.
		const steps = [];
		for (let element = item; !element.classList.contains("ProseMirror"); element = element.parentElement) {
			steps.unshift(`:nth-child(${Array.prototype.indexOf.call(element.parentElement.children, element) + 1})`);
		}
		itemsByColor.get(color).push(".ProseMirror > " + steps.join(" > "));
	}
	if (!entry.markerStyles && !itemsByColor.size) return;
	if (!entry.markerStyles) {
		entry.markerStyles = h(doc, "style");
		doc.head.append(entry.markerStyles);
	}
	const css = [...itemsByColor].map(([color, selectors]) =>
		`:is(${selectors.join(",")})::marker { color: ${color}; font-size: 1.45em; }`).join("\n");
	if (entry.markerStyles.textContent !== css) entry.markerStyles.textContent = css;
}

function parseListItemElement(liEl) {
	const childLists = [...liEl.children]
		.filter(ch => /^(UL|OL)$/i.test(ch.tagName))
		.map(listEl => ({
			type: listEl.tagName.toLowerCase() === "ol" ? "ol" : "ul",
			items: [...listEl.children]
				.filter(ch => /^LI$/i.test(ch.tagName))
				.map(parseListItemElement)
				.filter(item => item.text || item.children.length),
		}))
		.filter(list => list.items.length);

	const ownText = cleanInlineText(
		[...liEl.childNodes]
			.filter(n => !(n.nodeType === 1 && /^(UL|OL)$/i.test(n.tagName)))
			.map(n => n.textContent || "")
			.join("")
	);

	return { type: "li", text: ownText, children: childLists, color: noteBulletColor(liEl) };
}

function parseBulletedLinesToList(lines) {
	const rootItems = [];
	const stack = [];

	for (const rawLine of lines) {
		const m = rawLine.match(BULLET_LINE_RE);
		if (!m) continue;
		const indent = m[1].replace(/\t/g, "    ").length;
		const text = cleanInlineText(m[2]);
		if (!text) continue;

		const newItem = { type: "li", text, children: [] };
		while (stack.length > 0 && indent <= stack[stack.length - 1].indent) {
			stack.pop();
		}

		if (stack.length === 0) {
			rootItems.push(newItem);
		}
		else {
			const parentItem = stack[stack.length - 1].item;
			let subList = parentItem.children.find(c => c.type === "ul");
			if (!subList) {
				subList = { type: "ul", items: [] };
				parentItem.children.push(subList);
			}
			subList.items.push(newItem);
		}
		stack.push({ indent, item: newItem });
	}

	return rootItems.length ? [{ type: "ul", items: rootItems }] : [];
}

/* Flattens the note into a linear list of blocks: Zotero wraps the whole note in
 * <div data-schema-version="…">, and lines may be separated by <br> only. */
function getNoteBlocks(root) {
	const doc = root.ownerDocument;
	const out = [];
	let line = [];
	const flushLine = () => {
		if (line.some(n => (n.textContent || "").trim())) {
			const p = doc.createElement("p");
			p.append(...line.map(n => n.cloneNode(true)));
			out.push(p);
		}
		line = [];
	};
	for (const node of [...root.childNodes]) {
		const tag = node.nodeType === 1 ? node.tagName.toUpperCase() : "";
		if (tag === "BR") {
			flushLine();
		}
		else if (/^(DIV|SECTION|ARTICLE|MAIN|P)$/.test(tag)) {
			flushLine();
			out.push(...getNoteBlocks(node));
		}
		else if (/^(H[1-6]|UL|OL|BLOCKQUOTE|PRE|TABLE|HR)$/.test(tag)) {
			flushLine();
			out.push(node);
		}
		else {
			line.push(node); // text and inline formatting
		}
	}
	flushLine();
	return out;
}

function headingLevel(el) {
	return ANY_HEADING_TAG_RE.test(el.tagName) ? Number(el.tagName[1]) : 0;
}

function collectSummaryNodes(elements, summaryLevel) {
	const nodes = [];
	let pendingBullets = [];
	const flushBullets = () => {
		if (!pendingBullets.length) return;
		nodes.push(...parseBulletedLinesToList(pendingBullets));
		pendingBullets = [];
	};

	for (const el of elements) {
		const tag = el.tagName.toUpperCase();
		if (tag === "HR") break;
		const singleLine = cleanInlineText(el.textContent || "");
		if (!singleLine) continue;

		const level = headingLevel(el);
		if (level) {
			// A heading Summary ends at a heading of the same or higher rank;
			// deeper headings are subsections of the Summary.
			if (!summaryLevel || level <= summaryLevel) break;
			flushBullets();
			nodes.push({ type: "h", text: singleLine });
			continue;
		}
		if (!summaryLevel && (nodes.length || pendingBullets.length) && NEXT_SECTION_RE.test(singleLine)) break;

		if (tag === "UL" || tag === "OL") {
			flushBullets();
			const items = [...el.children]
				.filter(ch => /^LI$/i.test(ch.tagName))
				.map(parseListItemElement)
				.filter(item => item.text || item.children.length);
			if (items.length) nodes.push({ type: tag.toLowerCase(), items });
			continue;
		}

		const rawLines = (el.textContent || "").replace(/\r\n/g, "\n").split("\n").filter(l => l.trim());
		if (rawLines.every(l => BULLET_LINE_RE.test(l))) {
			pendingBullets.push(...rawLines);
			continue;
		}

		flushBullets();
		nodes.push({ type: "p", text: singleLine });
	}

	flushBullets();
	return nodes;
}

function nodesToPlainText(nodes) {
	const parts = [];
	const walkList = (listNode, depth) => {
		const pad = "  ".repeat(depth);
		listNode.items.forEach((item, idx) => {
			const marker = listNode.type === "ol" ? `${idx + 1}.` : "•";
			if (item.text) parts.push(`${pad}${marker} ${item.text}`);
			for (const ch of item.children) walkList(ch, depth + 1);
		});
	};
	for (const n of nodes || []) {
		if ((n.type === "p" || n.type === "h") && n.text) parts.push(n.text);
		else if (n.type === "ul" || n.type === "ol") walkList(n, 0);
	}
	return parts.join("\n").trim();
}

function findSummary(blocks) {
	// Two passes: a real Summary always wins over an Abstract.
	for (const abstractPass of [false, true]) {
		for (let i = 0; i < blocks.length; i++) {
			if (/^(UL|OL|TABLE)$/i.test(blocks[i].tagName)) continue;
			const raw = cleanInlineText(blocks[i].textContent || "");
			if (!raw || ABSTRACT_RE.test(raw) !== abstractPass) continue;

			const level = headingLevel(blocks[i]);
			const isLabel = SUMMARY_HEADING_RE.test(raw);
			const inline = isLabel ? null : raw.match(SUMMARY_INLINE_RE);
			if (!isLabel && !inline && !(level && SUMMARY_TITLE_RE.test(raw))) continue;

			const nodes = [
				...(inline ? [{ type: "p", text: inline[1] }] : []),
				...collectSummaryNodes(blocks.slice(i + 1), level),
			];
			const text = nodesToPlainText(nodes);
						if (HAS_CONTENT_RE.test(text)) return { text, nodes, hasSummary: true };
		}
	}
	return null;
}

// Card excerpt for notes without a Summary: it starts at "Highlights". If there is no such section, the YAML header, the note heading and the paper title are skipped.
function buildNoteExcerpt(blocks, noteTitle, paperTitle, limit) {
	const normalize = str => (str || "").replace(/<[^>]+>/g, "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
	const start = blocks.findIndex(b => HIGHLIGHTS_RE.test(cleanInlineText(b.textContent)));
	const skipped = new Set([noteTitle, paperTitle].map(normalize));
	const body = start >= 0
		? blocks.slice(start)
		: blocks.filter(b => !(b.tagName.toUpperCase() === "PRE" && /^\s*(?:template|items)\s*:/i.test(b.textContent))
			&& !skipped.has(normalize(b.textContent)));

	const parts = [];
	// Headings are written only when some content follows them, so empty sections are left out.
	let pending = [];
	for (const el of body) {
		const tag = el.tagName.toUpperCase();
		if (tag === "HR") continue;

		const level = headingLevel(el);
		if (level) {
			pending = pending.filter(p => p.level < level);
			pending.push({ level, text: cleanInlineText(el.textContent) });
			continue;
		}

		let text;
		if (tag === "UL" || tag === "OL") {
			const items = [...el.children]
				.filter(ch => /^LI$/i.test(ch.tagName))
				.map(parseListItemElement);
			text = nodesToPlainText([{ type: tag.toLowerCase(), items }]);
		}
		else {
			text = cleanInlineText(el.textContent);
		}
		if (!HAS_CONTENT_RE.test(text)) continue;

		parts.push(...pending.map(p => p.text), text);
		pending = [];
	}
	return parts.join("\n").slice(0, limit);
}

function extractNoteSummary(blocks, noteTitle, paperTitle, excerptLimit = 500) {

	// An "Idea" heading, when it has some content, provides the card text.
	const ideaIndex = blocks.findIndex(b => headingLevel(b) && IDEA_RE.test(cleanInlineText(b.textContent)));
	if (ideaIndex >= 0) {
		const nodes = collectSummaryNodes(blocks.slice(ideaIndex + 1), headingLevel(blocks[ideaIndex]));
		const text = nodesToPlainText(nodes);
		if (HAS_CONTENT_RE.test(text)) return { text, nodes, hasSummary: false };
	}

	const summary = findSummary(blocks);
	if (summary) return summary;

	const excerpt = buildNoteExcerpt(blocks, noteTitle, paperTitle, excerptLimit);
	return {
		text: excerpt,
		nodes: excerpt ? [{ type: "p", text: excerpt }] : [],
		hasSummary: false,
	};
}

const NOTE_EXCERPT_LENGTHS = {
	short: { characters: 180, lines: 3 },
	medium: { characters: 500, lines: 6 },
	long: { characters: 1000, lines: 12 },
};

function renderSummaryStructure(doc, nodes) {
	const buildList = (listNode, depth = 0) => {
		const isOl = listNode.type === "ol";
		const listEl = h(doc, "div", {
			class: "gnv-summary-list" + (depth > 0 ? " gnv-summary-sublist" : ""),
			style: `margin-left:${depth * 18}px;`,
		});

		(listNode.items || []).forEach((item, idx) => {
			const markerText = isOl
				? `${idx + 1}.`
				: SUMMARY_BULLETS[Math.min(depth, SUMMARY_BULLETS.length - 1)];

			listEl.append(
				h(doc, "div", { class: "gnv-summary-li" },
					h(doc, "span", { class: "gnv-summary-marker", "aria-hidden": "true",
						style: !isOl && item.color ? `color:${item.color}` : null }, markerText),
					h(doc, "div", { class: "gnv-summary-li-content" },
						item.text && h(doc, "div", { class: "gnv-summary-li-text" }, item.text),
						...(item.children || [])
							.filter(ch => ch.type === "ul" || ch.type === "ol")
							.map(ch => buildList(ch, depth + 1))
					)
				)
			);
		});

		return listEl;
	};

	const out = [];
	for (const n of nodes || []) {
		if (n.type === "ul" || n.type === "ol") out.push(buildList(n, 0));
		else if (n.type === "p" && n.text) out.push(h(doc, "p", { class: "gnv-summary-p" }, n.text));
		else if (n.type === "h") out.push(h(doc, "div", { class: "gnv-summary-subheading" }, n.text));
	}
	return out;
}

/* ---------- data ---------- */

async function getTopItems(win, stale) {
	const view = win.ZoteroPane.itemsView;
	if (!view) return [];
	await view.waitForLoad();
	if (stale()) return [];
	const out = [];
	for (let i = 0; i < view.rowCount; i++) {
		const row = view.getRow(i);
		if (row && row.level === 0 && row.ref) out.push(row.ref);
	}
	return out;
}

function collectItemData(item) {
	const data = { item, notes: [], noteCount: 0, annotations: [], colors: [], children: [], complete: true };
	if (item.isNote()) {
		data.notes.push({ note: item, parent: null });
	}
	else if (item.isRegularItem()) {
		const noteIDs = item.getNotes();
		data.noteCount = noteIDs.length;
		for (const id of noteIDs) {
			data.children.push(id);
			const note = Zotero.Items.get(id);
			if (note) data.notes.push({ note, parent: item });
			else data.complete = false;
		}
		const colors = new Set();
		for (const id of item.getAttachments()) {
			data.children.push(id);
			const att = Zotero.Items.get(id);
			if (!att) {
				data.complete = false;
				continue;
			}
			if (!att.isFileAttachment()) continue;
			let annotations;
			try { annotations = att.getAnnotations(); }
			catch (e) {
				data.complete = false;
				continue;
			}
			for (const ann of annotations) {
				data.children.push(ann.id);
				data.annotations.push({ ann, att, parent: item });
				colors.add((ann.annotationColor || "#ffd400").toLowerCase());
			}
		}
		data.colors = [...colors];
	}
	return data;
}

function removeItemData(st, id) {
	const data = st.itemData.get(id);
	if (!data) return;
	st.itemData.delete(id);
	for (const childID of data.children) {
		if (st.itemDataParents.get(childID) === id) st.itemDataParents.delete(childID);
	}
}

function getViewData(st, top) {
	const visibleIDs = new Set();
	const entries = [];
	const counts = { items: top.length, notes: 0, annotations: 0 };
	for (const item of top) {
		visibleIDs.add(item.id);
		let data = st.itemData.get(item.id);
		if (data?.item !== item) {
			removeItemData(st, item.id);
			data = collectItemData(item);
			// Retry partially loaded child data during the next render.
			if (data.complete) {
				st.itemData.set(item.id, data);
				for (const id of data.children) st.itemDataParents.set(id, item.id);
			}
		}
		entries.push(data);
		counts.notes += data.notes.length;
		counts.annotations += data.annotations.length;
	}
	for (const id of st.itemData.keys()) {
		if (!visibleIDs.has(id)) removeItemData(st, id);
	}
	return { entries, counts };
}

function invalidateItemData(ids, extraData) {
	const affected = new Set(ids);
	for (const id of ids) {
		// Follow the current parent chain, including attachment → paper.
		// The per-window index also covers children that were moved or deleted.
		for (const parentID of [Zotero.Items.get(id)?.parentID, extraData?.[id]?.parentItemID]) {
			if (!parentID) continue;
			affected.add(parentID);
			const grandparentID = Zotero.Items.get(parentID)?.parentID;
			if (grandparentID) affected.add(grandparentID);
		}
	}
	for (const st of G.windows.values()) {
		if (!ids.length) {
			st.itemData.clear();
			st.itemDataParents.clear();
		}
		else {
			const roots = new Set(affected);
			for (const id of affected) {
				const parentID = st.itemDataParents.get(id);
				if (parentID) roots.add(parentID);
			}
			for (const id of roots) removeItemData(st, id);
		}
		// A render awaiting note sources may hold data from before this event.
		st.token++;
	}
}

/* ---------- cards ---------- */

function isNoteMetadataTag(tag) {
	return NOTE_COLOR_TAG_RE.test(tag) || tag.startsWith(EXTRACTION_TAG);
}

function tagChips(doc, item, hideQualityTags = false, limitRows = false) {
	const tags = item.getTags().map(t => t.tag).filter(tag =>
		!(item.isNote() ? isNoteMetadataTag(tag) : NOTE_COLOR_TAG_RE.test(tag))
		&& !(hideQualityTags && /^#q[1-3]$/i.test(tag.trim()))
	);
	const colored = [];
	const plain = [];
	for (const name of tags) {
		const c = Zotero.Tags.getColor(item.libraryID, name);
		if (c) colored.push({ name, color: c.color, pos: c.position });
		else plain.push(name);
	}
	colored.sort((a, b) => a.pos - b.pos);
	const chips = colored.map(c => h(doc, "span", {
		class: "gnv-tag",
		style: `background:${c.color}33;color:${c.color}`,
	}, c.name));
	const room = limitRows ? plain.length : Math.max(0, 4 - chips.length);
	for (const name of plain.slice(0, room)) chips.push(h(doc, "span", { class: "gnv-tag" }, name));
	const hidden = plain.length - room;
	if (hidden > 0) chips.push(h(doc, "span", { class: "gnv-tag" }, `+${hidden}`));
	if (limitRows && chips.length) {
		return h(doc, "div", { class: "gnv-tags gnv-tags-limited" }, chips,
			h(doc, "span", { class: "gnv-tag gnv-tag-count", hidden: "" }));
	}
	return chips.length ? h(doc, "div", { class: "gnv-tags" }, chips) : null;
}

function fitTagRows(list) {
	if (!list.clientWidth) return;
	const chips = Array.from(list.children);
	const counter = chips.pop();
	counter.hidden = true;
	for (const chip of chips) chip.hidden = false;

	const firstRow = chips[0].offsetTop;
	const secondRow = chips.find(chip => chip.offsetTop > firstRow)?.offsetTop;
	if (secondRow == null) return;
	let shown = chips.findIndex(chip => chip.offsetTop > secondRow);
	if (shown === -1) return;

	for (const chip of chips.slice(shown)) chip.hidden = true;
	counter.hidden = false;
	while (shown > 0) {
		counter.textContent = `+${chips.length - shown}`;
		if (counter.offsetTop <= secondRow) return;
		chips[--shown].hidden = true;
	}
	counter.textContent = `+${chips.length}`;
}

function itemYear(item) {
	const d = item.getField("date", true, true) || "";
	const y = d.substr(0, 4);
	return y && y !== "0000" ? y : "";
}

const STATUS_KEYS = ["status", "paper status", "reading status", "review status"];
const STATUS_TAG_RE = /^(?:status[:/]|paper[:/]|reading[:/])(.+)$/i;
const KNOWN_STATUS_TAGS = new Map([
	["to-read", "To Read"],
	["toRead", "To Read"],
	["unread", "Unread"],
	["reading", "Reading"],
	["in-progress", "In Progress"],
	["skimmed", "Skimmed"],
	["read", "Read"],
	["done", "Done"],
	["to-review", "To Review"],
	["reviewed", "Reviewed"],
	["submitted", "Submitted"],
	["accepted", "Accepted"],
	["published", "Published"],
]);

function getPaperStatus(item) {
	if (!item || !item.isRegularItem()) return "";

	const extra = item.getField("extra") || "";
	for (const line of extra.split(/\r?\n/)) {
		const m = line.match(/^([A-Za-z][A-Za-z0-9 _-]{0,30})\s*:\s*(.+)$/);
		if (m && STATUS_KEYS.includes(m[1].trim().toLowerCase())) {
			return m[2].trim();
		}
	}

	for (const { tag } of item.getTags()) {
		const clean = tag.trim();
		const lower = clean.toLowerCase();
		const m = clean.match(STATUS_TAG_RE);
		if (m) return m[1].trim().replace(/[-_]+/g, " ");
		if (KNOWN_STATUS_TAGS.has(lower)) return KNOWN_STATUS_TAGS.get(lower);
	}

	return "";
}

function itemCard(win, item) {
	const doc = win.document;
	const st = G.windows.get(win);
	const hue = hashHue(item.key);
	// Gradient + type label is the fallback when there is no PDF to preview.
	const cover = h(doc, "div", {
		class: "gnv-cover",
		style: `background:linear-gradient(135deg,hsl(${hue},45%,42%),hsl(${(hue + 40) % 360},50%,30%))`,
		"data-item-key": item.key,
	}, h(doc, "span", { class: "gnv-cover-label" }, Zotero.ItemTypes.getLocalizedString(item.itemType)));
	cover._gnvItem = item;
	if (st.io) st.io.observe(cover);

	const readerBadge = h(doc, "span", {
		class: "gnv-open-reader-badge", hidden: "", role: "img",
		title: s("itemOpenInReader"), "aria-label": s("itemOpenInReader"),
	}, icon(doc, "journal"));
	const card = h(doc, "div", { class: "gnv-card gnv-item-card" }, readerBadge, cover);
	card._gnvReaderBadge = readerBadge;
	card._gnvCover = cover;
	card._gnvItemID = item.id;
	card.addEventListener("click", () => {
		for (const c of st.itemsGrid.querySelectorAll(".gnv-card.gnv-selected")) c.classList.remove("gnv-selected");
		card.classList.add("gnv-selected");
		st.selItem = item.id;
		win.ZoteroPane.selectItem(item.id);
	});
	card.addEventListener("dblclick", () => {
		openPaperWithNotes(win, cover._gnvItem).catch(error => Zotero.logError(error));
	});
	bindItemContextMenu(win, st, card, item, cover);

	if (item.isRegularItem() && item.isTopLevelItem()) bindPaperDrag(win, st, card, item);
	bindFileDrop(card, paths => onItemFileDrop(win, cover._gnvItem, paths));
	return card;
}

function clearPaperDrag(st) {
	if (st.paperDragSource && Zotero.DragDrop.currentDragSource === st.paperDragSource) {
		Zotero.DragDrop.currentDragSource = null;
	}
	st.paperDragSource = null;
	st.readingDrag = null;
}

function bindPaperDrag(win, st, card, item) {
	card.draggable = true;
	card.addEventListener("dragstart", event => {
		const view = win.ZoteroPane.itemsView;
		const source = view?.collectionTreeRows?.[0] || view?.collectionTreeRow;
		if (!st.active || st.tab !== "items" || !event.dataTransfer || !source
			|| event.target.closest?.("button")) {
			event.preventDefault();
			return;
		}
		st.paperDragSource = Zotero.DragDrop.currentDragSource = source;
		try {
			Zotero.Utilities.Internal.onDragItems(event, [item.id], card);
			if (st.itemsKanban) {
				event.dataTransfer.setData("application/x-trama-reading-item", String(item.id));
				st.readingDrag = { item, collection: st.itemsGridCollection };
			}
		}
		catch (error) {
			clearPaperDrag(st);
			event.preventDefault();
			Zotero.logError(error);
		}
	});
	card.addEventListener("dragend", () => clearPaperDrag(st));
}

function bindItemContextMenu(win, st, card, item, cover) {
	card.addEventListener("contextmenu", async (ev) => {
		if (!st.active || st.tab !== "items") return;
		ev.preventDefault();
		ev.stopPropagation();
		const request = st.itemMenuRequest = Symbol();
		if (G.settings.items.covers && cover?.contains(ev.target)) {
			startPreview(win, st, cover, { force: true });
			return;
		}

		const pane = win.ZoteroPane;
		try {
			await pane.selectItem(item.id);
			if (!st.active || st.tab !== "items" || st.itemMenuRequest !== request) return;
			const selected = pane.getSelectedItems();
			if (selected.length !== 1 || selected[0].id !== item.id) return;
			await pane.onItemsContextMenuOpen(ev);
		}
		catch (error) {
			Zotero.logError(error);
		}
	});
}

function updateItemCard(win, st, card, item, signature, noteCount, annColors) {
	const doc = win.document;
	const cover = card._gnvCover;
	cover._gnvItem = item;
	card.classList.toggle("gnv-selected", st.selItem === item.id);
	const readingColor = itemReadingColor(item);
	if (readingColor) card.style.setProperty("--gnv-reading-color", readingColor);
	else card.style.removeProperty("--gnv-reading-color");
	if (signature === card._gnvSignature) return;
	cover.firstElementChild.textContent = Zotero.ItemTypes.getLocalizedString(item.itemType);
	const prefs = G.settings.items;
	const title = item.getDisplayTitle() || s("untitled");
	const author = item.firstCreator;
	const year = prefs.year && itemYear(item);
	const pub = prefs.journal && item.getField("publicationTitle");
	if (!prefs.notes) noteCount = 0;
	if (!prefs.indicators) annColors = [];
	const status = getPaperStatus(item);
	const noteLabel = noteCount === 1 ? `1 ${s("childNote")}` : `${noteCount} ${s("childNotes")}`;
	const notePill = noteCount > 0 && h(doc, noteCount === 1 ? "button" : "span", {
		class: "gnv-note-pill",
		title: noteCount === 1 ? s("openChildNote") : noteLabel,
		...(noteCount === 1 && {
			type: "button",
			onclick: event => {
				event.stopPropagation();
				if (event.detail > 1) return;
				st.noteSelection = st.noteSelection.then(async () => {
					if (!st.active || st.tab !== "items") return;
					const ids = item.getNotes();
					if (ids.length !== 1) return;
					const note = Zotero.Items.get(ids[0]);
					if (note?.isNote()) await showInItemPane(win, note);
				}).catch(error => Zotero.logError(error));
			},
			ondblclick: event => event.stopPropagation(),
		}),
	}, icon(doc, "note"), h(doc, "span", { class: "gnv-row-text" }, noteLabel));
	const noteAndDotsRow = (noteCount > 0 || annColors.length > 0)
		? h(doc, "div", { class: "gnv-row gnv-note-badge-row" },
			notePill,
			annColors.length > 0 && h(doc, "div", { class: "gnv-annot-dots" },
				annColors.map(c => h(doc, "span", {
					class: "gnv-annot-dot",
					style: `background:${c}`,
					title: annotationColorLabel(win, c),
					"aria-label": annotationColorLabel(win, c),
				}))))
		: null;
	const ratingBar = G.settings.quickTags.rating && quickRatingBar(win, item);
	const tags = prefs.tags && tagChips(doc, item, Boolean(ratingBar), true);
	const content = h(doc, "div", { class: "gnv-item-details" },
		h(doc, "div", { class: "gnv-body" },
			h(doc, "div", { class: "gnv-title-row" },
				typeIcon(doc, item),
				h(doc, "div", { class: "gnv-title", title }, title)),
			author && row(doc, "person", author),
			year && row(doc, "calendar", year),
			pub && row(doc, "journal", h(doc, "em", { class: "gnv-journal-name" }, pub)),
			status && row(doc, "status", status),
			noteAndDotsRow,
			tags && h(doc, "div", { class: "gnv-row gnv-row-tags" }, icon(doc, "tag"), tags)),
		itemCardActions(win, item, ratingBar));
	while (cover.nextSibling) cover.nextSibling.remove();
	card.append(content);
	card._gnvSignature = signature;
}

/* ---------- quick status tags on item hover ---------- */

function itemHasTag(item, tagName) {
	const target = tagName.toLowerCase();
	return item.getTags().find(t => (t.tag || "").toLowerCase() === target)?.tag;
}

function itemReadingColor(item) {
	const tags = new Set(item.getTags().map(({ tag }) => tag));
	const stateTags = G.settings.reading;
	const state = getReadingState(tags, stateTags);
	if (state === "unassigned") return "";
	const tag = stateTags[state].find(tag => tags.has(tag));
	return readingTagColor(state, item.libraryID, tag);
}

function supportsQuickTags(item) {
	return item && (item.isRegularItem() || (item.isNote() && !item.parentID));
}

// Older records may contain multiple states. Use a single state consistently in the view.
const READING_STATE_PRIORITY = ["read", "reading", "toRead", "unread"];

function getReadingState(tags, stateTags) {
	return READING_STATE_PRIORITY.find(state => stateTags[state].some(tag => tags.has(tag))) || "unassigned";
}

const ITEMS_READING_COLUMNS = ["unread", "toRead", "reading", "read", "standalone"];

function itemsReadingColumn(item) {
	if (item.isNote()) return "standalone";
	const state = item.isRegularItem()
		? getReadingState(new Set(item.getTags().map(({ tag }) => tag)), G.settings.reading)
		: "unassigned";
	return state === "unassigned" ? "unread" : state;
}

function removeReadingTags(item, stateTags) {
	const readingTags = new Set(Object.values(stateTags).flat());
	for (const { tag } of item.getTags()) {
		if (readingTags.has(tag)) item.removeTag(tag);
	}
}

function readingColumnTag(state, stateTags) {
	return stateTags[state].find(tag => getReadingState(new Set([tag]), stateTags) === state);
}

function readingTagColor(state, libraryID, tag) {
	const lookup = buttons => buttons.find(entry => entry.tag.toLowerCase() === tag?.toLowerCase())?.color;
	return (tag && libraryID != null && Zotero.Tags.getColor(libraryID, tag)?.color)
		|| lookup(G.settings.quickTags.buttons)
		|| lookup(TramaSettings.defaults.quickTags.buttons)
		|| TramaSettings.defaults.quickTags.buttons[["toRead", "reading", "read"].indexOf(state)]?.color
		|| "#888";
}

function readItemsColumnOrder() {
	const saved = TramaSettings.readJSON(TramaSettings.prefix + "itemsColumnOrder", []);
	return [...new Set([...(Array.isArray(saved) ? saved.filter(state => ITEMS_READING_COLUMNS.includes(state)) : []),
		...ITEMS_READING_COLUMNS])];
}

function kanbanColumnOrder(pref, columns) {
	const stored = TramaSettings.readJSON(TramaSettings.prefix + pref, []);
	const keys = [...columns];
	const preferred = Array.isArray(stored) ? stored : [];
	return [...new Set([...preferred, ...keys])].filter(key => keys.includes(key));
}

function bindKanbanColumnOrder(win, st, header, state, pref, columns) {
	const tab = st.tab;
	const grid = tab === "items" ? st.itemsGrid : st.otherGrid;
	const flavor = "application/x-trama-reading-column";
	const clear = () => header.removeAttribute("data-drop-side");
	const targetSide = event => {
		const drag = st.kanbanColumnDrag;
		if (!st.active || st.tab !== tab || !drag || drag.pref !== pref || drag.state === state
			|| drag.collection !== collSig(win) || !event.dataTransfer?.types.includes(flavor)) return null;
		const rect = header.getBoundingClientRect();
		const left = event.clientX < rect.left + rect.width / 2;
		return left !== (win.getComputedStyle(header).direction === "rtl") ? "before" : "after";
	};
	header.draggable = true;
	header.addEventListener("dragstart", event => {
		if (!event.dataTransfer) return;
		event.stopPropagation();
		event.dataTransfer.effectAllowed = "move";
		event.dataTransfer.setData(flavor, state);
		st.kanbanColumnDrag = { state, pref, collection: collSig(win) };
	});
	header.addEventListener("dragover", event => {
		const side = targetSide(event);
		if (!side) return;
		event.preventDefault();
		event.stopPropagation();
		event.dataTransfer.dropEffect = "move";
		header.dataset.dropSide = side;
	});
	header.addEventListener("dragleave", event => {
		if (!header.contains(event.relatedTarget)) clear();
	});
	header.addEventListener("drop", event => {
		clear();
		const side = targetSide(event);
		if (!side) return;
		event.preventDefault();
		event.stopPropagation();
		const { state: source } = st.kanbanColumnDrag;
		st.kanbanColumnDrag = null;
		const stored = TramaSettings.readJSON(TramaSettings.prefix + pref, []);
		const order = [...new Set([...(Array.isArray(stored) ? stored : []), ...columns()])]
			.filter(key => key !== source);
		order.splice(order.indexOf(state) + Number(side === "after"), 0, source);
		if (tab === "items") G.itemsColumnOrder = order;
		Zotero.Prefs.set(TramaSettings.prefix + pref, JSON.stringify(order));
		scheduleRender(win, 0);
	});
	header.addEventListener("dragend", () => {
		st.kanbanColumnDrag = null;
		for (const marker of grid.querySelectorAll("[data-drop-side]")) marker.removeAttribute("data-drop-side");
	});
}

function bindReadingColumn(win, st, column, state) {
	const canDrop = event => {
		const drag = st.readingDrag;
		const stateTags = G.settings.reading;
		const tag = readingColumnTag(state, stateTags);
		return drag && st.active && st.tab === "items" && st.itemsKanban
			&& drag.collection === collSig(win) && !G.readingMoves.has(drag.item.id)
			&& event.dataTransfer?.types.includes("application/x-trama-reading-item")
			&& Zotero.Libraries.get(drag.item.libraryID)?.editable
			&& itemsReadingColumn(drag.item) !== state
			&& (tag || state === "unread");
	};
	column.addEventListener("dragover", event => {
		if (!canDrop(event)) return;
		event.preventDefault();
		event.stopPropagation();
		event.dataTransfer.dropEffect = "move";
		column.classList.add("gnv-reading-drop");
	});
	column.addEventListener("dragleave", event => {
		if (!column.contains(event.relatedTarget)) column.classList.remove("gnv-reading-drop");
	});
	column.addEventListener("drop", async event => {
		column.classList.remove("gnv-reading-drop");
		if (!canDrop(event)) return;
		event.preventDefault();
		event.stopPropagation();
		const item = st.readingDrag.item;
		clearPaperDrag(st);
		const moves = G.readingMoves;
		moves.add(item.id);
		const previousTags = item.getTags();
		try {
			const stateTags = G.settings.reading;
			const tag = readingColumnTag(state, stateTags);
			removeReadingTags(item, stateTags);
			if (tag) item.addTag(tag);
			await item.saveTx();
		}
		catch (error) {
			item.setTags(previousTags);
			Zotero.logError(error);
			showMessage(state === "unread" ? s("itemsUnread") : TramaSettings.readingLabel(state), s("readingMoveFailed"));
		}
		finally {
			moves.delete(item.id);
			scheduleRender(win, 0);
		}
	});
}

async function toggleItemQuickTag(win, item, tagName, color) {
	if (!supportsQuickTags(item)) return;
	if (!Zotero.Libraries.get(item.libraryID).editable) {
		return showMessage(tagName, s("dropReadOnly"));
	}

	const stateTags = G.settings.reading;
	const requestedState = item.isRegularItem() ? getReadingState(new Set([tagName]), stateTags) : "unassigned";
	let exists = itemHasTag(item, tagName);
	if (requestedState !== "unassigned") {
		const tags = new Set(item.getTags().map(({ tag }) => tag));
		const sameState = getReadingState(tags, stateTags) === requestedState;
		removeReadingTags(item, stateTags);
		// The click on the current state clears it; a different one replaces it.
		exists = sameState ? tagName : null;
	}
	if (exists) {
		if (requestedState === "unassigned") item.removeTag(exists);
	}
	else {
		item.addTag(tagName);
		if (!item.isRegularItem() && /^#read(?:ing)?$/i.test(tagName)) {
			for (const { tag } of item.getTags()) {
				if (tag.trim().toLowerCase() === "#unread") item.removeTag(tag);
			}
		}
		try {
			// Imposta anche il colore del tag nella libreria di Zotero se non è già definito
			if (!Zotero.Tags.getColor(item.libraryID, tagName)) {
				await Zotero.Tags.setColor(item.libraryID, tagName, color);
			}
		}
		catch (e) {
			Zotero.debug("[gallery-notes-view] tag color setup skipped: " + e);
		}
	}

	await item.saveTx();

	const st = G && G.windows.get(win);
	if (st && st.active) {
		scheduleRender(win, 50);
	}
}

function quickTagBar(win, item) {
	if (!supportsQuickTags(item)) return null;
	const doc = win.document;
	const stateTags = G.settings.reading;
	const state = item.isRegularItem()
		? getReadingState(new Set(item.getTags().map(({ tag }) => tag)), stateTags) : "unassigned";
	const buttons = G.settings.quickTags.buttons.map(({ tag, color }) => {
		const buttonState = item.isRegularItem() ? getReadingState(new Set([tag]), stateTags) : "unassigned";
		const active = buttonState === "unassigned" ? itemHasTag(item, tag) : state === buttonState;
		const btn = h(doc, "button", {
			type: "button",
			class: "gnv-item-tag-btn" + (active ? " is-active" : ""),
			title: tag,
			"aria-label": tag,
			"aria-pressed": String(Boolean(active)),
			style: `--qtag-color:${color};`,
		}, icon(doc, "tag"));

		// Evita che il click selezioni/apra l'item o avvii drag-and-drop
		btn.addEventListener("mousedown", (ev) => ev.stopPropagation());
		btn.addEventListener("click", (ev) => {
			ev.preventDefault();
			ev.stopPropagation();
			toggleItemQuickTag(win, item, tag, color).catch(e => Zotero.logError(e));
		});
		btn.addEventListener("dblclick", (ev) => ev.stopPropagation());
		return btn;
	});

	return buttons.length ? h(doc, "div", { class: "gnv-item-quick-tags" }, buttons) : null;
}

/* ---------- quick quality rating (#Q3=1, #Q2=2, #Q1=3) ---------- */

const QUALITY_RATING_TAGS = [
	null,
	{ rating: 1, tag: "#Q3", color: "#94a3b8", label: "#Q3 (1/3)" },
	{ rating: 2, tag: "#Q2", color: "#3b82f6", label: "#Q2 (2/3)" },
	{ rating: 3, tag: "#Q1", color: "#f59e0b", label: "#Q1 (3/3)" },
];

function getItemQualityRating(item) {
	if (!item || typeof item.getTags !== "function") return 0;
	const tags = new Set(item.getTags().map(t => (t.tag || "").trim().toLowerCase()));
	if (tags.has("#q1")) return 3;
	if (tags.has("#q2")) return 2;
	if (tags.has("#q3")) return 1;
	return 0;
}

async function setItemQualityRating(win, item, rating) {
	const previous = item.getTags().filter(({ tag }) => /^#q[123]$/i.test(tag.trim()));
	const target = QUALITY_RATING_TAGS[rating];
	for (const { tag } of previous) item.removeTag(tag);
	if (target) item.addTag(target.tag);
	try {
		await item.saveTx();
	}
	catch (error) {
		if (target) item.removeTag(target.tag);
		for (const { tag, type } of previous) item.addTag(tag, type);
		throw error;
	}

	const st = G?.windows.get(win);
	if (st?.active) scheduleRender(win, 50);
	if (target) {
		try {
			if (!Zotero.Tags.getColor(item.libraryID, target.tag)) {
				await Zotero.Tags.setColor(item.libraryID, target.tag, target.color);
			}
		}
		catch (error) {
			Zotero.debug("[Trama] Rating tag color setup skipped: " + error);
		}
	}
}

function itemCardActions(win, item, ratingBar) {
	const tags = quickTagBar(win, item);
	return (ratingBar || tags) ? h(win.document, "div", { class: "gnv-card-actions" }, ratingBar, tags) : null;
}

function quickRatingBar(win, item) {
	if (!supportsQuickTags(item)) return null;
	const doc = win.document;
	let rating = getItemQualityRating(item);
	let hover = null;
	let saving = false;
	const redraw = () => {
		for (const [index, button] of buttons.entries()) {
			const level = index + 1;
			button.classList.toggle("is-lit", level <= (hover ?? rating));
			button.classList.toggle("is-preview", hover !== null && level <= hover);
			button.setAttribute("aria-pressed", String(level === rating));
		}
	};
	const buttons = [1, 2, 3].map(level => {
		const { label } = QUALITY_RATING_TAGS[level];
		return h(doc, "button", {
			type: "button", class: "gnv-item-rating-btn", title: label, "aria-label": label,
			onpointerenter: event => {
				if (event.pointerType === "touch") return;
				hover = level;
				redraw();
			},
			onmousedown: event => event.stopPropagation(),
			ondblclick: event => event.stopPropagation(),
			onclick: async event => {
				event.preventDefault();
				event.stopPropagation();
				if (saving) return;
				if (!Zotero.Libraries.get(item.libraryID).editable) {
					showMessage("#Q1–#Q3", s("dropReadOnly"));
					return;
				}

				const previous = getItemQualityRating(item);
				rating = level === previous ? 0 : level;
				hover = null;
				saving = true;
				redraw();
				try {
					await setItemQualityRating(win, item, rating);
				}
				catch (error) {
					rating = previous;
					redraw();
					Zotero.logError(error);
				}
				finally {
					saving = false;
				}
			},
		}, icon(doc, "star"), h(doc, "span", { class: "gnv-rating-dot", "aria-hidden": "true" }));
	});
	redraw();
	return h(doc, "div", {
		class: "gnv-item-quick-rating",
		onpointerleave: () => {
			hover = null;
			redraw();
		},
	}, buttons);
}

/* ---------- drop a PDF onto an item card ---------- */

function showMessage(headline, text) {
	try {
		const pw = new Zotero.ProgressWindow({ closeOnClick: true });
		pw.changeHeadline(headline);
		pw.addDescription(text);
		pw.show();
		pw.startCloseTimer(5000);
	}
	catch (e) {
		Zotero.debug("[gallery-notes-view] message failed: " + e);
	}
}

function itemHasPDF(item) {
	return item.getAttachments().some(id => {
		const a = Zotero.Items.get(id);
		return a && a.isPDFAttachment();
	});
}

function isFileDrag(ev) {
	return Array.from(ev.dataTransfer?.types || []).includes("Files");
}

// Must run synchronously inside the drop event: dataTransfer is empty afterwards.
function droppedFilePaths(ev) {
	const dt = ev.dataTransfer;
	const paths = [];
	try {
		for (let i = 0; i < dt.mozItemCount; i++) {
			if (!Array.from(dt.mozTypesAt(i)).includes("application/x-moz-file")) continue;
			const f = dt.mozGetDataAt("application/x-moz-file", i);
			if (f && f.path) paths.push(f.path);
		}
	}
	catch (e) {
		Zotero.debug("[gallery-notes-view] mozGetDataAt failed: " + e);
	}
	if (!paths.length) {
		for (const f of dt.files || []) if (f.mozFullPath) paths.push(f.mozFullPath);
	}
	return paths;
}

function singleDroppedPDF(paths) {
	const pdfs = paths.filter(path => /\.pdf$/i.test(path));
	if (pdfs.length === 1) return pdfs[0];
	showMessage(s("dropTitle"), s(pdfs.length ? "dropOne" : "dropNoPdf"));
	return null;
}

function importDroppedPDF(path, options) {
	return Zotero.Attachments.importFromFile({ file: Zotero.File.pathToFile(path), ...options });
}

async function onItemFileDrop(win, item, allPaths) {
	const title = s("dropTitle");
	if (!item.isRegularItem()) return showMessage(title, s("dropNotRegular"));
	if (!Zotero.Libraries.get(item.libraryID).editable) return showMessage(title, s("dropReadOnly"));

	const pdf = singleDroppedPDF(allPaths);
	if (!pdf) return;

	// Rule: an item that already has a PDF is never touched, we only say so.
	if (itemHasPDF(item)) return showMessage(title, s("dropHasPdf"));

	const file = PathUtils.filename(pdf);
	const text = s("dropConfirm")
		.replace("{file}", file)
		.replace("{title}", item.getDisplayTitle() || s("untitled"));
	if (!Services.prompt.confirm(win, title, text)) return;

	try {
		await importDroppedPDF(pdf, {
			libraryID: item.libraryID,
			parentItemID: item.id,
		});
	}
	catch (e) {
		Zotero.logError(e);
		return showMessage(title, s("dropFail"));
	}
	showMessage(title, s("dropDone"));
}

function bindFileDrop(card, onDrop) {
	let depth = 0;
	card.addEventListener("dragenter", (ev) => {
		if (!isFileDrag(ev)) return;
		ev.preventDefault();
		ev.stopPropagation();
		depth++;
		card.classList.add("gnv-drop-target");
	});
	card.addEventListener("dragover", (ev) => {
		if (!isFileDrag(ev)) return;
		ev.preventDefault();
		ev.stopPropagation();
		ev.dataTransfer.dropEffect = "copy";
	});
	card.addEventListener("dragleave", (ev) => {
		if (!isFileDrag(ev)) return;
		depth = Math.max(0, depth - 1);
		if (!depth) card.classList.remove("gnv-drop-target");
	});
	card.addEventListener("drop", (ev) => {
		if (!isFileDrag(ev)) return;
		ev.preventDefault();
		ev.stopPropagation();
		depth = 0;
		card.classList.remove("gnv-drop-target");
		const paths = droppedFilePaths(ev);
		onDrop(paths).catch(e => Zotero.logError(e));
	});
}

async function onNewItemPDFDrop(win, st, paths) {
	if (!st.active || st.tab !== "items" || st.importingPDF) return;
	const pane = win.ZoteroPane;
	const rows = pane.getCollectionTreeRows();
	const row = rows[0];
	const title = s("dropTitle");
	if (rows.length !== 1 || !(row.isCollection() || row.isLibrary() || row.isGroup())) {
		return showMessage(title, s("dropChooseCollection"));
	}
	const library = Zotero.Libraries.get(row.ref.libraryID);
	if (!library.editable || !library.filesEditable) return showMessage(title, s("dropReadOnly"));
	const path = singleDroppedPDF(paths);
	if (!path) return;

	const collection = collSig(win);
	const searchBox = libraryElement(win, "zotero-tb-search")?.searchTextbox;
	const search = searchBox?.value || "";
	const message = s("dropNewConfirm").replace("{file}", PathUtils.filename(path))
		.replace("{title}", row.ref.name || library.name);
	if (!Services.prompt.confirm(win, title, search ? message + "\n\n" + s("dropClearSearch") : message)) return;

	st.importingPDF = true;
	let attachment;
	try {
		attachment = await importDroppedPDF(path, {
			libraryID: library.libraryID,
			collections: row.isCollection() ? [row.ref.id] : undefined,
		});
	}
	catch (error) {
		Zotero.logError(error);
		showMessage(title, s("dropFail"));
		return;
	}
	finally {
		st.importingPDF = false;
	}
	showMessage(title, s("dropDone"));

	const recognition = Zotero.RecognizeDocument.autoRecognizeItems([attachment]).catch(error => Zotero.logError(error));
	const stillInView = query => G?.windows.get(win) === st && st.active && st.tab === "items"
		&& collSig(win) === collection && (searchBox?.value || "") === query;
	if (!stillInView(search)) return;
	if (search) await pane.clearQuicksearch();
	if (!stillInView("")) return;

	const reveal = async id => {
		const selected = await pane.itemsView.selectItems([id], true);
		if (!selected || !stillInView("")) return;
		promoteSelectedItem(win, st, true);
		await render(win);
	};
	if (!attachment.parentID) await reveal(attachment.id);
	await recognition;
	if (!stillInView("") || !attachment.parentID) return;

	const current = pane.getSelectedItems();
	if (!current.length || current.some(item => item.id === attachment.id || item.id === attachment.parentID)) {
		await reveal(attachment.parentID);
	}
}

// Reopens the right-hand pane if collapsed, then selects the item: Zotero shows
// notes in its own note editor and regular items in their details pane.
async function showInItemPane(win, item) {
	const pane = win.ZoteroPane;
	if (pane.itemPane?.collapsed) {
		pane.itemPane.collapsed = false;
		pane.updateLayoutConstraints?.();
	}
	await pane.selectItem(item.id);
	const st = G?.windows.get(win);
	if (st?.active) syncSelection(win, st);
}

async function showNoteInCurrentView(win, st, note) {
	const pane = win.ZoteroPane;
	const itemPane = pane.itemPane;
	const editor = libraryElement(win, "zotero-note-editor");
	if (!itemPane || !editor || note.deleted) return false;
	if (itemPane.collapsed) {
		itemPane.collapsed = false;
		pane.updateLayoutConstraints?.();
	}
	// Select visible notes without clearing filters. For notes outside the
	// current results, use Zotero's own editor without changing the item list.
	await pane.itemsView.selectItems([note.id], true);
	if (!st.active || !isLibraryTabSelected(win)) return false;
	if (itemPane.mode !== "note" || editor.item?.id !== note.id) {
		itemPane.renderNoteEditor(note);
	}
	recordPaneNote(win, st, note);
	return itemPane.mode === "note" && editor.item?.id === note.id;
}

function noteHistoryTarget(history, direction) {
	for (let index = history.index + direction; index >= 0 && index < history.ids.length; index += direction) {
		const item = Zotero.Items.get(history.ids[index]);
		if (item?.isNote() && !item.deleted) return { index, item };
	}
	return null;
}

function installNoteHistory(win, st) {
	const editor = libraryElement(win, "zotero-note-editor");
	if (!editor) return null;
	const doc = win.document;
	const history = { ids: [], index: -1, navigating: false };
	const navigate = async target => {
		if (history.navigating || !st.active || !target) return;
		history.navigating = true;
		updateNoteHistoryControls(history);
		try {
			if (await showNoteInCurrentView(win, st, target.item)) history.index = target.index;
		}
		finally {
			history.navigating = false;
			updateNoteHistoryControls(history);
		}
	};
	const queueNavigation = getTarget => {
		st.noteSelection = st.noteSelection.then(() => navigate(getTarget()))
			.catch(error => Zotero.logError(error));
	};
	const button = (direction, key, symbol) => h(doc, "button", {
		type: "button", title: s(key), "aria-label": s(key), disabled: "",
		onclick: () => queueNavigation(() => noteHistoryTarget(history, direction)),
	}, symbol);
	history.back = button(-1, "noteBack", "←");
	history.forward = button(1, "noteForward", "→");
	history.recent = h(doc, "select", {
		class: "gnv-note-history-recent", "aria-label": s("recentNotes"), disabled: "",
		onchange: event => {
			const select = event.currentTarget;
			const id = Number(select.value);
			select.value = "";
			if (!id) return;
			queueNavigation(() => {
				const index = history.ids.lastIndexOf(id);
				const item = Zotero.Items.get(id);
				return index >= 0 && item?.isNote() && !item.deleted ? { index, item } : null;
			});
		},
	}, h(doc, "option", { value: "" }, s("recentNotes")));
	history.bar = h(doc, "div", {
		class: "gnv-note-history", role: "group", "aria-label": s("noteHistory"), hidden: "",
	}, history.back, history.forward, history.recent);
	editor.prepend(history.bar);
	return history;
}

function updateNoteHistoryControls(history) {
	history.back.disabled = history.navigating || !noteHistoryTarget(history, -1);
	history.forward.disabled = history.navigating || !noteHistoryTarget(history, 1);
	const recent = [];
	for (const id of new Set(history.ids.slice().reverse())) {
		const item = Zotero.Items.get(id);
		if (!item?.isNote() || item.deleted) continue;
		recent.push([id, item.getNoteTitle() || s("untitled")]);
		if (recent.length === 10) break;
	}
	history.recent.disabled = history.navigating || !recent.length;
	const signature = JSON.stringify(recent);
	if (signature === history.recentSignature) return;
	history.recentSignature = signature;
	const doc = history.recent.ownerDocument;
	history.recent.replaceChildren(
		h(doc, "option", { value: "" }, s("recentNotes")),
		...recent.map(([id, title]) => h(doc, "option", { value: id }, title))
	);
}

function recordPaneNote(win, st, item) {
	const history = st.noteHistory;
	if (!history || history.navigating || !isLibraryTabSelected(win)) return;
	const pane = win.ZoteroPane.itemPane;
	const editor = libraryElement(win, "zotero-note-editor");
	if (pane?.collapsed || pane?.mode !== "note" || editor?.item?.id !== item?.id || !item?.isNote()) return;
	if (history.ids[history.index] !== item.id) {
		history.ids.splice(history.index + 1);
		history.ids.push(item.id);
		if (history.ids.length > 50) history.ids.shift();
		history.index = history.ids.length - 1;
	}
	updateNoteHistoryControls(history);
}

// First PDF of the item whose file is actually on disk, following Zotero's own
// "best attachment" order.
async function findAvailablePDF(item) {
	for (const att of await item.getBestAttachments()) {
		if (att.isPDFAttachment() && await att.fileExists()) return att;
	}
	return null;
}

// Double click on a note card: open the PDF and its Notes pane.
async function openNoteSource(win, st, note, parent) {
	// Let the selection started by the preceding click finish first, so that it cannot override what happens here.
	await st.noteSelection;
	// Standalone note: there is no paper to show.
	if (!parent) return;

	try {
		const pdf = await findAvailablePDF(parent);
		if (!pdf) {
			await showItemCard(win, st, parent);
			return;
		}
		await openNoteInReader(win, pdf, note);
	}
	catch (e) {
		Zotero.logError(e);
	}
}

async function openPaperWithNotes(win, paper) {
	const pdf = paper.isRegularItem() ? await findAvailablePDF(paper) : null;
	if (!pdf) return win.ZoteroPane.viewItems([paper]);
	return openNoteInReader(win, pdf, null, paper);
}

async function openNoteInReader(win, pdf, note, paper) {
	const gallery = G?.windows.get(win);
	if (gallery?.active) stopBackgroundPreviews(gallery);
	// The Notes pane belongs to the tabbed reader.
	let reader = await Zotero.Reader.open(pdf.id, null, { openInWindow: false });
	if (reader && !reader.tabID) {
		reader = await Zotero.Reader.open(pdf.id, null, { openInWindow: false, allowDuplicate: true });
	}
	const readerWindow = reader?._window || Zotero.getMainWindow() || win;
	const tabs = readerWindow.Zotero_Tabs;
	const tabID = reader?.tabID || tabs.getTabIDByItemID(pdf.id);
	if (!tabID) return;

	const sidebar = readerWindow.ZoteroContextPane;
	const context = sidebar?.context;
	if (!context?._getCurrentNotesContext) return;

	// An unloaded reader tab and its library's notes context initialize asynchronously.
	for (let attempt = 0; attempt < 60 && tabs.selectedID === tabID; attempt++) {
		const notes = context._getCurrentNotesContext();
		reader = Zotero.Reader.getByTabID(tabID);
		if (reader?._internalReader && notes?.libraryID === pdf.libraryID) {
			sidebar.collapsed = false;
			context.mode = "notes";
			notes.switchToTab(tabID);
			let refreshExisting = false;
			if (paper) {
				const current = () => G?.windows.has(win) && tabs.selectedID === tabID;
				const result = await getPaperReaderNote(readerWindow, pdf, paper, notes.editable, current);
				if (!current()) return;
				note = result?.note;
				if (!note) {
					notes.mode = "notesList";
					sidebar.updateAddToNote();
					return;
				}
				refreshExisting = notes.editable && (!result.created
					|| pdf.getAnnotations().some(annotation => ["image", "ink"].includes(annotation.annotationType)));
			}
			let editor = notes.mode === "childNote" ? notes._getCurrentEditor() : null;
			if (editor) {
				if (editor.item?.id !== note.id) {
					editor.mode = notes.editable ? "edit" : "view";
					editor.item = note;
					editor.parentItem = null;
					notes.updatePinnedNoteTitle();
					sidebar.updateAddToNote();
				}
				await editor.focus();
			}
			else {
				notes._setPinnedNote(note);
				editor = notes._getCurrentEditor();
				if (refreshExisting) await editor?.focus();
			}
			if (refreshExisting && tabs.selectedID === tabID && context.activeEditor === editor
				&& editor?.item?.id === note.id) {
				await writeReaderExtraction(readerWindow, true, { automatic: true });
			}
			return;
		}
		await Zotero.Promise.delay(100);
	}
}

// The note tag stores the attachment key. The legacy links are read for migration.
const EXTRACTION_START = "#trama-annotations-start";
const EXTRACTION_END = "#trama-annotations-end";
const EXTRACTION_TAG = "trama-source-pdf:";

function readNoteExtraction(win, html, note) {
	const doc = new win.DOMParser().parseFromString(html, "text/html");
	const root = doc.body.firstElementChild?.matches("div[data-schema-version]")
		? doc.body.firstElementChild : doc.body;
	const blocks = Array.from(root.children);
	// Zotero's editor can serialize a horizontal rule as a div containing one hr.
	const rules = blocks.filter(node => node.matches("hr, div:has(> hr:only-child)") && !node.textContent.trim());
	const tags = note.getTags().filter(({ tag }) => tag.startsWith(EXTRACTION_TAG));
	const links = Array.from(doc.body.querySelectorAll("a[href]"));
	const starts = links.filter(link => link.getAttribute("href").endsWith(EXTRACTION_START));
	const ends = links.filter(link => link.getAttribute("href").endsWith(EXTRACTION_END));
	if (!starts.length && !ends.length) {
		if (!tags.length) return { doc, root, rules };
		const key = tags[0].tag.slice(EXTRACTION_TAG.length);
		if (tags.length !== 1 || !/^[A-Z0-9]{8}$/.test(key) || rules.length !== 2) return { invalid: true };
		return { doc, root, source: key, key, blocks: blocks.slice(blocks.indexOf(rules[0]), blocks.indexOf(rules[1]) + 1) };
	}
	const uri = starts[0]?.getAttribute("href").slice(0, -EXTRACTION_START.length);
	const start = starts[0]?.parentElement;
	const end = ends[0]?.parentElement;
	const first = blocks.indexOf(start);
	const last = blocks.indexOf(end);
	if (starts.length !== 1 || ends.length !== 1 || first < 0 || last <= first
		|| start.localName !== "p" || end.localName !== "p"
		|| start.textContent !== starts[0].textContent || end.textContent !== ends[0].textContent
		|| ends[0].getAttribute("href") !== uri + EXTRACTION_END) {
		return { invalid: true };
	}
	const legacyBlocks = blocks.slice(first, last + 1);
	return { doc, root, source: uri, uri, blocks: legacyBlocks, outsideRules: rules.some(rule => !legacyBlocks.includes(rule)) };
}

async function prepareExtractionImages(win, pdf, note, instance, original, current) {
	const graphics = pdf.getAnnotations().filter(annotation => ["image", "ink"].includes(annotation.annotationType));
	const images = new Map(graphics.map(annotation => [annotation.key, null]));
	if (!graphics.length) return images;
	const previous = new Map();
	for (const block of original.blocks || []) {
		for (const image of block.querySelectorAll("img[data-annotation][data-attachment-key]")) {
			try {
				const data = JSON.parse(decodeURIComponent(image.getAttribute("data-annotation")));
				previous.set(data.annotationKey, { data, key: image.getAttribute("data-attachment-key") });
			}
			catch (error) {
				Zotero.logError(error);
			}
		}
	}
	let rendered = false;
	for (const annotation of graphics) {
		if (!current()) return images;
		try {
			const payload = annotationDragJSON(annotation, pdf);
			const saved = previous.get(annotation.key);
			const attachment = saved && Zotero.Items.getByLibraryAndKey(note.libraryID, saved.key);
			if (attachment && attachment.parentID === note.id && !attachment.deleted
				&& saved.data.color === payload.color
				&& JSON.stringify(saved.data.position) === JSON.stringify(payload.position)
				&& await attachment.fileExists()) {
				payload.imageAttachmentKey = saved.key;
			}
			else {
				if (!(await Zotero.Annotations.hasCacheImage(annotation)) && !rendered) {
					rendered = true;
					await Zotero.PDFWorker.renderAttachmentAnnotations(pdf.id, true);
				}
				if (!current()) return images;
				payload.image = (await Zotero.Annotations.toJSON(annotation)).image;
				if (!current()) return images;
				if (payload.image) await instance.importImages([payload]);
			}
			if (!current()) return images;
			if (!payload.imageAttachmentKey) continue;
			const { html } = Zotero.EditorInstanceUtilities.serializeAnnotations([payload]);
			const image = new win.DOMParser().parseFromString(html, "text/html").querySelector("img[data-attachment-key]");
			if (image) images.set(annotation.key, image);
		}
		catch (error) {
			Zotero.logError(error);
		}
	}
	return images;
}

function buildNoteExtraction(doc, pdf, images = new Map()) {
	const result = doc.createDocumentFragment();
	result.append(h(doc, "hr"));

	const groups = new Map();
	const annotations = pdf.getAnnotations().sort((a, b) =>
		(a.annotationSortIndex || "").localeCompare(b.annotationSortIndex || ""));
	for (const annotation of annotations) {
		if (!images.has(annotation.key) && !annotation.annotationText?.trim() && !annotation.annotationComment?.trim()) continue;
		const color = annotation.annotationColor?.toLowerCase() || "";
		if (!groups.has(color)) groups.set(color, []);
		groups.get(color).push(annotation);
	}
	const prefs = G.settings.colors;
	const order = prefs.customOrder ? prefs.order : TramaSettings.baseColors();
	for (const color of TramaSettings.orderedColors([...groups.keys()], order)) {
		result.append(h(doc, "h2", {}, annotationColorLabel(null, color)));
		const list = h(doc, "ul", { "data-tight": "true" });
		// The editor preserves inline color in saved notes. Keep the color in a
		// zero-width span and use it to style the real list marker in the reader.
		const markerStyle = /^#[0-9a-f]{6}$/.test(color) ? `color: ${color}` : null;
		for (const annotation of groups.get(color)) {
			const text = annotation.annotationText || "";
			const comment = annotation.annotationComment || "";
			const page = annotation.annotationPageLabel;
			const marker = markerStyle ? h(doc, "span", { style: markerStyle }, "\u2060") : null;
			const line = h(doc, "p", {}, marker, text);
			const graphic = images.has(annotation.key);
			const image = images.get(annotation.key);
			if (graphic) {
				if (image) line.append(doc.importNode(image, true), h(doc, "br"));
				else line.append(s("extractImageUnavailable"));
			}
			if (page) line.append(text || (graphic && !image) ? " " : "", "(" + s("page") + " " + page + ")");
			if (comment) line.append(text || page || graphic ? " " : "", h(doc, "em", {}, comment));
			list.append(h(doc, "li", {}, line));
		}
		result.append(list);
	}
	if (!groups.size) result.append(h(doc, "p", {}, s("extractEmpty")));
	result.append(h(doc, "hr"));
	return result;
}

function ensureExtractionHeading(doc, root, paper) {
	const heading = [paper.firstCreator, itemYear(paper)].filter(Boolean).join(" · ");
	const title = paper.getDisplayTitle();
	const first = root.firstElementChild;
	const headingNode = h(doc, "h1", {}, heading || title);
	const titleNode = h(doc, "p", {}, h(doc, "em", {}, title));
	if (first?.textContent.trim() === (heading || title)) {
		if (heading && first.nextElementSibling?.textContent.trim() !== title) first.after(titleNode);
	}
	else if (heading && first?.textContent.trim() === title) {
		root.prepend(headingNode);
	}
	else {
		root.prepend(headingNode);
		if (heading) headingNode.after(titleNode);
	}
}

function writeInitialExtraction(doc, root, block, paper) {
	root.replaceChildren();
	ensureExtractionHeading(doc, root, paper);
	root.append(block, h(doc, "h2", {}, s("summaryLabel")), h(doc, "p"));
}

async function getPaperReaderNote(win, pdf, paper, editable, current) {
	const existingNote = () => {
		const notes = Zotero.Items.get(paper.getNotes());
		return notes.find(item => item.hasTag(EXTRACTION_TAG + pdf.key))
			|| notes.find(item => readNoteExtraction(win, item.getNote(), item).source)
			|| notes[0];
	};
	const existing = existingNote();
	if (existing || !editable || !current()) return { note: existing };
	return Zotero.DB.executeTransaction(async () => {
		if (!current()) return;
		// Check again inside the transaction so concurrent openings share one note.
		const saved = existingNote();
		if (saved || paper.deleted || pdf.deleted || pdf.parentID !== paper.id || !paper.isEditable()) return { note: saved };
		const doc = new win.DOMParser().parseFromString("", "text/html");
		writeInitialExtraction(doc, doc.body, buildNoteExtraction(doc, pdf), paper);
		const note = new Zotero.Item("note");
		note.libraryID = paper.libraryID;
		note.parentID = paper.id;
		note.setNote(doc.body.innerHTML);
		note.addTag(EXTRACTION_TAG + pdf.key, 1);
		await note.save();
		const stateTags = G.settings.reading;
		const tags = new Set(paper.getTags().map(({ tag }) => tag));
		if (getReadingState(tags, stateTags) === "unread") {
			const readingTag = stateTags.reading.find(tag => !stateTags.read.includes(tag));
			if (readingTag) {
				for (const tag of stateTags.unread) {
					if (tags.has(tag)) paper.removeTag(tag);
				}
				paper.addTag(readingTag);
				await paper.save();
			}
		}
		return { note, created: true };
	});
}

async function writeReaderExtraction(win, refresh, { automatic = false, targetEditor, editorIsCurrent, requiredPDFID } = {}) {
	const tabID = win.Zotero_Tabs.selectedID;
	const context = win.ZoteroContextPane?.context;
	const editor = targetEditor || context?.activeEditor;
	const instance = editor?.getCurrentInstance();
	const note = editor?.item;
	if (!note?.isNote() || !note.parentID || editor.mode !== "edit" || !instance) return;
	const report = key => {
		if (!automatic) Services.prompt.alert(win, "Trama", s(key));
	};
	const current = () => G?.windows.has(win) && win.Zotero_Tabs.selectedID === tabID
		&& (editorIsCurrent ? editorIsCurrent() : context?.activeEditor === editor)
		&& editor.getCurrentInstance() === instance && editor.item === note;
	const liveHTML = () => instance._iframeWindow.wrappedJSObject.getDataSync(false)?.html;

	await instance._initPromise;
	if (!current()) return;
	const html = liveHTML();
	if (typeof html !== "string") return report("extractFailed");
	const original = readNoteExtraction(win, html, note);
	if (original.invalid) return report("extractInvalid");
	if (refresh && !original.source) return report("extractMissing");
	if (!refresh && original.source) return report("extractAlready");

	const reader = Zotero.Reader.getByTabID(tabID);
	const parent = note.parentItem;
	const readerItem = reader ? Zotero.Items.get(reader.itemID) : null;
	const pdf = original.key ? Zotero.Items.getByLibraryAndKey(note.libraryID, original.key)
		: original.uri ? await Zotero.URI.getURIItem(original.uri)
		: readerItem?.isPDFAttachment() && readerItem.parentID === note.parentID ? readerItem
		: (await parent?.getBestAttachments())?.find(attachment => attachment.isPDFAttachment() && !attachment.deleted);
	if (!current()) return;
	if (!pdf?.isPDFAttachment() || pdf.deleted || !parent || pdf.parentID !== parent.id) {
		return report("extractSource");
	}
	if (requiredPDFID && pdf.id !== requiredPDFID) return;
	if (original.outsideRules || (!refresh && original.rules.length)) return report("extractRules");
	const images = await prepareExtractionImages(win, pdf, note, instance, original, current);
	if (!current()) return;

	const errorKey = await Zotero.DB.executeTransaction(async () => {
		if (!current()) return;
		const latestHTML = liveHTML();
		if (typeof latestHTML !== "string") return "extractFailed";
		const parsed = readNoteExtraction(win, latestHTML, note);
		if (parsed.invalid || parsed.source !== original.source) return "extractInvalid";
		if (parsed.outsideRules || (!refresh && parsed.rules.length)) return "extractRules";
		const { doc, root } = parsed;
		const block = buildNoteExtraction(doc, pdf, images);
		if (refresh) {
			root.insertBefore(block, parsed.blocks[0]);
			for (const node of parsed.blocks) node.remove();
			if (!requiredPDFID) ensureExtractionHeading(doc, root, parent);
		}
		else {
			const empty = !root.textContent.trim() && !root.querySelector("img, table, hr");
			if (empty) writeInitialExtraction(doc, root, block, parent);
			else {
				ensureExtractionHeading(doc, root, parent);
				root.append(block);
			}
		}
		const changed = note.setNote(doc.body.innerHTML);
		if (!parsed.key) note.addTag(EXTRACTION_TAG + pdf.key, 1);
		if (changed || !parsed.key) await note.save();
	});
	if (errorKey) report(errorKey);
}

function scheduleHighlightExtraction(ids) {
	const state = G;
	if (!state?.settings.notes.updateOnHighlight) return;
	const pdfIDs = new Set();
	for (const id of ids) {
		const item = Zotero.Items.get(id);
		if (item?.isAnnotation() && ["highlight", "underline"].includes(item.annotationType)) {
			pdfIDs.add(item.parentID);
		}
	}
	if (!pdfIDs.size) return;
	for (const [win, st] of state.windows) {
		const tabID = win.Zotero_Tabs.selectedID;
		const pdfID = Zotero.Reader.getByTabID(tabID)?.itemID;
		if (!pdfIDs.has(pdfID)) continue;
		const sidebar = win.ZoteroContextPane;
		const editor = sidebar?.context?.activeEditor;
		const note = editor?.item;
		const pdf = Zotero.Items.get(pdfID);
		const instance = editor?.getCurrentInstance();
		const current = () => G === state && state.windows.get(win) === st
			&& state.settings.notes.updateOnHighlight && win.Zotero_Tabs.selectedID === tabID
			&& !sidebar?.collapsed && sidebar?.context?.mode === "notes"
			&& sidebar.context.activeEditor === editor && editor?.item === note
			&& editor?.mode === "edit" && editor.getCurrentInstance() === instance
			&& note?.isNote() && !note.deleted && note.parentID && note.parentID === pdf?.parentID;
		if (!instance || !current()) continue;
		win.clearTimeout(st.highlightExtractionTimer);
		st.highlightExtractionTimer = win.setTimeout(() => {
			st.highlightExtractionTimer = null;
			st.highlightExtraction = (st.highlightExtraction || Promise.resolve()).then(() => {
				if (!current()) return;
				return writeReaderExtraction(win, true, {
					automatic: true, targetEditor: editor, editorIsCurrent: current, requiredPDFID: pdfID,
				});
			}).catch(error => Zotero.logError(error));
		}, 600);
	}
}

async function exportReaderNoteMarkdown(win, editor) {
	const instance = editor.getCurrentInstance();
	const note = editor.item;
	if (!instance || !note?.isNote()) return;
	await instance._initPromise;
	if (editor.item !== note || editor.getCurrentInstance() !== instance) return;

	const frame = instance._iframeWindow.wrappedJSObject;
	const html = frame.getDataSync(false)?.html;
	if (typeof html !== "string") throw new Error("Note editor has no HTML to export");
	const doc = new win.DOMParser().parseFromString(html, "text/html");
	// Omit the invisible color markers used to style the reader's list bullets.
	for (const marker of doc.querySelectorAll("ul > li > p:first-child > span:first-child[style]")) {
		if (marker.textContent === "\u2060" && marker.style.color) marker.remove();
	}
	const markdown = frame.zoteroTranslateToMarkdown(doc.body.innerHTML);
	const { FilePicker } = ChromeUtils.importESModule("chrome://zotero/content/modules/filePicker.mjs");
	const picker = new FilePicker();
	picker.init(win, s("exportNoteMarkdown"), picker.modeSave);
	picker.appendFilter("Markdown", "*.md");
	const title = note.getNoteTitle().trim() || s("untitled");
	picker.defaultString = Zotero.File.getValidFileName(title) + ".md";
	picker.defaultExtension = "md";
	const result = await picker.show();
	if (result === picker.returnOK || result === picker.returnReplace) {
		await IOUtils.writeUTF8(picker.file, markdown ? markdown.trimEnd() + "\n" : "");
	}
}

function collapseNoteTagSection(editor, previous) {
	const item = editor?.item;
	if (!item?.isNote()) return previous;
	const tags = editor.querySelector('links-box tags-box collapsible-section[data-pane="tags"]');
	if (!tags || typeof tags.open !== "boolean") return previous;
	if (previous?.item === item && previous.tags === tags) return previous;
	// Zotero shares the Tags pane preference between notes and regular items.
	const skipSave = tags._skipSaveOpenState;
	tags._skipSaveOpenState = true;
	try {
		tags.open = false;
	}
	finally {
		tags._skipSaveOpenState = skipSave;
	}
	return { item, tags };
}

function droppedBulletList(win, fragments, { splitBlocks = false } = {}) {
	const parser = new win.DOMParser();
	const doc = parser.parseFromString("", "text/html");
	const list = doc.createElement("ul");
	list.setAttribute("data-tight", "true");
	const appendItem = (...nodes) => {
		const item = doc.createElement("li");
		item.append(...nodes);
		list.append(item);
	};
	for (const html of fragments) {
		const body = parser.parseFromString(html, "text/html").body;
		const root = body.firstElementChild?.matches("div[data-schema-version]") ? body.firstElementChild : body;
		const nodes = [...root.childNodes].filter(node =>
			node.nodeType === 1 || (node.nodeType === 3 && node.textContent.trim()));
		for (const el of root.querySelectorAll("[data-pm-slice]")) el.removeAttribute("data-pm-slice");
		if (!nodes.length) continue;
		if (!splitBlocks && !nodes.some(node => node.nodeType === 1 && node.matches("ul, ol, li"))) {
			appendItem(...nodes);
			continue;
		}
		let inline = null;
		for (const node of nodes) {
			if (node.nodeType === 1 && node.matches("li")) {
				inline = null;
				node.removeAttribute("value");
				list.append(node);
			}
			else if (node.nodeType === 1 && node.matches("ul, ol")) {
				inline = null;
				for (const item of [...node.children]) {
					if (item.localName === "li") {
						item.removeAttribute("value");
						list.append(item);
					}
				}
			}
			else if (node.nodeType === 1 && node.matches("p, div, blockquote, pre, table, h1, h2, h3, h4, h5, h6")) {
				inline = null;
				appendItem(node);
			}
			else {
				if (!inline) {
					inline = doc.createElement("p");
					appendItem(inline);
				}
				inline.append(node);
			}
		}
	}
	return list;
}

function bulletDropPosition(view, coordinates, annotationDrop = false) {
	const hit = view?.posAtCoords(coordinates);
	if (!hit) return null;
	const position = view.state.doc.resolve(hit.pos);
	// Insert annotation lists between top-level blocks. Inserting a list inside
	// a paragraph can split the surrounding block into empty list entries.
	if (annotationDrop && position.depth) {
		return position.depth === 1 && !position.parent.content.size
			? position.before(1) : position.after(1);
	}
	// In an existing list, insert a peer list so an ordered item cannot swallow the bullet.
	for (let depth = 1; depth <= position.depth; depth++) {
		if (["ordered_list", "bullet_list"].includes(position.node(depth).type.name)) return position.after(1);
	}
	return hit.pos;
}

function removeEmptyAnnotationBullets(list) {
	const hasContent = node => visibleBulletText(node.textContent)
		|| node.querySelector("img, [data-annotation], [data-citation], table, hr, math");
	for (const item of [...list.querySelectorAll("li")].reverse()) {
		for (const paragraph of [...item.children]) {
			if (paragraph.localName === "p" && !hasContent(paragraph)) paragraph.remove();
		}
		if (!hasContent(item)) item.remove();
	}
}

function addAnnotationBulletColor(item, color) {
	if (!/^#[0-9a-f]{6}$/i.test(color || "")) return;
	// Comment-only annotations may have no data-annotation span in Zotero's template.
	const textBlock = item.querySelector("p") || item;
	textBlock.prepend(h(item.ownerDocument, "span", { style: `color: ${color}` }, "\u2060"));
}

function stripOuterAnnotationQuotes(element) {
	const walker = element.ownerDocument.createTreeWalker(element, 4); // SHOW_TEXT
	const textNodes = [];
	for (let node = walker.nextNode(); node; node = walker.nextNode()) {
		if (!node.parentElement?.closest("[data-citation], .citation")) textNodes.push(node);
	}
	const text = textNodes.map(node => node.data).join("");
	const body = text.replace(/\s*\(p{1,2}\.\s+[^()]+\)\s*$/i, "").replace(/[\s\u2060]+$/, "");
	const start = body.search(/[^\s\u2060]/);
	const end = body.length - 1;
	const pairs = { "“": "”", '"': '"', "«": "»", "„": "“", "‘": "’", "‹": "›" };
	if (start < 0 || end <= start + 1 || pairs[body[start]] !== body[end]) return false;
	let offset = 0;
	for (const node of textNodes) {
		const length = node.length;
		for (const index of [end, start]) {
			if (index >= offset && index < offset + length) node.deleteData(index - offset, 1);
		}
		offset += length;
	}
	return true;
}

function stripDroppedAnnotationQuotes(list, allowPlainText) {
	for (const paragraph of list.querySelectorAll("p")) {
		const annotations = paragraph.querySelectorAll("span[data-annotation]");
		let stripped = false;
		for (const annotation of annotations) {
			stripped = stripOuterAnnotationQuotes(annotation) || stripped;
		}
		if (!stripped && (allowPlainText || annotations.length)) stripOuterAnnotationQuotes(paragraph);
	}
}

function visibleBulletText(text) {
	return text.replace(/[\u00ad\u200b-\u200d\u2060\ufeff]/g, "").trim();
}

function isBlankEditorBullet(item) {
	let meaningful = false;
	item.descendants(node => {
		if (node.isText) {
			meaningful ||= Boolean(visibleBulletText(node.text));
		}
		else if (node.type.name !== "paragraph" && node.type.name !== "hard_break") {
			meaningful = true;
		}
		return !meaningful;
	});
	return item.type.name === "list_item" && !meaningful;
}

function cleanInsertedAnnotationBullets(view, before) {
	const { doc, tr } = view.state;
	if (before.eq(doc)) return;
	const existing = new Set();
	before.descendants(node => {
		if (node.type.name === "list_item") existing.add(node);
	});
	const removals = [];
	doc.descendants((node, pos) => {
		if (node.type.name !== "bullet_list") return;
		const blanks = [];
		node.forEach((item, offset) => {
			if (!existing.has(item) && isBlankEditorBullet(item)) {
				const from = pos + 1 + offset;
				blanks.push([from, from + item.nodeSize]);
			}
		});
		if (blanks.length === node.childCount) {
			removals.push([pos, pos + node.nodeSize]);
			return false;
		}
		removals.push(...blanks);
	});
	for (const [from, to] of removals.sort((a, b) => b[0] - a[0])) tr.delete(from, to);
	if (tr.docChanged) view.dispatch(tr);
}

function traceAnnotationDrop(debug, stage, node) {
	if (!Array.isArray(debug)) return;
	// Record structure only. Never include note text, citations or attachment IDs.
	const shape = current => {
		if (current.nodeType === 3) return visibleBulletText(current.textContent) ? "text" : "blank-text";
		if (current.nodeType === 1) {
			return {
				tag: current.localName,
				annotation: current.hasAttribute("data-annotation") || undefined,
				children: [...current.childNodes].map(shape),
			};
		}
		if (current.nodeType) return "other-dom-node";
		if (current.isText) return visibleBulletText(current.text) ? "text" : "blank-text";
		const children = [];
		current.forEach(child => children.push(shape(child)));
		return { tag: current.type.name, children };
	};
	debug.push({ stage, structure: node ? shape(node) : undefined });
}

async function copyDroppedNoteImages(list, source, target) {
	if (source.id === target.id) return;
	const images = list.querySelectorAll("img[data-attachment-key]");
	if (!images.length) return;
	await Zotero.DB.executeTransaction(async () => {
		const copies = new Map();
		for (const image of images) {
			const key = image.getAttribute("data-attachment-key");
			if (!copies.has(key)) {
				const attachment = Zotero.Items.getByLibraryAndKey(source.libraryID, key);
				if (!attachment || attachment.parentID !== source.id || !await attachment.fileExists()) {
					throw new Error("Dragged note image is unavailable");
				}
				copies.set(key, await Zotero.Attachments.copyEmbeddedImage({ attachment, note: target }));
			}
			image.setAttribute("data-attachment-key", copies.get(key).key);
		}
	});
}

function readNoteMetadata(value) {
	if (!value) return null;
	try { return JSON.parse(value); } catch (e) { }
	try { return JSON.parse(decodeURIComponent(value)); } catch (e) { return null; }
}

function restoreDroppedNoteCitations(win, list, sourceNote) {
	const source = new win.DOMParser().parseFromString(sourceNote.getNote(), "text/html");
	const paper = sourceNote.parentItem;
	const paperURI = paper?.isRegularItem() ? Zotero.URI.getItemURI(paper) : null;
	const stored = new Map();
	for (const wrapper of source.querySelectorAll("[data-citation-items]")) {
		const items = readNoteMetadata(wrapper.getAttribute("data-citation-items"));
		if (!Array.isArray(items)) continue;
		for (const item of items) {
			if (!item?.itemData || !Array.isArray(item.uris)) continue;
			for (const uri of item.uris) stored.set(uri, item.itemData);
		}
	}
	const sourceParagraphs = [...source.querySelectorAll("p")]
		.map(node => ({ node, text: cleanInlineText(visibleBulletText(node.textContent)) }));
	const pagePattern = /\(p{1,2}\.\s+([^()]+)\)/g;
	const readCitation = node => readNoteMetadata(node?.getAttribute("data-citation"));
	const hydrate = citation => {
		if (!Array.isArray(citation?.citationItems) || !citation.citationItems.length) return false;
		for (const item of citation.citationItems) {
			if (!item || typeof item !== "object") return false;
			const uris = Array.isArray(item.uris) ? item.uris : [];
			item.itemData ??= uris.map(uri => stored.get(uri)).find(Boolean);
			if (!item.itemData && paperURI && uris.includes(paperURI)) {
				item.itemData = Zotero.Utilities.Item.itemToCSLJSON(paper);
			}
		}
		return citation.citationItems.every(item => item.itemData);
	};
	for (const node of list.querySelectorAll("[data-citation]")) {
		const citation = readCitation(node);
		if (hydrate(citation)) node.setAttribute("data-citation", encodeURIComponent(JSON.stringify(citation)));
	}
	for (const paragraph of list.querySelectorAll("p")) {
		if (paragraph.querySelector("[data-citation]")) continue;
		const text = cleanInlineText(visibleBulletText(paragraph.textContent));
		const directAnnotation = paragraph.querySelector("[data-annotation]");
		const matches = !directAnnotation && text
			? sourceParagraphs.filter(entry => entry.text === text
				|| entry.text.replace(pagePattern, "").trim() === text
				|| (text.length >= 12 && entry.text.includes(text))) : [];
		const original = matches.length === 1 ? matches[0].node : null;
		const annotationNode = directAnnotation || original?.querySelector("[data-annotation]");
		const annotation = readNoteMetadata(annotationNode?.getAttribute("data-annotation"));
		let citation = readCitation(original?.querySelector("[data-citation]"));
		if (!citation && annotation?.citationItem) {
			citation = { citationItems: [annotation.citationItem], properties: {} };
		}
		if (!citation && paperURI) {
			const pages = [...(original?.textContent || paragraph.textContent).matchAll(pagePattern)];
			const excerpt = (original || paragraph).closest("li")
				&& ((original || paragraph).textContent.includes("\u2060") || pages.length === 1);
			if (excerpt) {
				const item = { uris: [paperURI] };
				if (pages.length === 1) item.locator = pages[0][1].trim();
				citation = { citationItems: [item], properties: {} };
			}
		}
		if (!hydrate(citation)) continue;
		const span = h(paragraph.ownerDocument, "span", {
			class: "citation", "data-citation": encodeURIComponent(JSON.stringify(citation)),
		});
		span.innerHTML = Zotero.EditorInstanceUtilities.formatCitation(citation);
		paragraph.append(" ", span);
	}
}

function normalizeNoteTitle(text) {
	return text.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase().trim();
}

function findNoteLinkMatches(notes, query) {
	const prefix = normalizeNoteTitle(query);
	if (!prefix) return notes;
	const terms = prefix.split(/\s+/);
	return notes.filter(note => terms.every(term => note.searchTitle.includes(term)))
		.sort((a, b) => Number(b.searchTitle.startsWith(prefix)) - Number(a.searchTitle.startsWith(prefix))
			|| a.title.localeCompare(b.title));
}

async function loadNoteLinkChoices(source) {
	const search = new Zotero.Search();
	search.libraryID = source.libraryID;
	search.addCondition("itemType", "is", "note");
	search.addCondition("noChildren", "true");
	const ids = await search.search();
	const items = await Zotero.Items.getAsync(ids);
	return items.filter(item => item.id !== source.id && item.isNote() && !item.parentID && !item.deleted)
		.sort((a, b) => (b.dateModified || "").localeCompare(a.dateModified || "") || b.id - a.id)
		.map(item => {
			const title = item.getNoteTitle().replace(/\s+/g, " ").trim() || s("untitled");
			return { item, title, searchTitle: normalizeNoteTitle(title) };
		});
}

async function relateItems(source, destination, collection = null) {
	if (!source.id || source.id === destination.id || source.libraryID !== destination.libraryID) return;
	const changed = [];
	await Zotero.DB.executeTransaction(async () => {
		if (source.deleted || destination.deleted || !source.isEditable() || !destination.isEditable()) {
			throw new Error("Cannot relate items that are deleted or read-only");
		}
		if (collection && (collection.deleted || collection.libraryID !== destination.libraryID || !collection.isEditable())) {
			throw new Error("Cannot add the related item to this collection");
		}
		const options = { skipDateModifiedUpdate: true };
		if (source.addRelatedItem(destination)) {
			await source.save(options);
			changed.push(source.id);
		}
		if (destination.addRelatedItem(source)) {
			await destination.save(options);
			changed.push(destination.id);
		}
		if (collection) await collection.addItems([destination.id]);
	});
	// A relation-only save can bypass the item row update and its modify notification.
	if (changed.length) await Zotero.Notifier.trigger("modify", "item", changed);
}

function installNoteLinkMenu(win, editor, doc, isCurrent) {
	let session, popup, timer;
	const frame = () => editor.getCurrentInstance()?._iframeWindow?.wrappedJSObject;
	const view = () => frame()?._currentEditorInstance?._getHistoryView();
	const allowed = () => G?.windows.has(win) && editor.mode === "edit"
		&& (editor.getCurrentInstance()?._iframeWindow || editor._iframe?.contentWindow)?.document === doc;
	const close = () => {
		win.clearTimeout(timer);
		session = null;
		popup?.remove();
		popup = null;
	};
	const range = () => {
		if (!session || !allowed() || editor.item !== session.note || view() !== session.view) return null;
		const { selection, doc: content } = session.view.state;
		if (!selection.empty || selection.from <= session.start
			|| selection.$from.start() !== session.blockStart) return null;
		const text = content.textBetween(session.start, selection.from, "", "\ufffc");
		if (!/^\/[^/\ufffc]{0,120}$/.test(text)) return null;
		return { from: session.start, to: selection.from, query: text.slice(1) };
	};
	const choose = choice => {
		const selection = range();
		const item = Zotero.Items.get(choice.item.id);
		if (!selection || !item?.isNote() || item.parentID || item.deleted || item.libraryID !== session.note.libraryID) {
			close();
			return;
		}
		const { view: target, note: source } = session;
		const library = item.libraryID === Zotero.Libraries.userLibraryID
			? "library" : `groups/${Zotero.Groups.getGroupIDFromLibraryID(item.libraryID)}`;
		const mark = target.state.schema.marks.link.create(Components.utils.cloneInto({
			href: `zotero://select/${library}/items/${item.key}`,
		}, frame()));
		close();
		target.dispatch(target.state.tr.setMeta("closeHistory$", true)
			.insertText(choice.title, selection.from, selection.to)
			.addMark(selection.from, selection.from + choice.title.length, mark)
			.removeStoredMark(mark.type).scrollIntoView());
		target.focus();
		relateItems(source, item).catch(error => {
			Zotero.logError(error);
			showMessage(s("linkNote"), s("linkNoteRelationFailed"));
		});
	};
	const paint = () => {
		const selection = range();
		if (!selection) return close();
		const matches = findNoteLinkMatches(session.notes || [], selection.query);
		if (selection.query !== session.query) session.index = 0;
		session.query = selection.query;
		session.choices = matches.slice(0, 8);
		if (!popup) {
			popup = h(doc, "div", {
				role: "listbox", "aria-label": s("linkNote"),
				style: "position:fixed; z-index:10000; box-sizing:border-box; width:min(340px, calc(100vw - 16px)); max-height:45vh; overflow:auto; padding:4px; background:Field; color:FieldText; border:1px solid GrayText; border-radius:6px; box-shadow:0 3px 12px #0003",
				onmousedown: event => event.preventDefault(),
			});
			doc.body.append(popup);
		}
		const rows = session.choices.map((choice, index) => h(doc, "button", {
			type: "button", tabindex: "-1", role: "option", title: choice.title,
			"aria-selected": index === session.index,
			style: "display:block; width:100%; text-align:start; font:inherit; border:0; border-radius:3px; padding:5px 8px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; cursor:pointer;"
				+ (index === session.index ? "background:Highlight; color:HighlightText" : "background:transparent; color:inherit"),
			onclick: () => choose(choice),
		}, choice.title));
		if (!rows.length || matches.length > rows.length) rows.push(h(doc, "div", {
			role: "status", style: "padding:4px 8px; color:GrayText",
		}, !session.notes ? s("linkNoteLoading") : matches.length ? `${session.choices.length} / ${matches.length}` : s("linkNoteEmpty")));
		popup.replaceChildren(...rows);
		const caret = session.view.coordsAtPos(session.start);
		const viewport = doc.documentElement;
		popup.style.left = `${Math.max(8, Math.min(caret.left, viewport.clientWidth - popup.offsetWidth - 8))}px`;
		popup.style.top = `${caret.bottom + popup.offsetHeight + 4 <= viewport.clientHeight
			? caret.bottom + 4 : Math.max(4, caret.top - popup.offsetHeight - 4)}px`;
	};
	const refreshSoon = () => {
		if (!session) return;
		win.clearTimeout(timer);
		timer = win.setTimeout(paint, 0);
	};
	const keydown = event => {
		if (event.isComposing || event.defaultPrevented) return;
		if (session && event.key === "Escape") {
			event.preventDefault();
			event.stopPropagation();
			close();
			return;
		}
		if (popup && session.choices.length && ["ArrowUp", "ArrowDown", "Enter"].includes(event.key)) {
			event.preventDefault();
			event.stopPropagation();
			if (event.key === "Enter") choose(session.choices[session.index]);
			else {
				const count = session.choices.length;
				session.index = (session.index + (event.key === "ArrowDown" ? 1 : -1) + count) % count;
				paint();
				popup?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
			}
			return;
		}
		if (event.key === "Enter" || event.key === "Tab") close();
	};
	const onInput = event => {
		if (session) return refreshSoon();
		if (event.isComposing || event.data !== "/" || !allowed()
			|| !event.target.closest?.(".ProseMirror")) return;
		// Read the slash after ProseMirror has applied the editor's input.
		win.clearTimeout(timer);
		timer = win.setTimeout(() => {
			if (!allowed() || !doc.hasFocus()) return;
			const target = view();
			const selection = target?.state.selection;
			if (!selection?.empty || selection.$from.parent.type.spec.code) return;
			const start = selection.from - 1;
			const blockStart = selection.$from.start();
			const content = target.state.doc;
			if (start < blockStart || content.textBetween(start, selection.from) !== "/") return;
			if (start > blockStart && !/\s/.test(content.textBetween(start - 1, start, "", "\ufffc"))) return;
			const opened = session = { note: editor.item, view: target, start, blockStart, index: 0 };
			paint();
			loadNoteLinkChoices(opened.note).then(notes => {
				if (session !== opened) return;
				opened.notes = notes;
				refreshSoon();
			}).catch(error => {
				Zotero.logError(error);
				if (session === opened) close();
			});
		}, 0);
	};
	const onPointer = event => {
		if (popup && !popup.contains(event.target)) close();
	};
	// Both the hyperlink popup and keyboard activation send this editor message.
	// Handle it before Zotero's openURL listener invokes zotero://select.
	const editorWindow = doc.defaultView;
	const openNoteLink = event => {
		const st = G?.windows.get(win);
		if (!st?.active || !isLibraryTabSelected(win) || !isCurrent(editor)
			|| event.source !== editorWindow || event.data?.instanceID !== editor.getCurrentInstance()?.instanceID
			|| event.data?.message?.action !== "openURL") return;
		const url = event.data.message.url;
		const match = typeof url === "string" && /^zotero:\/\/select\/(library|groups\/(\d+))\/items\/([A-Z0-9]{8})$/.exec(url);
		if (!match) return;
		const libraryID = match[2] ? Zotero.Groups.get(Number(match[2]))?.libraryID : Zotero.Libraries.userLibraryID;
		if (!libraryID || editor.item?.libraryID !== libraryID) return;
		const note = Zotero.Items.getByLibraryAndKey(libraryID, match[3]);
		if (!note?.isNote() || note.parentID || note.deleted) return;
		event.stopImmediatePropagation();
		const source = editor.item;
		st.noteSelection = st.noteSelection.then(() => {
			if (!st.active || !isLibraryTabSelected(win)) return;
			recordPaneNote(win, st, source);
			return showNoteInCurrentView(win, st, note);
		}).catch(error => Zotero.logError(error));
	};
	const listeners = { keydown, input: onInput, selectionchange: refreshSoon, mousedown: onPointer, focusout: close };
	editorWindow.addEventListener("message", openNoteLink, true);
	for (const [type, handle] of Object.entries(listeners)) doc.addEventListener(type, handle, true);
	return () => {
		close();
		editorWindow.removeEventListener("message", openNoteLink, true);
		for (const [type, handle] of Object.entries(listeners)) doc.removeEventListener(type, handle, true);
	};
}

function installReaderExtraction(win) {
	let busy = false;
	const contextPane = win.document.getElementById("zotero-context-pane-inner");
	const watchedEditors = new Map();
	let openedNote;
	let draggedNote;
	const activeEditor = () => win.ZoteroContextPane?.context?.activeEditor;
	const editorDocument = editor =>
		(editor?.getCurrentInstance?.()?._iframeWindow || editor?._iframe?.contentWindow)?.document;
	const libraryNoteEditor = () => libraryElement(win, "zotero-note-editor");
	const libraryEditors = ({ forMarkerStyling = false } = {}) => {
		const st = G?.windows.get(win);
		if (!st?.active || !isLibraryTabSelected(win)) return [];
		const inNotes = st.tab === "notes";
		if (!inNotes && !forMarkerStyling) return [];
		const pane = win.ZoteroPane.itemPane;
		const library = pane?.mode === "note" && !pane.collapsed
			? libraryNoteEditor() : null;
		const pinned = inNotes && !st.pinnedNotePane.hidden ? st.pinnedNoteEditor : null;
		return [library, pinned].filter(Boolean);
	};
	const editorIsCurrent = editor => activeEditor() === editor || libraryEditors().includes(editor);
	const listenForBulletDrops = (editor, doc) => {
		const acceptsAnnotations = () => libraryEditors({ forMarkerStyling: true }).includes(editor)
			|| (G?.windows.get(win)?.active && (activeEditor() === editor
				|| (Zotero.getMainWindow() === win
					&& editor.ownerDocument.documentElement.getAttribute("windowtype") === "zotero:note")));
		const dragStart = () => {
			draggedNote = acceptsAnnotations()
				? { doc, item: editor.item, pinned: G?.windows.get(win)?.pinnedNoteEditor === editor } : null;
		};
		const dragEnd = () => { draggedNote = null; };
		const drop = async event => {
			const { dataTransfer: transfer } = event;
			const st = G?.windows.get(win);
			const pinned = st?.pinnedNoteEditor === editor;
			const source = draggedNote || (pinned ? st.noteExcerptDrag : null);
			draggedNote = null;
			if (st?.noteExcerptDrag) {
				st.noteExcerptDrag = null;
				st.previewOverlay.classList.remove("gnv-note-excerpt-drag");
			}
			if (!transfer || transfer.files.length || editor.mode !== "edit" || !acceptsAnnotations()) return;
			const annotationData = transfer.getData("zotero/annotation")
				|| (st?.active && st.tab === "annotations" ? st.annotationDragData : "");
			const debug = Zotero.TramaAnnotationDropDebug;
			if (Array.isArray(debug)) debug.push({ stage: "drop formats", types: Array.from(transfer.types) });
			const html = !annotationData && transfer.getData("text/html");
			const plain = !annotationData && transfer.getData("text/plain");
			const fromAnotherNote = source?.item?.id && source.doc !== doc
				&& (source.pinned || libraryEditors({ forMarkerStyling: true }).includes(editor));
			// Gecko can pass only the HTML and text formats across editor frames.
			const htmlBody = html && (pinned || Array.isArray(debug))
				? new win.DOMParser().parseFromString(html, "text/html").body : null;
			if (htmlBody) traceAnnotationDrop(debug, "incoming HTML", htmlBody);
			const pinnedListDrop = pinned && source?.doc !== doc && htmlBody
				&& htmlBody.querySelector("ol, ul, li, [data-annotation]") && !htmlBody.querySelector("img");
			if (!annotationData && !fromAnotherNote && !pinnedListDrop) return;
			const instance = editor.getCurrentInstance();
			const note = editor.item;
			const frame = instance?._iframeWindow?.wrappedJSObject;
			const getView = () => frame?._currentEditorInstance?._getHistoryView();
			const view = getView();
			if (!note?.id || !view || !doc.querySelector(".ProseMirror")?.contains(event.target)) return;
			traceAnnotationDrop(debug, "before drop", view.state.doc);
			const coordinates = Components.utils.cloneInto({ left: event.clientX, top: event.clientY }, frame);
			const linkNotes = fromAnotherNote && (pinned || source.pinned);
			const insertListAtBlockBoundary = Boolean(annotationData || pinnedListDrop || linkNotes);
			if (bulletDropPosition(view, coordinates, insertListAtBlockBoundary) === null) return;
			if (!annotationData && !html && !plain) return;
			if (annotationData && st) st.annotationDragData = null;
			event.preventDefault();
			event.stopImmediatePropagation();
			try {
				let list;
				if (annotationData) {
					const annotations = JSON.parse(annotationData);
					await instance.importImages(annotations);
					list = droppedBulletList(win, []);
					for (const annotation of annotations) {
						const { html } = Zotero.EditorInstanceUtilities.serializeAnnotations([annotation]);
						if (Array.isArray(debug)) {
							const serialized = new win.DOMParser().parseFromString(html, "text/html").body;
							traceAnnotationDrop(debug, "Zotero serialized annotation", serialized);
						}
						const bullets = droppedBulletList(win, [html]);
						removeEmptyAnnotationBullets(bullets);
						for (const item of [...bullets.children]) {
							addAnnotationBulletColor(item, annotation.color);
							list.append(item);
						}
					}
				}
				else {
					const textHTML = html || h(win.document, "p", {}, plain).outerHTML;
					list = droppedBulletList(win, [textHTML], { splitBlocks: true });
					if (pinnedListDrop) removeEmptyAnnotationBullets(list);
					if (fromAnotherNote) {
						if (pinned) restoreDroppedNoteCitations(win, list, source.item);
						await copyDroppedNoteImages(list, source.item, note);
					}
				}
				if (annotationData || (pinned && fromAnotherNote)) stripDroppedAnnotationQuotes(list, !annotationData);
				if (!list.children.length || editor.item !== note || editor.getCurrentInstance() !== instance
					|| !acceptsAnnotations()) return;
				const currentView = getView();
				const position = bulletDropPosition(currentView, coordinates, insertListAtBlockBoundary);
				if (position === null) return;
				if (insertListAtBlockBoundary) {
					const before = currentView.state.doc;
					const sourceNote = linkNotes ? source.item : null;
					// Legacy excerpts may have only a colored bullet. Retain the source
					// paper as a Related item when the drag identifies its child note.
					const sourcePaper = pinned && !annotationData && !list.querySelector("[data-annotation]")
						? sourceNote?.parentItem : null;
					const core = frame._currentEditorInstance._editorCore;
					traceAnnotationDrop(debug, "Trama HTML sent to editor", list);
					if (typeof core?.insertHTML === "function") {
						core.insertHTML(position, list.outerHTML);
						traceAnnotationDrop(debug, "after Zotero insertHTML", currentView.state.doc);
						cleanInsertedAnnotationBullets(currentView, before);
						traceAnnotationDrop(debug, "after Trama cleanup", currentView.state.doc);
					}
					else {
						traceAnnotationDrop(debug, "insertHTML sent as iframe message");
						instance._postMessage({ action: "insertHTML", pos: position, html: list.outerHTML });
					}
					// The editor can normalize the list again while processing the drop.
					doc.defaultView.requestAnimationFrame(async () => {
						if (editor.item === note && editor.getCurrentInstance() === instance && getView() === currentView) {
							traceAnnotationDrop(debug, "next frame before cleanup", currentView.state.doc);
							cleanInsertedAnnotationBullets(currentView, before);
							traceAnnotationDrop(debug, "next frame after cleanup", currentView.state.doc);
							traceAnnotationDrop(debug, "next frame visible DOM", currentView.dom);
							if (sourceNote && !note.deleted && note.isEditable() && !currentView.state.doc.eq(before)) {
								const targets = [sourceNote, sourcePaper?.isRegularItem() ? sourcePaper : null];
								for (const target of targets) {
									if (target && !target.deleted && target.isEditable()) {
										await relateItems(note, target).catch(error => Zotero.logError(error));
									}
								}
							}
						}
					});
				}
				else instance._postMessage({ action: "insertHTML", pos: position, html: list.outerHTML });
			}
			catch (error) {
				Zotero.logError(error);
				Services.prompt.alert(win, "Trama", s("noteDropFailed"));
			}
		};
		doc.addEventListener("dragstart", dragStart, true);
		doc.addEventListener("dragend", dragEnd, true);
		doc.addEventListener("drop", drop, true);
		return () => {
			doc.removeEventListener("dragstart", dragStart, true);
			doc.removeEventListener("dragend", dragEnd, true);
			doc.removeEventListener("drop", drop, true);
		};
	};
	const extract = (editor, refresh) => writeReaderExtraction(win, refresh, {
		targetEditor: editor, editorIsCurrent: () => editorIsCurrent(editor),
	});
	const commands = [
		["extractPDF", editor => extract(editor, false), "extractFailed"],
		["refreshPDF", editor => extract(editor, true), "extractFailed"],
		["exportNoteMarkdown", editor => exportReaderNoteMarkdown(win, editor), "exportNoteMarkdownFailed"],
	];

	const collapseNoteTagsOnOpen = editor => {
		const item = editor?.item;
		if (!item?.isNote()) {
			const sidebar = win.ZoteroContextPane;
			const context = sidebar?.context;
			if (sidebar?.collapsed || context?.mode !== "notes"
				|| context._getCurrentNotesContext?.()?.mode === "notesList") openedNote = undefined;
			return;
		}
		openedNote = collapseNoteTagSection(editor, openedNote);
	};

	const populate = (editor, doc) => {
		if (!editor.item?.isNote()) return;
		if (isLibraryTabSelected(win) && !editorIsCurrent(editor)) return;
		const available = editor.mode === "edit" && editor.item.parentID ? commands : commands.slice(-1);
		const popup = doc.querySelector(".more-dropdown .popup");
		if (!popup || popup.querySelectorAll("button.gnv-extraction-option").length === available.length) return;
		for (const node of popup.querySelectorAll(".gnv-extraction-option")) node.remove();
		const options = doc.createDocumentFragment();
		options.append(h(doc, "div", { class: "separator gnv-extraction-option" }));
		for (const [key, run, errorKey] of available) {
			options.append(h(doc, "button", {
				class: "option gnv-extraction-option", type: "button", role: "menuitem", tabindex: "-1",
				onmousedown: event => event.preventDefault(),
				onclick: async () => {
					if (busy || !editorIsCurrent(editor) || editorDocument(editor) !== doc) return;
					busy = true;
					try { await run(editor); }
					catch (error) {
						Zotero.logError(error);
						Services.prompt.alert(win, "Trama", s(errorKey));
					}
					finally { busy = false; }
				},
			}, s(key)));
		}
		popup.append(options);
	};


	const detach = ([editor, entry]) => {
		entry.observer.disconnect();
		if (!Components.utils.isDeadWrapper(entry.doc)) {
			entry.removeBulletDrops();
			entry.removeNoteLinkMenu();
			entry.markerStyles?.remove();
			for (const node of entry.doc.querySelectorAll(".gnv-extraction-option")) node.remove();
		}
		watchedEditors.delete(editor);
	};

	const sync = () => {
		const editors = new Set(contextPane?.querySelectorAll("note-editor") || []);
		const library = libraryNoteEditor();
		if (library) editors.add(library);
		const active = activeEditor();
		collapseNoteTagsOnOpen(active);
		if (active) editors.add(active);
		for (const editor of libraryEditors({ forMarkerStyling: true })) editors.add(editor);
		if (win === Zotero.getMainWindow()) {
			const noteWindows = Services.wm.getEnumerator("zotero:note");
			while (noteWindows.hasMoreElements()) {
				const editor = noteWindows.getNext().document?.getElementById("zotero-note-editor");
				if (editor) editors.add(editor);
			}
		}
		for (const [editor, entry] of watchedEditors) {
			if (!editors.has(editor) || editorDocument(editor) !== entry.doc) detach([editor, entry]);
		}
		for (const editor of editors) {
			if (!editor.item?.isNote()) continue;
			const doc = editorDocument(editor);
			if (!doc?.documentElement) continue;
			if (!watchedEditors.has(editor)) {
				// Reader tabs keep separate note editors. Each menu must follow
				// its own document even while another reader tab is active.
				const entry = {
					doc, markerStyles: null,
					removeBulletDrops: listenForBulletDrops(editor, doc),
					removeNoteLinkMenu: installNoteLinkMenu(win, editor, doc,
						noteEditor => activeEditor() === noteEditor || libraryEditors({ forMarkerStyling: true }).includes(noteEditor)),
				};
				entry.observer = new win.MutationObserver(() => {
					if (editorDocument(editor) !== doc) return;
					populate(editor, doc);
					colorNoteEditorMarkers(entry);
				});
				watchedEditors.set(editor, entry);
				entry.observer.observe(doc.documentElement, {
					childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["style", "data-annotation"],
				});
				colorNoteEditorMarkers(entry);
			}
			populate(editor, doc);
		}
	};
	const paneObserver = new win.MutationObserver(sync);
	if (contextPane) paneObserver.observe(contextPane, { childList: true, subtree: true });
	const timer = win.setInterval(sync, 250);
	sync();
	return () => {
		win.clearInterval(timer);
		paneObserver.disconnect();
		for (const entry of watchedEditors) detach(entry);
	};
}

// Switches to the Items tab and selects the card of the given item.
async function showItemCard(win, st, item) {
	st.tab = "items";
	st.selItem = item.id;
	// Consumed by the first render that gets as far as drawing the Items grid, even if the one started here is superseded by another.
	st.pendingReveal = item.id;
	// Same effect as clicking the card: keeps Zotero's selection in step with it.
	await win.ZoteroPane.selectItem(item.id);
	await render(win);
}

// Text of the first non-empty H1 in the note (author and year), or "" if there is none.
function getNoteHeading(win, noteHtml) {
	const doc = new win.DOMParser().parseFromString(noteHtml || "", "text/html");
	for (const heading of doc.querySelectorAll("h1")) {
		const text = cleanInlineText(heading.textContent);
		if (text) return text;
	}
	return "";
}

/* ---------- permanent (standalone) notes ---------- */

// Annotations quoted in a note, read from the data-annotation attributes written by Zotero's note editor. The current colour of an annotation wins over the one saved in the note.
function noteAnnotationReferences(Parser, noteHtml) {
	const references = new Map();
	let complete = true;
	const doc = new Parser().parseFromString(noteHtml || "", "text/html");
	for (const el of doc.querySelectorAll("[data-annotation]")) {
		let data;
		try { data = JSON.parse(decodeURIComponent(el.getAttribute("data-annotation"))); }
		catch (e) { complete = false; continue; }
		if (!data?.annotationKey) {
			complete = false;
			continue;
		}
		const id = `${data.attachmentURI}|${data.annotationKey}`;
		if (!references.has(id)) references.set(id, data);
	}
	return { references, complete };
}

async function getNoteSources(win, noteHtml, stale) {
	const { references } = noteAnnotationReferences(win.DOMParser, noteHtml);
	const papers = new Set();
	const sourcePapers = new Set();
	const colors = new Map();
	let missing = 0;
	for (const data of references.values()) {

		let att = null;
		let ann = null;
		try {
			att = await Zotero.URI.getURIItem(data.attachmentURI);
			if (stale()) return;
			if (att) ann = Zotero.Items.getByLibraryAndKey(att.libraryID, data.annotationKey);
		}
		catch (e) {
			if (stale()) return;
			Zotero.debug("[gallery-notes-view] note source not resolved: " + e);
		}
		if (!ann) missing++;

		const color = (ann?.annotationColor || data.color || "").toLowerCase();
		if (color) colors.set(color, (colors.get(color) || 0) + 1);
		if (att?.parentItem?.isRegularItem()) sourcePapers.add(att.parentItem);
		papers.add(att ? att.parentID || att.id : data.citationItem?.uris?.[0] || data.attachmentURI);
	}
	return {
		count: references.size,
		papers: papers.size,
		sourcePapers,
		// Pairs [colour, number of annotations], most frequent first.
		colors: [...colors].sort((a, b) => b[1] - a[1]),
		missing,
	};
}

function canSyncNoteRelations(note) {
	return note?.isNote() && !note.parentID && !note.deleted && note.isEditable();
}

async function resolveNotePapers(note, html) {
	const parsed = noteAnnotationReferences(DOMParser, html);
	const papers = new Map();
	let complete = parsed.complete;
	for (const data of parsed.references.values()) {
		const attachment = data.attachmentURI && await Zotero.URI.getURIItem(data.attachmentURI);
		let paper = attachment?.parentItem;
		if (!paper?.isRegularItem()) {
			const uris = data.citationItem?.uris;
			for (const uri of Array.isArray(uris) ? uris : []) {
				if (typeof uri !== "string") continue;
				const item = await Zotero.URI.getURIItem(uri);
				if (item?.isRegularItem()) {
					paper = item;
					break;
				}
			}
		}
		if (!paper?.isRegularItem()) {
			complete = false;
			continue;
		}
		if (paper.libraryID === note.libraryID) {
			papers.set(Zotero.URI.getItemURI(paper), paper);
		}
	}
	return { papers, complete };
}

async function syncNoteRelations(note) {
	if (!canSyncNoteRelations(note)) return;
	const html = note.getNote();
	const { papers, complete } = await resolveNotePapers(note, html);
	const key = TramaSettings.prefix + `managedRelated.${note.libraryID}.${note.key}`;
	const stored = TramaSettings.readJSON(key, []);
	const saved = new Set(Array.isArray(stored) ? stored : []);
	const managed = new Set(saved);
	const predicate = Zotero.Relations.relatedItemPredicate;
	const noteURI = Zotero.URI.getItemURI(note);
	const current = new Set(note.getRelationsByPredicate(predicate));
	const additions = [...papers].filter(([uri, paper]) => !paper.deleted && !current.has(uri));
	const removals = complete ? [...managed].filter(uri => !papers.has(uri)) : [];
	if (!additions.length && !removals.length) return;

	const removedPapers = new Map();
	for (const uri of removals) removedPapers.set(uri, await Zotero.URI.getURIItem(uri));
	await Zotero.DB.executeTransaction(async () => {
		if (!canSyncNoteRelations(note) || note.getNote() !== html) return;
		const saveOptions = { skipDateModifiedUpdate: true };
		let changed = false;
		for (const [uri, paper] of additions) {
			// A pre-existing link in either direction belongs to the user.
			if (paper.getRelationsByPredicate(predicate).includes(noteURI)) continue;
			if (!paper.isEditable() || !note.addRelatedItem(paper)) continue;
			managed.add(uri);
			changed = true;
			if (paper.addRelatedItem(note)) await paper.save(saveOptions);
		}
		for (const uri of removals) {
			const paper = removedPapers.get(uri);
			if (paper && !paper.isEditable()) continue;
			if (note.removeRelation(predicate, uri)) {
				changed = true;
				if (paper?.removeRelation(predicate, noteURI)) await paper.save(saveOptions);
			}
			managed.delete(uri);
		}
		if (changed) await note.save(saveOptions);
	});

	if (managed.size === saved.size && [...managed].every(uri => saved.has(uri))) return;
	if (managed.size) Zotero.Prefs.set(key, JSON.stringify([...managed]));
	else Zotero.Prefs.clear(key);
}

function getNoteColorChoice(note) {
	for (const { tag } of note.getTags()) {
		const m = tag.match(NOTE_COLOR_TAG_RE);
		if (m) return m[1].toLowerCase();
	}
	return "";
}

// Colour shown on the card: the user's choice, otherwise the single colour of the sources, otherwise none (neutral).
function getNoteColor(note, sources) {
	return getNoteColorChoice(note) || (sources?.colors.length === 1 ? sources.colors[0][0] : "");
}

// An empty colour restores the automatic one.
async function setNoteColor(win, note, color) {
	if (!Zotero.Libraries.get(note.libraryID).editable) {
		return showMessage(s("changeColor"), s("dropReadOnly"));
	}
	if (getNoteColorChoice(note) === color) return;
	for (const { tag } of note.getTags()) {
		if (NOTE_COLOR_TAG_RE.test(tag)) note.removeTag(tag);
	}
	if (color) note.addTag(NOTE_COLOR_TAG_PREFIX + color);
	// Changing the colour must not move the note to the top of the list.
	await note.saveTx({ skipDateModifiedUpdate: true });
	scheduleRender(win, 50);
}

// Returns true if a palette was open.
function closeColorPalettes(st) {
	const palettes = [...st.otherGrid.querySelectorAll(".gnv-palette"), ...st.itemsGrid.querySelectorAll(".gnv-palette")];
	for (const el of palettes) {
		el.parentElement.querySelector(".gnv-annotation-color-btn")?.setAttribute("aria-expanded", "false");
		el.remove();
	}
	return palettes.length > 0;
}

function toggleColorPalette(win, st, card, { current, colors, onSelect, button }) {
	const wasOpen = Boolean(card.querySelector(".gnv-palette"));
	closeColorPalettes(st);
	if (wasOpen) return;

	const doc = win.document;
	const swatch = (color) => {
		const label = color ? annotationColorLabel(win, color) : s("autoColor");
		return h(doc, "button", {
			type: "button",
			class: "gnv-swatch" + (current === color ? " is-active" : ""),
			style: color ? `background:${color};` : null,
			title: label,
			"aria-label": label,
			"aria-pressed": current === color,
			onclick: () => {
				closeColorPalettes(st);
				button?.focus();
				onSelect(color).catch(e => Zotero.logError(e));
			},
		}, color ? null : "A");
	};

	const palette = h(doc, "div", { class: "gnv-palette" }, colors.map(swatch));
	// Events inside the palette must not reach the card.
	for (const type of ["click", "dblclick", "contextmenu"]) {
		palette.addEventListener(type, (ev) => {
			ev.preventDefault();
			ev.stopPropagation();
		});
	}
	card.append(palette);
	button?.setAttribute("aria-expanded", "true");
}

function decorateNoteColor(win, card, note, sources) {
	const doc = win.document;
	const st = G.windows.get(win);
	const color = getNoteColor(note, sources);
	if (color) {
		card.style.setProperty("--gnv-color", color);
		card.style.setProperty("--gnv-note-border-color", color);
	}
	if (!note.isEditable()) return;

	// The banner icon becomes the button that opens the colour palette.
	const badge = card.querySelector(".gnv-note-badge");
	const button = h(doc, "button", {
		type: "button",
		class: "gnv-note-badge gnv-note-color-btn",
		title: s("changeColor"),
		"aria-label": s("changeColor"),
	}, [...badge.childNodes]);
	button.addEventListener("click", (ev) => {
		ev.preventDefault();
		ev.stopPropagation();
		toggleColorPalette(win, st, card, {
			current: getNoteColorChoice(note),
			colors: ["", ...TramaSettings.baseColors()],
			onSelect: color => setNoteColor(win, note, color),
		});
	});
	button.addEventListener("dblclick", (ev) => ev.stopPropagation());
	badge.replaceWith(button);
}

function decorateStandaloneNoteSources(win, card, sources) {
	const doc = win.document;
	if (!sources) return;
	if (!sources.count) {
		card.classList.add("gnv-note-no-sources");
		return;
	}

	if (!G.settings.notes.sources) return;

	let label = `${sources.count} ${s(sources.count === 1 ? "annOne" : "annMany")} · ${sources.papers} ${s(sources.papers === 1 ? "paperOne" : "paperMany")}`;
	if (sources.missing) label += ` · ${sources.missing} ${s("notFound")}`;

	const sourceRow = h(doc, "div", { class: "gnv-row gnv-note-sources" },
		h(doc, "span", { class: "gnv-annot-dots" },
			sources.colors.map(([c, n]) => h(doc, "span", {
				class: "gnv-annot-dot",
				style: `background:${c}`,
				title: `${annotationColorLabel(win, c)}: ${n}`,
			}))),
		h(doc, "span", { class: "gnv-row-text", title: label }, label));

	const body = card.querySelector(".gnv-note-body");
	body.insertBefore(sourceRow, body.querySelector(".gnv-tags"));
}

function renderNoteFilters(win, st, notes) {
	const doc = win.document;
	// "none" stands for the neutral cards.
	const values = [...new Set(notes.filter(n => !n.parent).map(n => getNoteColor(n.note, n.sources) || "none"))];
	if (st.noteColor && !values.includes(st.noteColor)) st.noteColor = "";

	const select = (current, options, onPick) => h(doc, "select", {
		class: "gnv-filter-select",
		onchange: (ev) => {
			onPick(ev.target.value);
			saveFilters(st, "notes");
			st.otherGrid.scrollTop = 0;
			render(win);
		},
	}, options.map(([value, label]) => h(doc, "option", {
		value,
		selected: current === value ? "selected" : null,
	}, label)));

	const viewSelect = h(doc, "select", {
		class: "gnv-filter-select",
		onchange: (ev) => {
			st.noteViewMode = ev.target.value;
			Zotero.Prefs.set(
				"extensions.gallerynotes.noteView",
				st.noteViewMode
			);
			st.otherGrid.scrollTop = 0;
			render(win);
		},
	},
		h(doc, "option", {
			value: "grid",
			selected: st.noteViewMode === "grid" ? "selected" : null,
		}, "Grid"),
		h(doc, "option", {
			value: "kanban",
			selected: st.noteViewMode === "kanban" ? "selected" : null,
		}, "Kanban")
	);

	const scopeSelect = select(st.noteScope,
		[["all", s("allNotes")], ["literature", s("literatureNotes")], ["permanent", s("permanentNotes")]],
		(value) => { st.noteScope = value; st.noteColor = ""; });

	const colorSelect = st.noteScope === "permanent"
		? select(st.noteColor,
			[["", s("allColors")], ...values.map(v => [v, v === "none" ? s("neutralColor") : annotationColorLabel(win, v)])],
			(value) => { st.noteColor = value; })
		: null;

	renderFilterSearch(st, "notes", [viewSelect, scopeSelect, colorSelect],
		() => renderNoteResults(win, st, notes));
}

function renderNotesKanban(win, st, data) {
	const doc = win.document;
	const grid = st.otherGrid;

	grid.replaceChildren();

	if (!data.length) {
		grid.append(
			h(doc, "div",
				{ class: "gnv-empty" },
				s("empty")
			)
		);
		return;
	}

	grid.classList.add("gnv-kanban");

	const groups = new Map();

	for (const entry of data) {
		const color = (!entry.parent
			? (getNoteColor(entry.note, entry.sources) || "none")
			: "none").toLowerCase();

		if (!groups.has(color)) {
			groups.set(color, []);
		}

		groups.get(color).push(entry);
	}

	const columns = kanbanColumnOrder("notesColumnOrder", groups.keys());
	for (const color of columns) {
		const entries = groups.get(color);
		const title = color === "none"
			? s("neutralColor")
			: annotationColorLabel(win, color);

		const headerColor = color === "none"
			? "var(--border-color, #888)"
			: color;

		const body = h(doc, "div", {
			class: "gnv-kanban-body"
		});

		for (const entry of entries) {
			body.append(
				noteCard(win, entry)
			);
		}

		const column = h(doc,
			"div",
			{
				class: "gnv-kanban-column",
				"data-color": color
			},
			h(doc,
				"div",
				{
					class: "gnv-kanban-header",
					style: `--gnv-kanban-color: ${headerColor}`,
				},
				h(doc, "span", { class: "gnv-kanban-swatch", "aria-hidden": "true" }),
				title,
				` (${entries.length})`
			),
			body
		);

		bindKanbanColumnOrder(win, st, column.firstElementChild, color, "notesColumnOrder", () => columns);
		grid.append(column);
	}
}

function filterNotes(win, notes, st) {
	const query = cleanInlineText(st.textQueries.notes).toLowerCase();
	return notes.filter(({ note, parent, sources }) => {
		if (st.noteScope === "literature" && !parent) return false;
		if (st.noteScope === "permanent" && (parent
			|| (st.noteColor && (getNoteColor(note, sources) || "none") !== st.noteColor))) return false;
		if (!query || cleanInlineText(note.getNoteTitle()).toLowerCase().includes(query)
			|| paperTitleMatches(parent, query)) return true;
		for (const paper of sources?.sourcePapers || []) {
			if (paperTitleMatches(paper, query)) return true;
		}

		const html = note.getNote();
		let cached = st.noteSearchText.get(note);
		if (!cached || cached.html !== html) {
			const doc = new win.DOMParser().parseFromString(html || "", "text/html");
			for (const block of doc.body.querySelectorAll("br, p, div, li, h1, h2, h3, h4, h5, h6, td, blockquote")) {
				block.after(" ");
			}
			const text = cleanInlineText(doc.body.textContent.replaceAll("\u2060", "")).toLowerCase();
			cached = { html, text };
			st.noteSearchText.set(note, cached);
		}
		return cached.text.includes(query);
	});
}

function renderNoteResults(win, st, notes) {
	const filtered = filterNotes(win, notes, st);
	if (st.noteViewMode === "kanban") renderNotesKanban(win, st, filtered);
	else renderOther(win, st, filtered, noteCard, "notes");
}

function noteCard(win, { note, parent, sources, inItems = false }) {
	const doc = win.document;
	const st = G.windows.get(win);
	const rawHtml = note.getNote();
	const title = getNoteHeading(win, rawHtml) || note.getNoteTitle() || s("untitled");
	const hasParent = Boolean(parent);
	const parentTitle = hasParent ? (parent.getDisplayTitle() || s("untitled")) : s("standalone");
	const parsed = new win.DOMParser().parseFromString(rawHtml || "", "text/html");
	const blocks = getNoteBlocks(parsed.body);
	const prefs = G.settings.notes;
	const length = inItems ? null : NOTE_EXCERPT_LENGTHS[prefs.length];
	const { text: displayText, nodes: summaryNodes, hasSummary } = extractNoteSummary(
		blocks, title, parentTitle, inItems ? Infinity : length ? length.characters + 1 : undefined
	);
	let cardText = displayText;
	if (length && cardText.length > length.characters) {
		cardText = cardText.slice(0, length.characters).trimEnd() + "…";
	}
	const ratingBar = inItems && G.settings.quickTags.rating && quickRatingBar(win, note);
	const tags = (!inItems || G.settings.items.tags) && tagChips(doc, note, Boolean(ratingBar), inItems);

	const card = h(doc, "div", {
		class: "gnv-card gnv-note" + (hasParent ? "" : " gnv-note-standalone")
			+ (inItems ? " gnv-item-card gnv-note-compact" : "")
			+ ((inItems ? st.selItem : st.selNote) === note.id ? " gnv-selected" : ""),
	},
		h(doc, "div", { class: "gnv-note-banner" },
			h(doc, "span", { class: "gnv-note-badge" }, icon(doc, hasParent ? "journal" : "bulb")),
			h(doc, "span", { class: "gnv-note-paper", title: parentTitle }, parentTitle)),
		h(doc, "div", { class: "gnv-body gnv-note-body" },
			h(doc, "div", { class: "gnv-title gnv-note-title", title }, title),
			hasSummary && h(doc, "span", { class: "gnv-note-summary-badge" }, s("summaryLabel")),
			cardText && h(doc, "div", {
				class: "gnv-snippet gnv-note-snippet" + (hasSummary ? " gnv-note-summary-text" : ""),
				style: length ? `-webkit-line-clamp:${length.lines}` : null,
			}, cardText),
			tags),
		inItems && itemCardActions(win, note, ratingBar));

	decorateNoteColor(win, card, note, hasParent ? null : sources);
	if (!hasParent) decorateStandaloneNoteSources(win, card, sources);

	card._gnvNoteID = note.id;
	const selectNote = () => {
		const grid = inItems ? st.itemsGrid : st.otherGrid;
		for (const c of grid.querySelectorAll(".gnv-card.gnv-selected")) c.classList.remove("gnv-selected");
		card.classList.add("gnv-selected");
		if (inItems) st.selItem = note.id;
		st.selNote = note.id;
		st.noteSelection = st.noteSelection
			.then(() => showInItemPane(win, note))
			.catch(e => Zotero.logError(e));
	};
	if (inItems) {
		card._gnvItemID = note.id;
		bindItemContextMenu(win, st, card, note);
		card.addEventListener("click", event => {
			if (event.detail <= 1) selectNote();
		});
	}
	else {
		bindNoteExcerptDrag(win, st, card, note);
		const eyeBtn = h(doc, "button", {
			type: "button",
			class: "gnv-annot-eye gnv-note-eye",
			title: s("preview"),
			"aria-label": s("preview"),
		}, icon(doc, "eye"));

		const showQuickLook = () => openNoteQuickLook(win, st, {
			note,
			parent,
			title,
			parentTitle,
			hasParent,
			displayText,
			summaryNodes,
			hasSummary,
			fullText: htmlToText(win, rawHtml),
		});

		eyeBtn.addEventListener("mousedown", (ev) => ev.stopPropagation());
		eyeBtn.addEventListener("click", (ev) => {
			ev.preventDefault();
			ev.stopPropagation();
			cancelCardPreview(win, st);
			showQuickLook();
		});
		eyeBtn.addEventListener("dblclick", (ev) => ev.stopPropagation());
		const pinBtn = h(doc, "button", {
			type: "button",
			class: "gnv-annot-eye gnv-note-pin",
			onclick: event => {
				event.stopPropagation();
				if (event.detail <= 1) togglePinnedNote(win, st, note);
			},
			ondblclick: event => event.stopPropagation(),
		}, icon(doc, "pin"));
		updateNotePinButton(pinBtn, st.pinnedNoteID === note.id);
		card.append(eyeBtn, pinBtn);
		bindCardPreview(win, st, card, "notes", showQuickLook, selectNote);
	}

	card.addEventListener("dblclick", (ev) => {
		ev.preventDefault();
		if (inItems) st.noteSelection.then(() => win.ZoteroPane.viewItems([note])).catch(e => Zotero.logError(e));
		else openNoteSource(win, st, note, parent).catch(e => Zotero.logError(e));
	});
	return card;
}

function cancelCardPreview(win, st) {
	win.clearTimeout(st.cardPreviewTimer);
	st.cardPreviewTimer = null;
}

function bindCardPreview(win, st, card, tab, preview, updatePane, select) {
	card.addEventListener("click", event => {
		cancelCardPreview(win, st);
		if (event.detail > 1 || event.target.closest?.("button")) return;
		select?.(event);
		if (event.ctrlKey || event.metaKey || event.shiftKey) return;
		// Give the second click time to arrive before opening a modal preview.
		st.cardPreviewTimer = win.setTimeout(() => {
			st.cardPreviewTimer = null;
			if (st.active && st.tab === tab && card.isConnected) preview();
		}, 350);
	});
	card.addEventListener("contextmenu", event => {
		if (event.target.closest?.("button")) return;
		event.preventDefault();
		event.stopPropagation();
		cancelCardPreview(win, st);
		updatePane();
	});
	card.addEventListener("dblclick", () => cancelCardPreview(win, st));
	card.addEventListener("dragstart", () => cancelCardPreview(win, st));
}

// Styles
const NOTE_TAGS = new Set(["p", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "li", "blockquote", "pre", "code", "strong", "b", "em", "i", "u", "s", "sub", "sup", "br", "hr", "table", "thead", "tbody", "tr", "th", "td"]);
const NOTE_SKIP_TAGS = new Set(["script", "style", "template", "iframe", "object", "img"]);

function bindNoteExcerptDrag(win, st, node, note) {
	node.addEventListener("dragstart", event => {
		const selection = win.getSelection();
		if (!st.active || st.tab !== "notes" || !st.pinnedNoteEditor
			|| st.pinnedNotePane.hidden || !event.dataTransfer || !selection?.rangeCount || selection.isCollapsed
			|| !node.contains(selection.getRangeAt(0).commonAncestorContainer)) return;
		st.noteExcerptDrag = { doc: win.document, item: note };
		st.previewOverlay.classList.add("gnv-note-excerpt-drag");
	});
	node.addEventListener("dragend", () => {
		st.noteExcerptDrag = null;
		st.previewOverlay.classList.remove("gnv-note-excerpt-drag");
	});
}

function renderNoteHtml(win, noteHtml, title = "", paperTitle = "") {
	const doc = win.document;
	const source = new win.DOMParser().parseFromString(noteHtml || "", "text/html");
	// The YAML header of the note template is not shown.
	for (const pre of source.querySelectorAll("pre")) {
		if (/^\s*(?:template|items)\s*:/i.test(pre.textContent)) pre.remove();
	}
	// The first non-empty H1 (author and year) is already shown at the top of the quick look: remove it together with everything that precedes it.
	const heading = [...source.querySelectorAll("h1")].find(el => cleanInlineText(el.textContent));
	if (heading) {
		const range = source.createRange();
		range.setStart(source.body, 0);
		range.setEndAfter(heading);
		range.deleteContents();
	}
	const convert = (node) => {
		if (node.nodeType === 3) return [doc.createTextNode(node.textContent)];
		if (node.nodeType !== 1) return [];
		const tag = node.localName;
		if (NOTE_SKIP_TAGS.has(tag)) return [];
		const kids = [...node.childNodes].flatMap(convert);
		if (tag === "span" && (node.hasAttribute("data-annotation") || node.hasAttribute("data-citation"))) {
			return [h(doc, "span", {
				"data-annotation": node.getAttribute("data-annotation"),
				"data-citation": node.getAttribute("data-citation"),
			}, kids)];
		}
		// Unknown tags (wrappers, spans, links) are unwrapped: only their content is kept.
		const color = tag === "li" && node.parentElement?.localName === "ul" && noteBulletColor(node);
		return NOTE_TAGS.has(tag) ? [h(doc, tag, { style: color ? `--gnv-bullet-color:${color}` : null }, kids)] : kids;
	};
	const nodes = [...source.body.childNodes].flatMap(convert)
		.filter(n => n.nodeType !== 3 || n.textContent.trim());
	// Drop separators and empty blocks left at the top and, in notes without an H1, a repeated title.
	const normalize = str => (str || "").replace(/<[^>]+>/g, "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
	const repeated = new Set([title, paperTitle].map(normalize).filter(Boolean));
	while (nodes.length) {
		const text = normalize(nodes[0].textContent);
		if (text && !repeated.has(text)) break;
		nodes.shift();
	}
	return nodes;
}

// Calls Zotero's own "Edit in a Separate Window".
function editNoteButton(win, st, note) {
	const button = h(win.document, "button", {
		type: "button",
		class: "gnv-preview-edit",
		title: s("editNoteTooltip"),
		"aria-label": s("editNoteTooltip"),
	}, `✎ ${s("editNote")}`);

	button.addEventListener("click", async (ev) => {
		ev.stopPropagation();
		// The quick look is a static copy: close it so it cannot show outdated text.
		closeAnnotationQuickLook(st);
		try {
			const pane = win.ZoteroPane;
			if (pane.openNote) await pane.openNote(note.id, { openInWindow: true });
			else await pane.openNoteWindow(note.id);
		}
		catch (e) {
			Zotero.logError(e);
		}
	});

	return h(win.document, "div", { class: "gnv-preview-actions" }, button);
}

// Quick look
function closePinnedNoteEditor(st) {
	const editor = st.pinnedNoteEditor;
	if (!editor) return;
	// Flush through Zotero while its editor iframe is still connected.
	try { editor.saveSync(); }
	catch (error) { Zotero.logError(error); }
	st.pinnedNoteEditor = null;
	st.pinnedNoteTags = null;
	st.pinnedNotePane.replaceChildren();
}

function renderPinnedNote(win, st) {
	const item = st.pinnedNoteID ? Zotero.Items.get(st.pinnedNoteID) : null;
	const note = item?.isNote() && !item.deleted ? item : null;
	if (!note) st.pinnedNoteID = null;
	const visible = Boolean(note && st.tab === "notes");
	const panel = st.pinnedNotePane;
	const editor = st.pinnedNoteEditor;
	const mode = note?.isEditable() ? "edit" : "view";
	if (editor && (editor.item !== note || editor.mode !== mode)) closePinnedNoteEditor(st);
	panel.hidden = !visible;
	st.pinnedNoteDivider.hidden = !visible;
	st.overlay.classList.toggle("gnv-has-pinned-note", visible);
	for (const card of st.otherGrid.querySelectorAll(".gnv-note")) {
		const pin = card.querySelector(".gnv-note-pin");
		if (pin) updateNotePinButton(pin, card._gnvNoteID === st.pinnedNoteID);
	}
	if (visible) st.pinnedNoteDivider.setAttribute("aria-valuenow",
		Math.round(100 * panel.getBoundingClientRect().width / panel.parentElement.clientWidth) || 45);
	if (!visible) {
		st.pinnedNoteTags = null;
		return;
	}
	if (st.pinnedNoteEditor) {
		st.pinnedNoteTags = collapseNoteTagSection(st.pinnedNoteEditor, st.pinnedNoteTags);
		return;
	}
	const doc = win.document;
	const noteEditor = doc.createXULElement("note-editor");
	noteEditor.classList.add("gnv-pinned-note-editor");
	noteEditor.setAttribute("notitle", "1");
	panel.append(
		h(doc, "div", { class: "gnv-pinned-note-header" },
			h(doc, "span", {}, s("pinnedNote")),
			h(doc, "button", { type: "button", class: "gnv-preview-edit", onclick: () => {
				st.pinnedNoteID = null;
				renderPinnedNote(win, st);
			} }, s("unpinNote"))),
		noteEditor
	);
	noteEditor.mode = mode;
	noteEditor.viewMode = "library";
	noteEditor.item = note;
	st.pinnedNoteEditor = noteEditor;
	st.pinnedNoteTags = collapseNoteTagSection(noteEditor);
}

function updateNotePinButton(button, pinned) {
	const label = s(pinned ? "unpinNote" : "pinNote");
	button.setAttribute("aria-pressed", pinned);
	button.setAttribute("aria-label", label);
	button.title = label;
}

function togglePinnedNote(win, st, note) {
	st.pinnedNoteID = st.pinnedNoteID === note.id ? null : note.id;
	renderPinnedNote(win, st);
}

function makePinnedNoteDivider(win, panel) {
	const divider = h(win.document, "div", {
		class: "gnv-pinned-note-divider", hidden: "", tabindex: "0", role: "separator",
		"aria-label": s("resizePinnedNote"), "aria-orientation": "vertical",
		"aria-valuemin": "25", "aria-valuemax": "75", "aria-controls": panel.id,
	});
	const rtl = () => win.getComputedStyle(divider).direction === "rtl";
	const setWidth = width => {
		const percent = Math.max(25, Math.min(75, width));
		divider.parentElement.style.setProperty("--gnv-pinned-width", `${percent}%`);
		divider.setAttribute("aria-valuenow", Math.round(percent));
	};
	divider.addEventListener("pointerdown", event => {
		if (event.button !== 0) return;
		divider.setPointerCapture(event.pointerId);
	});
	divider.addEventListener("pointermove", event => {
		if (!divider.hasPointerCapture(event.pointerId)) return;
		const bounds = divider.parentElement.getBoundingClientRect();
		const width = rtl() ? event.clientX - bounds.left : bounds.right - event.clientX;
		if (bounds.width) setWidth(100 * width / bounds.width);
	});
	divider.addEventListener("keydown", event => {
		const width = 100 * panel.getBoundingClientRect().width / divider.parentElement.clientWidth;
		const step = rtl() ? -5 : 5;
		if (event.key === "ArrowLeft") setWidth(width + step);
		else if (event.key === "ArrowRight") setWidth(width - step);
		else if (event.key === "Home") setWidth(25);
		else if (event.key === "End") setWidth(75);
		else return;
		event.preventDefault();
	});
	return divider;
}

function openNoteQuickLook(win, st, data) {
	if (!st || !st.previewOverlay || !data) return;

	const { note, parent, title, parentTitle, hasParent, displayText, summaryNodes, hasSummary, fullText } = data;
	const author = parent?.firstCreator || "";
	const year = parent ? itemYear(parent) : "";
	const metaLine = hasParent
		? [parentTitle, author && year ? `${author} (${year})` : (author || year)].filter(Boolean).join(" • ")
		: s("standalone");

	const noteTags = note?.getTags ? note.getTags().map(t => t.tag).filter(t => !isNoteMetadataTag(t)) : [];
	const bodyText = fullText || displayText || "";
	const showSeparateFullNote = hasSummary && bodyText && bodyText.trim() !== (displayText || "").trim();

	const doc = win.document;
	const hasStructuredSummary = hasSummary && Array.isArray(summaryNodes) && summaryNodes.length > 0;
	const summaryContent = hasStructuredSummary
		? renderSummaryStructure(doc, summaryNodes)
		: displayText;
	const actions = editNoteButton(win, st, note);
	const pinned = st.pinnedNoteID === note.id;
	actions.prepend(h(doc, "button", {
		type: "button",
		class: "gnv-preview-edit",
		onclick: () => {
			togglePinnedNote(win, st, note);
			closeAnnotationQuickLook(st);
		},
	}, s(pinned ? "unpinNote" : "pinNote")));

	const dialog =
		h(doc, "div", { class: "gnv-preview-dialog gnv-note-preview-dialog" },
			actions,
			h(doc, "div", { class: "gnv-preview-label" }, hasSummary ? s("summaryLabel") : s("notes")),
			h(doc, "div", { class: "gnv-preview-paper" }, previewTitle(doc, title)),
			metaLine && h(doc, "div", { class: "gnv-preview-author" }, previewTitle(doc, metaLine)),
			hasSummary && h(doc, "div", { class: "gnv-preview-summary-box" }, summaryContent),
			showSeparateFullNote && h(doc, "div", { class: "gnv-preview-section" },
				h(doc, "div", { class: "gnv-preview-section-title" }, s("fullNoteLabel")),
				h(doc, "div", { class: "gnv-preview-text gnv-note-rich" }, renderNoteHtml(win, note.getNote(), title))),
			!hasSummary && h(doc, "div", { class: "gnv-preview-text gnv-note-rich" },
				renderNoteHtml(win, note.getNote(), title)),
			noteTags.length > 0 && h(doc, "div", { class: "gnv-tags gnv-preview-tags" },
				noteTags.map(t => h(doc, "span", { class: "gnv-tag" }, t))));
	bindNoteExcerptDrag(win, st, dialog, note);
	st.previewOverlay.replaceChildren(dialog);

	st.previewOverlay.classList.remove("gnv-preview-hidden");
}
// Zotero's reader only *selects* an annotation when it is given { annotationID } from
// outside (it does not scroll), so go to its page with { position } first and select
// it afterwards.
async function findLoadedReader(itemID, timeout = 6000) {
	const t0 = Date.now();
	while (Date.now() - t0 < timeout) {
		const r = (Zotero.Reader._readers || []).find(x => x.itemID === itemID && !x._isTabClosed && x._internalReader);
		if (r) return r;
		await Zotero.Promise.delay(100);
	}
	return null;
}

async function openAnnotation(att, ann) {
	const opts = { allowDuplicate: false };
	let position = null;
	try { position = JSON.parse(ann.annotationPosition); } catch (e) { }
	if (!position) {
		await Zotero.Reader.open(att.id, { annotationID: ann.key }, opts);
		return;
	}
	let reader = await Zotero.Reader.open(att.id, { position }, opts);
	// open() returns nothing when it only switches to an existing, not yet loaded tab
	if (!reader || !reader._internalReader) reader = await findLoadedReader(att.id);
	if (!reader) return;
	try {
		await reader.navigate({ annotationID: ann.key });
	}
	catch (e) {
		Zotero.debug("[gallery-notes-view] could not select annotation: " + e);
	}
}

/* ---------- annotation selection and drag to notes ----------
 * Click selects one card, Cmd/Ctrl-click toggles, Shift-click selects a range,
 * double-click opens the PDF at the annotation. Dragging the selection onto the
 * Zotero note editor inserts the annotations (formatted with citation) in order. */

function annotationCards(st) {
	return [...st.otherGrid.querySelectorAll(".gnv-annot")].filter(c => c._gnv);
}

function annotationReferenceID(libraryID, attachmentKey, annotationKey) {
	return `${libraryID}:${attachmentKey}:${annotationKey}`;
}

function syncOpenNoteAnnotations(win, st) {
	const pane = win.ZoteroPane.itemPane;
	const note = !pane?.collapsed && pane?.mode === "note"
		? libraryElement(win, "zotero-note-editor")?.item : null;
	const html = note?.isNote() && !note.deleted ? note.getNote() : "";
	if (st.openNoteAnnotationsHTML === html) return;
	st.openNoteAnnotationsHTML = html;
	st.openNoteAnnotations.clear();
	if (html) {
		const { references } = noteAnnotationReferences(win.DOMParser, html);
		for (const { attachmentURI, annotationKey } of references.values()) {
			if (!attachmentURI) continue;
			try {
				const attachment = Zotero.URI.getURIItemLibraryKey(attachmentURI);
				if (attachment) {
					st.openNoteAnnotations.add(annotationReferenceID(attachment.libraryID, attachment.key, annotationKey));
				}
			}
			catch (error) {
				Zotero.debug("[Trama] Could not resolve note annotation reference: " + error);
			}
		}
	}
	for (const card of annotationCards(st)) {
		card._gnv.noteCorner.hidden = !st.openNoteAnnotations.has(card._gnv.referenceID);
	}
}

function syncAnnotationSelection(st) {
	let n = 0;
	for (const c of annotationCards(st)) {
		const on = st.selAnn.has(c._gnv.ann.key);
		c.classList.toggle("gnv-selected", on);
		if (on) n++;
	}
	if (st.selInfoEl) st.selInfoEl.textContent = n ? `${n} ${s("selected")}` : "";
}

function bindAnnotationMarquee(win, st) {
	const grid = st.otherGrid;
	let gesture;
	const finish = (restore = false) => {
		if (!gesture) return false;
		const { id, box, previous } = gesture;
		gesture = null;
		box?.remove();
		if (grid.hasPointerCapture(id)) grid.releasePointerCapture(id);
		if (restore && box) {
			st.selAnn = previous;
			syncAnnotationSelection(st);
		}
		return Boolean(box);
	};
	const update = () => {
		const { x, y, startX, startY, scrollX, scrollY, additive, previous } = gesture;
		const anchorX = startX + scrollX - grid.scrollLeft;
		const anchorY = startY + scrollY - grid.scrollTop;
		const bounds = grid.getBoundingClientRect();
		const left = Math.max(bounds.left, Math.min(anchorX, x));
		const top = Math.max(bounds.top, Math.min(anchorY, y));
		const right = Math.min(bounds.left + grid.clientWidth, Math.max(anchorX, x));
		const bottom = Math.min(bounds.top + grid.clientHeight, Math.max(anchorY, y));
		const selected = new Set(additive ? previous : []);
		if (left < right && top < bottom) {
			for (const card of annotationCards(st)) {
				const rect = card.getBoundingClientRect();
				if (left < rect.right && right > rect.left && top < rect.bottom && bottom > rect.top) {
					selected.add(card._gnv.ann.key);
				}
			}
		}
		Object.assign(gesture.box.style, {
			left: `${left}px`, top: `${top}px`,
			width: `${Math.max(0, right - left)}px`, height: `${Math.max(0, bottom - top)}px`,
		});
		st.selAnn = selected;
		syncAnnotationSelection(st);
	};
	grid.addEventListener("pointerdown", event => {
		if (gesture || !st.active || st.tab !== "annotations" || event.button !== 0 || event.pointerType !== "mouse"
			|| (event.target !== grid && !event.target.matches?.(".gnv-kanban-body, .gnv-kanban-column"))) return;
		const bounds = grid.getBoundingClientRect();
		if (event.clientX >= bounds.left + grid.clientWidth || event.clientY >= bounds.top + grid.clientHeight) return;
		gesture = {
			id: event.pointerId, startX: event.clientX, startY: event.clientY,
			scrollX: grid.scrollLeft, scrollY: grid.scrollTop,
			additive: event.shiftKey || event.ctrlKey || event.metaKey, previous: new Set(st.selAnn),
		};
		grid.setPointerCapture(event.pointerId);
		event.preventDefault();
	});
	grid.addEventListener("pointermove", event => {
		if (gesture?.id !== event.pointerId) return;
		if (!gesture.box) {
			if (Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) < 4) return;
			cancelCardPreview(win, st);
			gesture.box = h(win.document, "div", { class: "gnv-annotation-marquee", "aria-hidden": "true" });
			st.overlay.append(gesture.box);
		}
		gesture.x = event.clientX;
		gesture.y = event.clientY;
		update();
	});
	grid.addEventListener("scroll", () => { if (gesture?.box) update(); });
	grid.addEventListener("pointerup", event => {
		if (gesture?.id !== event.pointerId) return;
		if (gesture.box) {
			gesture.x = event.clientX;
			gesture.y = event.clientY;
			update();
			st.selAnchor = null;
		}
		finish();
	});
	for (const type of ["pointercancel", "lostpointercapture"]) {
		grid.addEventListener(type, event => { if (gesture?.id === event.pointerId) finish(true); });
	}
	return finish;
}

function onAnnotationClick(st, card, ev) {
	st.currentAnnCard = card;
	const key = card._gnv.ann.key;
	if (ev.shiftKey && st.selAnchor) {
		const cards = annotationCards(st);
		const a = cards.findIndex(c => c._gnv.ann.key === st.selAnchor);
		const b = cards.indexOf(card);
		if (a >= 0 && b >= 0) {
			if (!(ev.ctrlKey || ev.metaKey)) st.selAnn.clear();
			for (let i = Math.min(a, b); i <= Math.max(a, b); i++) st.selAnn.add(cards[i]._gnv.ann.key);
		}
	}
	else if (ev.ctrlKey || ev.metaKey) {
		if (st.selAnn.has(key)) st.selAnn.delete(key); else st.selAnn.add(key);
		st.selAnchor = key;
	}
	else {
		st.selAnn.clear();
		st.selAnn.add(key);
		st.selAnchor = key;
	}
	syncAnnotationSelection(st);
}

// Same JSON the reader hands to the note editor (see Zotero.Reader._getAnnotation).
// Must be synchronous: dataTransfer can only be filled during dragstart.
function annotationDragJSON(ann, att) {
	const json = Zotero.Annotations.toJSONSync(ann);
	json.id = ann.key;
	delete json.key;
	for (const k in json) json[k] = json[k] || "";
	json.tags = json.tags || [];
	json.color = ann.annotationColor || json.color;
	json.attachmentItemID = att.id;
	return json;
}

function onAnnotationDragStart(win, st, card, ev) {
	st.annotationDragData = null;
	const key = card._gnv.ann.key;
	if (!st.selAnn.has(key)) {
		st.selAnn.clear();
		st.selAnn.add(key);
		st.selAnchor = key;
		syncAnnotationSelection(st);
	}
	// Display order (= reading order within each paper)
	const cards = annotationCards(st).filter(c => st.selAnn.has(c._gnv.ann.key));
	const payload = [];
	for (const c of cards) {
		try { payload.push(annotationDragJSON(c._gnv.ann, c._gnv.att)); }
		catch (e) { Zotero.logError(e); }
	}
	if (!payload.length) { ev.preventDefault(); return; }

	const dt = ev.dataTransfer;
	if (!dt) return;
	dt.setData(
		"application/x-gnv-annotation-id",
		String(card._gnv.ann.id)
	);

	dt.setData(
		"application/x-gnv-current-color",
		card._gnv.ann.annotationColor || "#ffd400"
	);
	dt.effectAllowed = "copy";
	const annotationData = JSON.stringify(payload);
	dt.setData("zotero/annotation", annotationData);
	// Gecko can hide custom data types from the note editor iframe.
	st.annotationDragData = annotationData;
	// Fallback for drops outside Zotero's note editor
	dt.setData(
		"text/plain",
		cards
			.map(card =>
				annotationExportText(
					card._gnv.ann,
					card._gnv.parent
				)
			)
			.join("\n\n")
	);

	if (cards.length > 1) {
		const doc = win.document;
		const ghost = h(doc, "div", { class: "gnv-drag-ghost" }, `${cards.length} ${s("dragLabel")}`);
		doc.documentElement.appendChild(ghost);
		dt.setDragImage(ghost, 12, 12);
		win.setTimeout(() => ghost.remove(), 0);
	}
	for (const c of cards) c.classList.add("gnv-dragging");
}

function onAnnotationDragEnd(st) {
	st.annotationDragData = null;
	for (const c of st.otherGrid.querySelectorAll(".gnv-dragging")) c.classList.remove("gnv-dragging");
}


// Shows in the item pane the most recently modified note of the annotated paper, or the paper itself if it has no notes.
function showAnnotationSource(win, st, parent) {
	if (!parent) return;
	const note = parent.getNotes()
		.map(id => Zotero.Items.get(id))
		.filter(Boolean)
		.sort((a, b) => (b.dateModified || "").localeCompare(a.dateModified || ""))[0];
	st.noteSelection = st.noteSelection
		.then(() => showInItemPane(win, note || parent))
		.catch(e => Zotero.logError(e));
}


async function setAnnotationColor(win, annotation, color) {
	if (annotation.annotationColor === color) return;
	annotation.annotationColor = color;
	await annotation.saveTx();
	scheduleRender(win, 50);
}

function annotationCard(win, { ann, att, parent }) {
	const doc = win.document;
	const st = G.windows.get(win);
	const color = ann.annotationColor || "#ffd400";
	const page = ann.annotationPageLabel;
	const type = ann.annotationType;
	const paperTitle = parent ? (parent.getDisplayTitle() || s("untitled")) : s("untitled");

	// Plain text; the annotation colour is shown as the card's frame (see style.css).
	let textEl = null;
	if (ann.annotationText) {
		textEl = h(doc, "div", { class: "gnv-snippet gnv-annot-text", style: "-webkit-line-clamp:6" }, ann.annotationText);
	}
	else if (type === "image") {
		textEl = h(doc, "div", { class: "gnv-snippet" }, (String(Zotero.locale || "en").startsWith("it") ? "▣ Immagine" : "▣ Image"));
	}

	const card = h(doc, "div", {
		class: "gnv-card gnv-annot" + (st.selAnn.has(ann.key) ? " gnv-selected" : ""),
		style: `--gnv-color:${color}`,
		draggable: "true",
	},
		h(doc, "div", { class: "gnv-body" },
			h(doc, "div", { class: "gnv-annot-header" },
				icon(doc, "journal"),
				h(doc, "span", { class: "gnv-annot-title", title: paperTitle }, paperTitle)),
			textEl,
			ann.annotationComment && h(doc, "div", { class: "gnv-comment" }, ann.annotationComment),
			page && h(doc, "div", { class: "gnv-meta" },
				h(doc, "span", { class: "gnv-page" }, `${s("page")} ${page}`))));

	const eyeBtn = h(doc, "button", { type: "button", class: "gnv-annot-eye", title: s("preview"), draggable: "false" }, icon(doc, "eye"));
	eyeBtn.addEventListener("click", (ev) => {
		ev.stopPropagation();
		cancelCardPreview(win, st);
		st.currentAnnCard = card;
		openAnnotationQuickLook(win, st, card);
	});
	eyeBtn.addEventListener("dblclick", (ev) => ev.stopPropagation());
	card.append(eyeBtn);
	if (ann.isEditable()) {
		const colorButton = h(doc, "button", {
			type: "button", class: "gnv-annot-eye gnv-annotation-color-btn", draggable: "false",
			title: s("changeAnnotationColor"), "aria-label": s("changeAnnotationColor"),
			"aria-expanded": "false",
			onclick: event => {
				event.stopPropagation();
				if (event.detail > 1) return;
				toggleColorPalette(win, st, card, {
					current: ann.annotationColor,
					colors: TramaSettings.baseColors(),
					onSelect: color => setAnnotationColor(win, ann, color),
					button: colorButton,
				});
			},
			ondblclick: event => event.stopPropagation(),
		});
		card.append(colorButton);
	}

	const referenceID = annotationReferenceID(att?.libraryID, att?.key, ann.key);
	const label = TramaSettings.italian() ? "Già presente nella nota aperta" : "Already in the open note";
	const noteCorner = h(doc, "span", { class: "gnv-note-corner", title: label, role: "img", "aria-label": label });
	noteCorner.hidden = !st.openNoteAnnotations.has(referenceID);
	card.append(noteCorner);
	card._gnv = { ann, att, parent, referenceID, noteCorner };
	bindCardPreview(win, st, card, "annotations",
		() => openAnnotationQuickLook(win, st, card),
		() => showAnnotationSource(win, st, parent),
		event => onAnnotationClick(st, card, event));
	card.addEventListener("dblclick", (ev) => {
		ev.preventDefault();
		// Wait for the item pane selection, so that it cannot interfere with opening the PDF.
		st.noteSelection
			.then(() => openAnnotation(att, ann))
			.catch(e => Zotero.logError(e));
	});

	card.addEventListener("dragstart", (ev) => onAnnotationDragStart(win, st, card, ev));
	card.addEventListener("dragend", () => onAnnotationDragEnd(st));
	return card;
}

/* ---------- annotation export ---------- */
function annotationExportText(ann, parent) {
	const prefs = G.settings.copy;
	const text = ann.annotationText || ann.text || "";
	const comment = ann.annotationComment || ann.comment || "";
	const page = ann.annotationPageLabel || ann.pageLabel || "";
	const reference = [];
	if (prefs.citation) {
		reference.push(parent?.firstCreator || "Autore sconosciuto");
		let year;
		try { year = parent?.getField("date")?.match(/\d{4}/)?.[0]; } catch (_) { }
		if (year) reference.push(year);
	}
	if (prefs.page && page) reference.push(`p. ${page}`);

	const lines = [];
	if (prefs.text) lines.push(`"${text}"`);
	if (prefs.comment && comment) lines.push(`– ${comment}`);
	if (reference.length) lines.push(`[${reference.join(", ")}]`);
	const color = ann.annotationColor || ann.color;
	if (prefs.color && color) lines.push(annotationColorLabel(null, color));
	return lines.join("\n");
}

function openAnnotationQuickLook(win, st, card = st.currentAnnCard) {
	if (!card || !card._gnv || !st?.previewOverlay) return;

	const { ann, parent } = card._gnv;
	const title = parent?.getDisplayTitle?.() || s("untitled");
	const author = parent?.firstCreator || "";
	const year = parent ? itemYear(parent) : "";
	const authorLine = author && year ? `${author} (${year})` : (author || year);
	const text = ann.annotationText || "";
	const comment = ann.annotationComment || "";
	const page = ann.annotationPageLabel || "";

	const doc = win.document;
	const copyText = annotationExportText(ann, parent);
	const copyButton = copyText && h(doc, "button", {
		type: "button",
		class: "gnv-copy-annotation",
		onclick: event => {
			const button = event.currentTarget;
			Zotero.Utilities.Internal.copyTextToClipboard(copyText);
			button.textContent = s("copiedAnnotation");
		},
	}, s("copyAnnotation"));
	st.previewOverlay.replaceChildren(
		h(doc, "div", { class: "gnv-preview-dialog" },
			h(doc, "div", { class: "gnv-preview-label" }, s("annotations")),
			h(doc, "div", { class: "gnv-preview-paper" }, previewTitle(doc, title)),
			authorLine && h(doc, "div", { class: "gnv-preview-author" }, authorLine),
			text && h(doc, "div", { class: "gnv-preview-text" }, text),
			comment && h(doc, "div", {
				class: "gnv-preview-comment",
				style: `--gnv-color:${ann.annotationColor || "#ffd400"}`,
			}, comment),
			page && h(doc, "div", { class: "gnv-preview-page" }, `${s("page")} ${page}`),
			copyButton
		)
	);

	st.previewOverlay.classList.remove("gnv-preview-hidden");
}

function closeAnnotationQuickLook(st) {

	if (!st.previewOverlay) return;

	st.previewOverlay.classList.add(
		"gnv-preview-hidden"
	);

	st.previewOverlay.replaceChildren();
}


/* ---------- annotation filters ---------- */
function annotationColorLabel(_win, hex) {
	const color = (hex || "").toLowerCase();
	return G?.settings.colors.labels[color] || TramaSettings.originalLabel(color)
		|| (TramaSettings.italian() ? "Senza colore" : "No color");
}

// The Zotero reader exposes hooks for observing its UI, while its existing
// color choices belong to Zotero. Update their labels without replacing them.
const READER_COLOR_CHOICES = ".context-menu button.row.basic, .selection-popup button.color-button";
const READER_COLOR_EVENTS = ["renderToolbar", "renderTextSelectionPopup", "createColorContextMenu", "createAnnotationContextMenu"];

function watchReaderColorLabels({ reader, doc: eventDoc }) {
	const doc = reader?._iframeWindow?.document || eventDoc;
	if (!G || !doc?.defaultView || !doc.body) return;
	const watching = G.readerColorLabels.get(doc);
	if (watching) {
		watching.refresh();
		return;
	}
	const state = G;
	const originals = new WeakMap();
	const refresh = (labels = state.settings.colors.labels) => {
		for (const button of doc.querySelectorAll(READER_COLOR_CHOICES)) {
			const color = button.querySelector("svg path[fill]")?.getAttribute("fill")?.toLowerCase();
			const label = typeof labels[color] === "string" ? labels[color].trim() : "";
			const text = button.matches(".context-menu button")
				? [...button.childNodes].find(node => node.nodeType === 3 && node.data.trim()) : null;
			const target = text || button;
			const current = text ? text.data : button.getAttribute("title");
			if (!current) continue;
			const last = originals.get(target);
			const original = last?.applied === current ? last.original : current;
			const next = label || original;
			if (next === current) continue;
			if (text) text.data = next;
			else button.setAttribute("title", next);
			if (label) originals.set(target, { original, applied: next });
			else originals.delete(target);
		}
	};
	const refreshHoveredColor = event => {
		if (event.target.closest?.(READER_COLOR_CHOICES)) refresh();
	};
	const observer = new doc.defaultView.MutationObserver(() => refresh());
	const cleanup = () => {
		observer.disconnect();
		doc.removeEventListener("pointerover", refreshHoveredColor, true);
		refresh({});
		doc.defaultView?.removeEventListener("pagehide", cleanup);
		state.readerColorLabels.delete(doc);
	};
	const update = () => {
		observer.disconnect();
		const labels = state.settings.colors.labels;
		refresh(labels);
		if (TramaSettings.baseColors().some(color => typeof labels[color] === "string" && labels[color].trim())) {
			observer.observe(doc.body, { childList: true, subtree: true, characterData: true,
				attributes: true, attributeFilter: ["fill", "title"] });
		}
	};
	doc.addEventListener("pointerover", refreshHoveredColor, true);
	doc.defaultView.addEventListener("pagehide", cleanup, { once: true });
	state.readerColorLabels.set(doc, { refresh, update, cleanup });
	update();
}

/* ---------- citations in the reader ---------- */

function citationDOI(value) {
	const doi = Zotero.Utilities.cleanDOI(typeof value === "string" ? value : "");
	return doi ? doi.toLowerCase() : "";
}

function citationText(value) {
	return String(value || "").replace(/<[^>]*>/g, " ").normalize("NFKD")
		.toLowerCase().replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function citationKey(title, author, year) {
	const normalizedTitle = citationText(title);
	const surname = citationText(String(author || "").split(",")[0]);
	return normalizedTitle && surname && /^\d{4}$/.test(year)
		? JSON.stringify([normalizedTitle, surname, year]) : "";
}

function citationIndex(state, libraryID, win) {
	const indexes = state.citationIndexes;
	if (!indexes.has(libraryID)) {
		const pending = Zotero.Items.getAll(libraryID, true, false).then(async items => {
			const byDOI = new Map(), byMetadata = new Map();
			const add = (map, key, item) => {
				if (!key) return;
				if (!map.has(key)) map.set(key, []);
				map.get(key).push(item);
			};
			for (let i = 0; i < items.length; i++) {
				if (i && i % 200 === 0) {
					await new Promise(resolve => win.requestIdleCallback(resolve, { timeout: 1000 }));
					if (G !== state) return { byDOI, byMetadata };
				}
				const item = items[i];
				if (!item.isRegularItem() || item.deleted) continue;
				add(byDOI, citationDOI(item.getField("DOI")), item);
				add(byMetadata, citationKey(item.getField("title"), item.getCreators()[0]?.lastName, itemYear(item)), item);
			}
			return { byDOI, byMetadata };
		}).catch(error => {
			if (indexes.get(libraryID) === pending) indexes.delete(libraryID);
			throw error;
		});
		indexes.set(libraryID, pending);
	}
	return indexes.get(libraryID);
}

function matchLibraryCitations(source, references, { byDOI, byMetadata }) {
	const matches = [];
	const seen = new Set();
	for (const reference of references) {
		const doi = citationDOI(reference.DOI);
		const key = citationKey(reference["article-title"] || reference["volume-title"], reference.author, reference.year);
		const candidates = (doi ? byDOI.get(doi) : byMetadata.get(key)) || [];
		const eligible = candidates.filter(item => item.id !== source.id && !item.deleted);
		// Prefer a linked duplicate for DOI matches. An ambiguous metadata match is omitted.
		const match = doi
			? eligible.find(item => hasCitationRelation(source, item)) || eligible[0]
			: eligible.length === 1 ? eligible[0] : null;
		if (match && !seen.has(match.id)) {
			seen.add(match.id);
			matches.push(match);
		}
	}
	const collator = Zotero.getLocaleCollation();
	const ordered = matches.map(item => ({
		item,
		author: item.getCreators()[0]?.lastName || item.firstCreator || "",
		year: itemYear(item),
		title: Zotero.Items.getSortTitle(item.getDisplayTitle()),
	}));
	ordered.sort((a, b) => Number(!a.author) - Number(!b.author)
		|| collator.compareString(1, a.author, b.author)
		|| collator.compareString(1, a.year, b.year)
		|| collator.compareString(1, a.title, b.title));
	return ordered.map(({ item }) => item);
}

function hasCitationRelation(source, item) {
	return source.relatedItems.includes(item.key) && item.relatedItems.includes(source.key);
}

function getCitationBibliography(state, doi) {
	const cache = state.citationBibliographies;
	if (cache.has(doi)) return cache.get(doi);
	const pending = state.citationRequests.then(async () => {
		if (G !== state) return null;
		const url = "https://api.crossref.org/works/" + encodeURIComponent(doi);
		const response = await Zotero.HTTP.request("GET", url, {
			responseType: "json", timeout: 12000, successCodes: [200, 404],
		});
		if (response.status === 404) return null;
		const work = response.response?.message;
		if (!work) throw new Error("Missing Crossref work");
		if (!Array.isArray(work.reference) || !work.reference.length) return null;
		const count = Number(work["reference-count"]) || 0;
		return { references: work.reference.filter(ref => ref && typeof ref === "object"),
			total: Math.max(count, work.reference.length) };
	}).catch(error => {
		if (cache.get(doi) === pending) cache.delete(doi);
		throw error;
	});
	state.citationRequests = pending.catch(() => {});
	cache.set(doi, pending);
	if (cache.size > 200) cache.delete(cache.keys().next().value);
	return pending;
}

function scheduleReaderCitations(reader, win, load, onError) {
	let timer, idle, cancelled = false;
	let attempts = 0;
	const waitForPage = () => {
		const viewer = reader._internalReader?._primaryView?._iframeWindow?.PDFViewerApplication?.pdfViewer;
		const firstPage = viewer?.onePageRendered;
		if (!firstPage) {
			if (++attempts < 300) timer = win.setTimeout(waitForPage, 100);
			return;
		}
		Promise.resolve(firstPage).then(() => {
			if (cancelled) return;
			idle = win.requestIdleCallback(() => {
				if (!cancelled) load();
			}, { timeout: 2000 });
		}).catch(error => { if (!cancelled) onError(error); });
	};
	// The toolbar hook runs during reader initialization.
	timer = win.setTimeout(waitForPage, 0);
	return () => {
		cancelled = true;
		win.clearTimeout(timer);
		if (idle != null) win.cancelIdleCallback(idle);
	};
}

function mountReaderCitations({ reader, append }) {
	const state = G;
	const doc = reader?._iframeWindow?.document;
	const attachment = reader && Zotero.Items.get(reader.itemID);
	if (!state || !doc?.body || !attachment?.isPDFAttachment()) return;
	const existing = state.readerCitations.get(doc);
	if (existing) {
		existing.mount(append);
		return;
	}

	const title = s("citations");
	const badge = h(doc, "span", { class: "gnv-citations-badge", "aria-hidden": "true" }, "…");
	const button = h(doc, "button", { class: "toolbar-button gnv-citations-toggle", type: "button",
		title, "aria-label": title, "aria-expanded": "false", "aria-controls": "gnv-reader-citations",
		style: "width:auto;min-width:42px;padding-inline:5px;white-space:nowrap;gap:4px" },
		h(doc, "span", { "aria-hidden": "true" }, "▤"), badge);
	const heading = h(doc, "strong", {}, title);
	const status = h(doc, "div", { class: "gnv-citations-status", role: "status" });
	const feedback = h(doc, "div", { class: "gnv-citations-feedback", role: "status", hidden: "" });
	const includeInCollection = h(doc, "input", { type: "checkbox" });
	const collectionName = h(doc, "span");
	const collectionOption = h(doc, "label", { class: "gnv-citations-collection", hidden: "" },
		includeInCollection, collectionName);
	let workCollection = null;
	const list = h(doc, "ul", { class: "gnv-citations-list" });
	const closeButton = h(doc, "button", { type: "button", class: "gnv-citations-close",
		title: s("citationsClose"), "aria-label": s("citationsClose") }, "×");
	const panel = h(doc, "section", { id: "gnv-reader-citations", "aria-label": title, popover: "auto" },
		h(doc, "header", {}, h(doc, "div", {}, heading, status), closeButton), collectionOption, feedback, list);
	const sheetURL = state.rootURI + "reader-citations.css";
	const windowUtils = doc.defaultView.windowUtils;
	windowUtils.loadSheetUsingURIString(sheetURL, windowUtils.AUTHOR_SHEET);
	doc.body.append(panel);
	let revision = 0;
	let cancelPrefetch;
	const isCurrent = () => G === state && state.readerCitations.get(doc)?.mount === mount;
	const sourceItem = () => Zotero.Items.get(attachment.parentID);
	const updateCollectionOption = () => {
		const pane = reader._window?.ZoteroPane || Zotero.getMainWindow()?.ZoteroPane;
		const selected = pane?.collectionsView ? pane.getSelectedCollections() : [];
		const collection = selected.length === 1 ? selected[0] : null;
		const eligible = collection && collection.libraryID === sourceItem()?.libraryID
			&& !collection.deleted && collection.isEditable();
		if (!eligible || workCollection?.id !== collection.id) includeInCollection.checked = false;
		workCollection = eligible ? collection : null;
		collectionOption.hidden = !workCollection;
		collectionName.textContent = workCollection ? s("citationsCollection").replace("{name}", () => workCollection.name) : "";
	};
	const showStatus = message => {
		status.textContent = message;
		button.title = title + " · " + message;
		button.setAttribute("aria-label", button.title);
	};
	const showFeedback = message => {
		feedback.textContent = message;
		feedback.hidden = !message;
	};

	const renderRow = (source, item) => {
		const open = h(doc, "button", { type: "button", class: "gnv-citations-reference",
			onclick: async () => {
				try {
					const pdf = await findAvailablePDF(item);
					if (pdf) await Zotero.Reader.open(pdf.id);
					else await Zotero.getMainWindow()?.ZoteroPane.selectItem(item.id);
				}
				catch (error) {
					Zotero.logError(error);
					if (isCurrent()) showFeedback(s("citationsOpenFailed"));
				}
			},
		}, h(doc, "span", { class: "gnv-citations-title" }, item.getDisplayTitle()),
		h(doc, "small", {}, [item.firstCreator, itemYear(item)].filter(Boolean).join(" · ")));
		const add = h(doc, "button", { type: "button", class: "gnv-citations-add" });
		const refresh = () => {
			const linked = hasCitationRelation(source, item);
			add.textContent = linked ? "✓" : "+";
			add.classList.toggle("gnv-citations-linked", linked);
			add.disabled = linked || !source.isEditable() || !item.isEditable() || source.deleted || item.deleted;
			add.title = linked ? s("citationsLinked") : add.disabled ? s("citationsReadOnly") : s("citationsAdd");
			add.setAttribute("aria-label", add.title + " · " + item.getDisplayTitle());
		};
		add.addEventListener("click", async () => {
			showFeedback("");
			add.disabled = true;
			try {
				const collection = includeInCollection.checked ? workCollection : null;
				await relateItems(source, item, collection);
				if (!hasCitationRelation(source, item)) throw new Error("Missing citation relation after save");
				if (isCurrent()) showFeedback(collection
					? s("citationsAddedToCollection").replace("{name}", () => collection.name)
					: s("citationsAdded"));
				await refreshRelatedSections([source.id, item.id]);
			}
			catch (error) {
				Zotero.logError(error);
				if (isCurrent()) showFeedback(s("citationsLinkFailed"));
			}
			finally { if (isCurrent()) refresh(); }
		});
		refresh();
		return h(doc, "li", {}, open, add);
	};

	const load = async () => {
		cancelPrefetch?.();
		cancelPrefetch = null;
		const token = ++revision;
		const current = () => isCurrent() && revision === token;
		const source = sourceItem();
		const doi = citationDOI(source?.getField("DOI"));
		showFeedback("");
		if (!doi) {
			list.replaceChildren();
			badge.textContent = "–";
			showStatus(s("citationsNoDOI"));
			return;
		}
		if (!status.textContent) showStatus(s("citationsLoading"));
		try {
			const bibliography = await getCitationBibliography(state, doi);
			if (!current()) return;
			if (!bibliography) {
				badge.textContent = "–";
				list.replaceChildren();
				showStatus(s("citationsUnavailable"));
				return;
			}
			const index = await citationIndex(state, source.libraryID, Zotero.getMainWindow() || doc.defaultView);
			if (!current()) return;
			const matches = matchLibraryCitations(source, bibliography.references, index);
			badge.textContent = matches.length;
			showStatus(s("citationsCount").replace("{found}", matches.length).replace("{total}", bibliography.total));
			list.replaceChildren(...matches.map(item => renderRow(source, item)));
		}
		catch (error) {
			if (!current()) return;
			Zotero.logError(error);
			badge.textContent = "!";
			list.replaceChildren();
			showStatus(s("citationsFailed"));
			status.append(" ", h(doc, "button", { type: "button", onclick: load }, s("citationsRetry")));
		}
	};
	const close = () => {
		panel.hidePopover();
		button.focus();
	};
	button.setAttribute("popovertarget", panel.id);
	button.addEventListener("click", event => {
		event.preventDefault();
		event.stopPropagation();
		if (panel.matches(":popover-open")) return close();
		const bounds = button.getBoundingClientRect();
		const right = Math.max(8, doc.defaultView.innerWidth - bounds.right);
		panel.style.inset = `${bounds.bottom + 5}px ${right}px auto auto`;
		panel.style.maxHeight = `min(520px, calc(100vh - ${bounds.bottom + 13}px))`;
		panel.style.maxWidth = `calc(100vw - ${right + 8}px)`;
		updateCollectionOption();
		panel.showPopover();
		panel.scrollTop = 0;
		load();
	});
	panel.addEventListener("toggle", () =>
		button.setAttribute("aria-expanded", String(panel.matches(":popover-open"))));
	closeButton.addEventListener("click", close);
	panel.addEventListener("keydown", event => {
		if (event.key !== "Escape") return;
		event.stopPropagation();
		close();
	});
	function mount(appendToToolbar) {
		if (button.isConnected) return;
		if (appendToToolbar) appendToToolbar(button);
		else doc.querySelector(".toolbar .custom-sections, .toolbar .end")?.append(button);
	}
	const cleanup = () => {
		cancelPrefetch?.();
		state.readerCitations.delete(doc);
		doc.defaultView?.removeEventListener("pagehide", cleanup);
		button.remove();
		panel.remove();
		windowUtils.removeSheetUsingURIString(sheetURL, windowUtils.AUTHOR_SHEET);
	};
	state.readerCitations.set(doc, { mount, cleanup });
	doc.defaultView.addEventListener("pagehide", cleanup, { once: true });
	mount(append);
	showStatus(s("citationsLoading"));
	cancelPrefetch = scheduleReaderCitations(reader, doc.defaultView, load, error => Zotero.logError(error));
}

function saveFilters(st, tab) {
	if (!G.settings.navigation.filters) return;
	const key = TramaSettings.prefix + "filters";
	const filters = TramaSettings.readJSON(key, {});
	const keys = tab === "reading" ? ["hiddenReadingStates", "hideStandaloneNotes"]
		: tab === "notes" ? ["noteScope", "noteColor"] : ["annColor", "annPaper"];
	for (const name of keys) filters[name] = st[name];
	Zotero.Prefs.set(key, JSON.stringify(filters));
}

function initialFilters(settings) {
	const saved = settings.navigation.filters ? TramaSettings.readJSON(TramaSettings.prefix + "filters", {}) : {};
	return {
		annColor: typeof saved.annColor === "string" ? saved.annColor : "",
		annPaper: typeof saved.annPaper === "string" ? saved.annPaper : "",
		noteScope: ["all", "literature", "permanent"].includes(saved.noteScope) ? saved.noteScope : "all",
		noteColor: typeof saved.noteColor === "string" ? saved.noteColor : "",
		hideStandaloneNotes: saved.hideStandaloneNotes === true,
		hiddenReadingStates: Array.isArray(saved.hiddenReadingStates)
			? [...new Set(saved.hiddenReadingStates.filter(state => Object.hasOwn(TramaSettings.readingStates, state)))]
			: [],
	};
}

function matchesItemsSearch(item, terms) {
	if (!terms.length) return true;
	const fields = [item.getDisplayTitle(), ...item.getTags().map(({ tag }) => tag)];
	if (item.isRegularItem()) {
		for (const creator of item.getCreators()) fields.push(creator.firstName, creator.lastName);
		for (const field of ["date", "publicationTitle", "DOI", "ISBN", "ISSN", "abstractNote", "extra", "url"]) {
			fields.push(item.getField(field));
		}
	}
	const text = cleanInlineText(fields.filter(Boolean).join(" ")).toLowerCase();
	return terms.every(term => text.includes(term));
}

function filterGalleryItems(items, hiddenStates, stateTags, hideStandaloneNotes) {
	if (!hiddenStates.length && !hideStandaloneNotes) return items;
	const hidden = new Set(hiddenStates);
	return items.filter(item => {
		if (item.isNote()) return !hideStandaloneNotes;
		if (!hidden.size || !item.isRegularItem()) return true;
		const tags = new Set(item.getTags().map(({ tag }) => tag));
		return !hidden.has(getReadingState(tags, stateTags));
	});
}

const ITEM_SORT_FIELDS = {
	year: item => {
		if (!item.isRegularItem()) return null;
		const year = itemYear(item);
		return /^\d{4}$/.test(year) ? Number(year) : null;
	},
	author: item => {
		if (!item.isRegularItem()) return "";
		const creator = item.getCreators()[0];
		return creator?.lastName?.trim() || creator?.firstName?.trim() || "";
	},
	journal: item => item.isRegularItem() ? String(item.getField("publicationTitle") || "").trim() : "",
	lastRead: item => {
		if (!item.isRegularItem() && !item.isAttachment()) return null;
		if (typeof item.getItemLastRead === "function") return item.getItemLastRead();
		if (item.isAttachment()) return item.attachmentLastRead;
		return Math.max(0, ...item.getAttachments(false).map(id => Zotero.Items.get(id)?.attachmentLastRead || 0));
	},
	dateAdded: item => item.dateAdded || "",
};

function itemSortCriterion(key, direction) {
	return { key, direction: direction ?? (["year", "lastRead", "dateAdded"].includes(key) ? "desc" : "asc") };
}

function readItemSortOrder() {
	const stored = TramaSettings.readJSON(TramaSettings.prefix + "itemsSort", []);
	const criteria = new Map();
	if (Array.isArray(stored)) {
		for (const entry of stored) {
			const key = typeof entry === "string" ? entry : entry?.key;
			if (typeof key !== "string" || !Object.hasOwn(ITEM_SORT_FIELDS, key) || criteria.has(key)) continue;
			const direction = entry?.direction;
			criteria.set(key, itemSortCriterion(key, direction === "asc" || direction === "desc" ? direction : undefined));
		}
	}
	return [...criteria.values()];
}

function sortGalleryItems(items, order) {
	if (!order.length) return items;
	const collator = new Intl.Collator(Zotero.locale || "en", { sensitivity: "base", numeric: true });
	const keyed = items.map(item => ({ item, values: order.map(({ key }) => ITEM_SORT_FIELDS[key](item)) }));
	keyed.sort((a, b) => {
		for (const [index, { key, direction }] of order.entries()) {
			const left = a.values[index];
			const right = b.values[index];
			if (!left || !right) {
				if (Boolean(left) !== Boolean(right)) return left ? -1 : 1;
				continue;
			}
			const result = typeof left === "number" ? left - right : collator.compare(left, right);
			if (result) return direction === "desc" ? -result : result;
		}
		return 0;
	});
	return keyed.map(({ item }) => item);
}

function makeItemsSortControls(win, st) {
	const doc = win.document;
	const labels = { year: s("itemsSortYear"), author: s("itemsSortAuthor"), journal: s("itemsSortJournal"),
		lastRead: s("itemsSortLastRead"), dateAdded: s("itemsSortDateAdded") };
	const summary = h(doc, "summary");
	const panel = h(doc, "div", { class: "gnv-items-sort-panel", role: "group", "aria-label": s("itemsSort") });
	const details = h(doc, "details", { class: "gnv-items-sort gnv-reading-filter" }, summary, panel);
	let renderedOrder;
	const update = (order, focusKey) => {
		G.itemsSort = order;
		Zotero.Prefs.set(TramaSettings.prefix + "itemsSort", JSON.stringify(order));
		refresh();
		const focus = focusKey && panel.querySelector(`[data-sort-focus="${focusKey}"]:not(:disabled)`);
		(focus || panel.querySelector("select") || summary).focus();
		st.resetScroll = true;
		st.limits.items = CARD_STEP;
		scheduleRender(win, 0);
	};
	const refresh = () => {
		const order = G.itemsSort;
		if (renderedOrder === order) return;
		renderedOrder = order;
		const description = order.map(({ key, direction }) => labels[key] + (direction === "asc" ? " ↑" : " ↓"));
		summary.textContent = description.length ? `${s("itemsSort")} · ${description.join(" · ")}` : s("itemsSort");
		const rows = order.map(({ key, direction }, index) => {
			const identifier = action => `${key}-${action}`;
			const move = (offset, action) => {
				const next = [...order];
				const target = index + offset;
				[next[index], next[target]] = [next[target], next[index]];
				update(next, identifier(action));
			};
			const button = (action, symbol, label, disabled, onclick) => {
				const name = `${label}: ${labels[key]}`;
				return h(doc, "button", { type: "button", title: name, "aria-label": name,
					"data-sort-focus": identifier(action), disabled: disabled ? "" : null, onclick }, symbol);
			};
			return h(doc, "li", { class: "gnv-items-sort-row" },
				h(doc, "span", {}, labels[key]),
				h(doc, "select", {
					"aria-label": labels[key],
					"data-sort-focus": identifier("direction"),
					onchange: event => update(order.map(entry => entry.key === key
						? itemSortCriterion(key, event.target.value) : entry), identifier("direction")),
				}, ["asc", "desc"].map(value => h(doc, "option", {
					value, selected: value === direction ? "" : null,
				}, s(value === "asc" ? "itemsSortAsc" : "itemsSortDesc")))),
				button("up", "↑", s("itemsSortUp"), index === 0, () => move(-1, "up")),
				button("down", "↓", s("itemsSortDown"), index === order.length - 1, () => move(1, "down")),
				button("remove", "×", s("itemsSortRemove"), false,
					() => update(order.filter(entry => entry.key !== key), "add")));
		});
		const available = Object.entries(labels).filter(([key]) => !order.some(entry => entry.key === key));
		const add = available.length ? h(doc, "select", {
			"aria-label": s("itemsSortAdd"),
			"data-sort-focus": "add",
			onchange: event => {
				const key = event.target.value;
				if (key) update([...order, itemSortCriterion(key)], `${key}-direction`);
			},
		}, h(doc, "option", { value: "", disabled: "", selected: "" }, s("itemsSortAdd")),
		available.map(([value, label]) => h(doc, "option", { value }, label))) : null;
		panel.replaceChildren(...[
			rows.length ? h(doc, "ol", {}, rows) : h(doc, "div", {}, s("itemsSortNative")),
			add,
			rows.length ? h(doc, "button", { type: "button", onclick: () => update([], "add") }, s("itemsSortNative")) : null,
		].filter(Boolean));
	};
	st.refreshItemsSort = refresh;
	refresh();
	return details;
}

function makeReadingFilter(win, st) {
	const doc = win.document;
	const summary = h(doc, "summary");
	const boxes = new Map();
	const refresh = () => {
		const count = st.hiddenReadingStates.length + Number(st.hideStandaloneNotes);
		summary.textContent = s("readingFilter") + (count ? ` · ${count} ${s(count === 1 ? "readingHiddenOne" : "readingHidden")}` : "");
		for (const [state, box] of boxes) box.checked = !st.hiddenReadingStates.includes(state);
		standalone.checked = !st.hideStandaloneNotes;
		reset.disabled = !count;
	};
	const apply = () => {
		st.hiddenReadingStates = [...boxes].filter(([, box]) => !box.checked).map(([state]) => state);
		st.hideStandaloneNotes = !standalone.checked;
		refresh();
		saveFilters(st, "reading");
		st.itemsGrid.scrollTop = st.otherGrid.scrollTop = 0;
		render(win).catch(error => Zotero.logError(error));
	};
	const panel = h(doc, "div", { class: "gnv-reading-options", role: "group", "aria-label": s("readingFilter") });
	for (const state of Object.keys(TramaSettings.readingStates)) {
		const box = h(doc, "input", { type: "checkbox", onchange: apply });
		boxes.set(state, box);
		panel.append(h(doc, "label", {}, box, TramaSettings.readingLabel(state)));
	}
	const standalone = h(doc, "input", { type: "checkbox", onchange: apply });
	panel.append(h(doc, "label", {}, standalone, s("standaloneFilter")));
	const reset = h(doc, "button", { type: "button", class: "gnv-filter-reset", onclick: () => {
		for (const box of boxes.values()) box.checked = true;
		standalone.checked = true;
		apply();
		summary.focus();
	} }, s("readingShowAll"));
	panel.append(reset);
	refresh();
	return h(doc, "details", { class: "gnv-reading-filter" }, summary, panel);
}

function getOpenPaperIDs() {
	const attachmentIDs = new Set((Zotero.Reader.getWindowStates?.() || []).map(reader => reader.itemID));
	for (const win of Zotero.getMainWindows()) {
		for (const tab of win.Zotero_Tabs?.getState() || []) {
			if ((tab.type === "reader" || tab.type.startsWith("reader-")) && tab.data?.itemID) {
				attachmentIDs.add(tab.data.itemID);
			}
		}
	}
	const openPapers = new Set();
	for (const id of attachmentIDs) {
		const attachment = Zotero.Items.get(id);
		if (attachment) openPapers.add(attachment.parentID || attachment.id);
	}
	return openPapers;
}

function updateItemReaderBadges(st) {
	if (!st.itemCards.size) return;
	const openPapers = getOpenPaperIDs();
	for (const [id, card] of st.itemCards) {
		const badge = card._gnvReaderBadge;
		if (badge) {
			const hidden = !openPapers.has(id);
			if (badge.hidden !== hidden) badge.hidden = hidden;
		}
	}
}

function updateOpenPaperIndicators(select) {
	if (!select) return;
	const openPapers = getOpenPaperIDs();
	for (const option of select.options) {
		const title = option.dataset.paperTitle;
		if (title === undefined) continue;
		const isOpen = openPapers.has(Number(option.value));
		option.classList.toggle("gnv-paper-open", isOpen);
		const label = isOpen ? `> ${title}` : title;
		if (option.textContent !== label) option.textContent = label;
	}
}

function renderAnnotationFilters(win, st, anns) {
	const doc = win.document;
	const el = st.filtersEl;
	if (!el) return;

	const isIt = String(Zotero.locale || "en").toLowerCase().startsWith("it");

	const colors = [...new Map(
		anns.map(a => {
			const c = (a.ann.annotationColor || "#ffd400").toLowerCase();
			return [c, c];
		})
	).values()];

	const papersMap = new Map();
	for (const a of anns) {
		if (!a.parent) continue;
		const key = String(a.parent.id);
		if (!papersMap.has(key)) {
			papersMap.set(key, a.parent.getDisplayTitle() || s("untitled"));
		}
	}
	const papers = [...papersMap.entries()].sort((a, b) => a[1].localeCompare(b[1]));
	const titleSegments = new Intl.Segmenter(Zotero.locale || "en");
	const paperOptions = papers.map(([id, title]) => {
		const characters = Array.from(titleSegments.segment(title), part => part.segment);
		const truncated = characters.length > 80;
		const label = truncated ? characters.slice(0, 79).join("").trimEnd() + "…" : title;
		return h(doc, "option", {
			value: id,
			"data-paper-title": label,
			title: truncated ? title : null,
			selected: st.annPaper === id ? "selected" : null,
		}, label);
	});

	if (st.annColor && !colors.includes(st.annColor)) st.annColor = "";
	if (st.annPaper && !papersMap.has(st.annPaper)) st.annPaper = "";

	const colorSelect = h(doc, "select", {
		class: "gnv-filter-select",
		onchange: (ev) => {
			st.annColor = ev.target.value;
			saveFilters(st, "annotations");
			render(win);
		},
	},
		h(doc, "option", { value: "" }, isIt ? "Tutti i colori" : "All colors"),
		...colors.map(c => h(doc, "option", {
			value: c,
			selected: st.annColor === c ? "selected" : null,
		}, annotationColorLabel(win, c)))
	);

	const paperSelect = h(doc, "select", {
		class: "gnv-filter-select gnv-paper-select",
		onchange: (ev) => {
			st.annPaper = ev.target.value;
			saveFilters(st, "annotations");
			render(win);
		},
	},
		h(doc, "option", { value: "" }, isIt ? "Tutti i paper" : "All papers"),
		...paperOptions
	);

	const resetBtn = (st.annColor || st.annPaper)
		? h(doc, "button", {
			type: "button",
			class: "gnv-filter-reset",
			onclick: () => {
				st.annColor = "";
				st.annPaper = "";
				saveFilters(st, "annotations");
				render(win);
			},
		}, isIt ? "Pulisci filtri" : "Clear filters")
		: null;

	const viewSelect = h(doc, "select", {
		class: "gnv-filter-select",

		onchange: (ev) => {

			st.viewMode = ev.target.value;

			Zotero.Prefs.set(
				"extensions.gallerynotes.annView",
				st.viewMode
			);

			render(win);
		},
	},

		h(doc, "option", {
			value: "grid",
			selected: st.viewMode === "grid" ? "selected" : null,
		}, "Grid"),

		h(doc, "option", {
			value: "kanban",
			selected: st.viewMode === "kanban" ? "selected" : null,
		}, "Kanban")
	);

	renderFilterSearch(st, "annotations", [viewSelect, colorSelect, paperSelect, resetBtn],
		() => renderAnnotationResults(win, st, anns));
	updateOpenPaperIndicators(paperSelect);
}

function renderFilterSearch(st, tab, controls, renderResults) {
	const items = tab === "items";
	const el = items ? st.itemsFiltersEl : st.filtersEl;
	const doc = el.ownerDocument;
	const annotations = tab === "annotations";
	const isIt = TramaSettings.italian();
	const searchLabel = annotations
		? (isIt ? "Cerca nelle annotazioni" : "Search annotations")
		: items ? (isIt ? "Cerca negli item" : "Search items")
			: (isIt ? "Cerca nelle note" : "Search notes");
	const group = el.querySelector(".gnv-filter-search-group") || h(doc, "div", { class: "gnv-filter-search-group" },
		h(doc, "div", { class: "gnv-filter-search" },
			h(doc, "input", { type: "text", role: "searchbox" }),
			h(doc, "button", { type: "button", hidden: "",
				"aria-label": isIt ? "Cancella ricerca" : "Clear search" }, "×")));
	const search = group.querySelector(".gnv-filter-search");
	if (annotations) {
		if (!group.contains(st.selInfoEl)) search.before(st.selInfoEl);
	}
	else st.selInfoEl.remove();

	const [input, clear] = search.children;
	const query = st.textQueries[tab] || "";
	input.placeholder = searchLabel;
	input.setAttribute("aria-label", searchLabel);
	if (input.value !== query) input.value = query;
	clear.hidden = !input.value;
	const update = () => {
		if (!st.active || st.tab !== tab) return;
		st.textQueries[tab] = input.value;
		clear.hidden = !input.value;
		st.limits[tab] = CARD_STEP;
		(items ? st.itemsGrid : st.otherGrid).scrollTop = 0;
		renderResults();
	};
	input.oninput = update;
	clear.onclick = () => {
		input.value = "";
		update();
		input.focus();
	};
	if (!el.contains(group)) el.append(group);
	// Keep the field mounted so collection refreshes preserve focus and caret.
	const next = controls.filter(Boolean);
	const previous = [...el.children].filter(control => control !== group);
	if (previous.length !== next.length || previous.some((control, index) => control !== next[index])) {
		for (const control of previous) {
			if (!next.includes(control)) control.remove();
		}
		group.before(...next);
	}
}

function filterAnnotations(anns, st) {
	const query = cleanInlineText(st.textQueries.annotations).toLowerCase();
	return anns.filter(({ ann, parent }) => {
		if (st.annColor) {
			const c = (ann.annotationColor || "#ffd400").toLowerCase();
			if (c !== st.annColor) return false;
		}
		if (st.annPaper) {
			if (!parent || String(parent.id) !== st.annPaper) return false;
		}
		return !query || paperTitleMatches(parent, query) || [ann.annotationText, ann.annotationComment]
			.some(text => cleanInlineText(text).toLowerCase().includes(query));
	});
}

function renderAnnotationResults(win, st, anns) {
	st.finishAnnotationMarquee?.(true);
	syncOpenNoteAnnotations(win, st);
	const filtered = filterAnnotations(anns, st);
	const shown = new Set(filtered.map(({ ann }) => ann.key));
	for (const key of st.selAnn) {
		if (!shown.has(key)) st.selAnn.delete(key);
	}
	if (st.viewMode === "kanban") renderAnnotationsKanban(win, st, filtered);
	else renderOther(win, st, filtered, annotationCard, "annotations");
	syncAnnotationSelection(st);
}

/* ---------- rendering ---------- */

// Which collection/search is shown. Zotero 10 has no stable event for this on the
// collections tree, so the gallery polls these cheap values.
function collSig(win) {
	const v = win.ZoteroPane.itemsView;
	const parts = [];
	try { parts.push(v?.collectionTreeRow?.id); } catch (e) { }
	try { parts.push((v?.collectionTreeRows || []).map(r => r.id).join("+")); } catch (e) { }
	try { parts.push(win.ZoteroPane.collectionsView?.selectedTreeRow?.id); } catch (e) { }
	try { parts.push(win.ZoteroPane.getSelectedCollections?.().map(c => c.id).join("+")); } catch (e) { }
	return parts.join("|");
}

// Only top-level rows count: expanding a paper to select one of its notes must not redraw the cards.
function listSig(win) {
	const v = win.ZoteroPane.itemsView;
	const parts = [collSig(win)];
	try {
		const n = v ? v.rowCount : 0;
		for (let i = 0; i < n; i++) {
			const row = v.getRow(i);
			if (row && row.level === 0) parts.push(row.id);
		}
	} catch (e) { }
	return parts.join("|");
}

function collectionReadingSessionKey(win) {
	const rows = win.ZoteroPane.getCollectionTreeRows();
	if (rows.length !== 1) return null;
	const row = rows[0];
	if (row.isCollection()) return `${row.ref.libraryID}:${row.ref.key}`;
	if (row.isLibrary() || row.isGroup()) return `library:${row.ref.libraryID}`;
	return null;
}

function isLibraryTabSelected(win) {
	const tabs = win.Zotero_Tabs;
	return tabs.selectedIsLibrary ?? (tabs.selectedID === "zotero-pane");
}

function libraryElement(win, id, libraryView = win.ZoteroPane?.libraryView) {
	if ("libraryView" in (win.ZoteroPane || {})) return libraryView?.getElement(id) ?? null;
	return win.document.getElementById(id);
}

function openPDFTabs(tabs) {
	return tabs._tabs.filter(tab => tab.type.split("-")[0] === "reader"
		&& Zotero.Items.get(tab.data?.itemID)?.isPDFAttachment());
}

function snapshotPDFTabs(tabs) {
	return tabs.map(({ title, data }) => ({ title, itemID: data.itemID, secondViewState: data.secondViewState }));
}

function seedReadingSessions(sessions, open) {
	const initial = new Map();
	for (const tab of snapshotPDFTabs(open)) {
		const item = Zotero.Items.get(tab.itemID);
		const collections = (item.parentItem || item).getCollections()
			.map(id => Zotero.Collections.get(id)).filter(collection => collection && !collection.deleted);
		const keys = collections.map(collection => `${collection.libraryID}:${collection.key}`);
		keys.push(`library:${item.libraryID}`);
		for (const key of keys) {
			if (Object.hasOwn(sessions, key)) continue;
			if (!initial.has(key)) initial.set(key, []);
			initial.get(key).push(tab);
		}
	}
	Object.assign(sessions, Object.fromEntries(initial));
}

function restoreReadingSession(tabs, open, saved) {
	const desired = [];
	const added = [];
	const claimed = new Set();
	try {
		for (const entry of saved) {
			const item = Zotero.Items.get(entry?.itemID);
			if (!item?.isPDFAttachment() || item.deleted || item.parentItem?.deleted) continue;
			const existing = open.find(tab => tab.data.itemID === item.id && !claimed.has(tab.id));
			if (existing) {
				desired.push(existing.id);
				claimed.add(existing.id);
				continue;
			}
			// Zotero uses this tab type when restoring its own session. The PDF
			// is opened only when the user selects the restored tab.
			const { id } = tabs.add({
				type: "reader-unloaded",
				title: typeof entry.title === "string" ? entry.title.replace(/[\x00-\x1f\x7f-\x9f]/g, "") : "",
				data: { itemID: item.id, secondViewState: entry.secondViewState },
				select: false,
			});
			added.push(id);
			desired.push(id);
		}
	}
	catch (error) {
		if (added.length) tabs.close(added);
		throw error;
	}
	const obsolete = open.filter(tab => !claimed.has(tab.id)).map(tab => tab.id);
	if (obsolete.length) tabs.close(obsolete);
	const order = openPDFTabs(tabs).map(tab => tab.id);
	if (desired.some((id, index) => id !== order[index])) {
		const end = tabs._tabs.length;
		for (const id of desired) tabs.move(id, end);
	}
	Zotero.Session.debounceSave();
}

function updateReadingSession(win, st, saveOnly = false) {
	// Reader tabs are shared by all library views in a window.
	if (!G.settings.navigation.collectionReadingSessions
		|| (win.Zotero_Tabs.selectedIsLibrary !== undefined
			&& win.Zotero_Tabs.getState().filter(tab => tab.type.split("-")[0] === "library").length > 1)) {
		st.readingSessionKey = null;
		return;
	}
	const tabs = win.Zotero_Tabs;
	const key = saveOnly ? null : collectionReadingSessionKey(win);
	const currentKey = st.readingSessionKey;
	if (!currentKey && (!key || !isLibraryTabSelected(win))) return;
	const pref = TramaSettings.prefix + "readingSessions";
	const sessions = G.readingSessions ??= TramaSettings.readJSON(pref, {});
	let savedState = JSON.stringify(sessions);
	const persist = () => {
		const next = JSON.stringify(sessions);
		if (next === savedState) return;
		Zotero.Prefs.set(pref, next);
		savedState = next;
	};
	const open = openPDFTabs(tabs);
	if (currentKey) sessions[currentKey] = snapshotPDFTabs(open);
	else seedReadingSessions(sessions, open);
	if (key && key !== currentKey && isLibraryTabSelected(win)) {
		persist();
		restoreReadingSession(tabs, open, Array.isArray(sessions[key]) ? sessions[key] : []);
		st.readingSessionKey = key;
		sessions[key] = snapshotPDFTabs(openPDFTabs(tabs));
	}
	persist();
}

function trackReadingSession(win, st, saveOnly = false) {
	try { updateReadingSession(win, st, saveOnly); } catch (error) { Zotero.logError(error); }
}

function bindItemsRefresh(win, st) {
	const refresh = win.ZoteroPane.itemsView?.onRefresh;
	if (refresh === st.itemsRefresh) return;
	st.itemsRefresh?.removeListener(st.onItemsRefresh);
	st.itemsRefresh = refresh;
	refresh?.addListener(st.onItemsRefresh);
}

function showChristmasTree(date = new Date()) {
	const month = date.getMonth();
	const day = date.getDate();
	return G.settings.appearance.decorativeIcons
		&& ((month === 11 && day >= 20) || (month === 0 && day <= 6));
}

function stopChristmasSnow(win, st) {
	st.christmasSnow?.remove();
	st.christmasSnow = null;
	win.clearTimeout(st.christmasSnowTimer);
	st.christmasSnowTimer = null;
}

function updateChristmasSnow(win, st) {
	const now = new Date();
	if (!st.active || st.tab !== "items" || !isLibraryTabSelected(win)
		|| !G.settings.appearance.decorativeIcons || now.getMonth() !== 11 || now.getDate() !== 25
		|| win.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		if (st.christmasSnow) stopChristmasSnow(win, st);
		return;
	}
	if (G.christmasSnowWindows.has(win)) return;
	G.christmasSnowWindows.add(win);
	const doc = win.document;
	const flakes = Array.from({ length: 28 }, () => h(doc, "span", {
		style: `--flake-x:${Math.random() * 100}%;--flake-size:${2 + Math.random() * 3}px;--flake-speed:${7 + Math.random() * 8}s;--flake-delay:-${Math.random() * 15}s;`,
	}));
	st.christmasSnow = h(doc, "div", { class: "gnv-christmas-snow", "aria-hidden": "true" }, flakes);
	st.overlay.append(st.christmasSnow);
	st.christmasSnowTimer = win.setTimeout(() => stopChristmasSnow(win, st), 60_000);
}

function pollView(win) {
	syncActiveLibraryView(win);
	const st = G && G.windows.get(win);
	if (!st) return;
	if (G.settings.navigation.collectionReadingSessions) bindItemsRefresh(win, st);
	trackReadingSession(win, st);
	if (!st.active) return;
	st.christmasTree.hidden = !showChristmasTree();
	updateChristmasSnow(win, st);
	const readerSelected = !isLibraryTabSelected(win);
	if (readerSelected !== st.previewPausedForReader) {
		st.previewPausedForReader = readerSelected;
		if (readerSelected) stopBackgroundPreviews(st);
		else scheduleBackgroundPreviews(win, st);
	}
	if (st.tab === "items") updateItemReaderBadges(st);
	if (st.tab === "annotations") {
		updateOpenPaperIndicators(st.filtersEl.querySelector(".gnv-paper-select"));
		syncOpenNoteAnnotations(win, st);
	}
	syncSelection(win, st);
	const c = collSig(win);
	if (c !== st.collSig) {
		st.collSig = c;
		st.resetScroll = true;
		st.limits = { items: CARD_STEP, notes: CARD_STEP, annotations: CARD_STEP };
		st.sig = listSig(win);
		scheduleRender(win, 350);
		return;
	}
	const l = listSig(win);
	if (l !== st.sig) {
		st.sig = l;
		scheduleRender(win, 350);
	}
}

function showMore(win, st, tab) {
	st.limits[tab] += CARD_STEP;
	render(win);
}

function appendMore(doc, win, st, grid, tab, total) {
	if (total <= st.limits[tab]) return;
	grid.append(h(doc, "div", { class: "gnv-more" },
		h(doc, "button", { onclick: () => showMore(win, st, tab) },
			`${s("more")} (${total - st.limits[tab]})`)));
}

function itemCardSignature(item, noteCount, annColors) {
	return JSON.stringify([
		item.dateModified, item.itemType, item.getDisplayTitle(), item.firstCreator,
		itemYear(item), item.getField("publicationTitle"), item.getField("extra"),
		item.getTags().map(({ tag }) => [tag, Zotero.Tags.getColor(item.libraryID, tag)]),
		noteCount,
		annColors,
	]);
}

// Reconcile cards by ID so metadata changes and pagination keep existing covers mounted.
function renderItems(win, st, groups, noteSources) {
	const doc = win.document;
	const grid = st.itemsGrid;
	const scroll = st.resetScroll ? 0 : grid.scrollTop;
	st.resetScroll = false;
	grid.dataset.density = G.settings.items.density;
	if (G.settings.items.covers && !st.io) {
		st.io = makeObserver(win, st);
		for (const card of st.itemCards.values()) {
			if (card._gnvCover) st.io.observe(card._gnvCover);
		}
	}

	const libraryID = st.itemsKanban ? win.ZoteroPane.getCollectionTreeRows()[0]?.ref?.libraryID : null;
	const shown = [...groups.values()].flatMap(entries => entries.slice(0, st.limits.items));
	const ids = new Set(shown.map(({ item }) => item.id));
	for (const [id, card] of st.itemCards) {
		if (ids.has(id)) continue;
		if (card._gnvCover) {
			st.io?.unobserve(card._gnvCover);
			stopPreview(st, card._gnvCover);
		}
		if (card._gnvSnippet) st.noteExcerptObserver?.unobserve(card._gnvSnippet);
		if (card._gnvLimitedTags) st.tagRowsObserver?.unobserve(card._gnvLimitedTags);
		card.remove();
		st.itemCards.delete(id);
	}

	let columnIndex = 0;
	for (const [state, entries] of groups) {
		let container = grid;
		if (state) {
			let column = st.readingColumns.get(state);
			if (!column) {
				const swatch = h(doc, "span", { class: "gnv-kanban-swatch", "aria-hidden": "true" });
				const title = h(doc, "span");
				const count = h(doc, "span");
				const header = h(doc, "div", { class: "gnv-kanban-header" }, swatch, title, count);
				const body = h(doc, "div", { class: "gnv-kanban-body" });
				const element = h(doc, "section", { class: "gnv-kanban-column" }, header, body);
				if (state !== "standalone") bindReadingColumn(win, st, element, state);
				bindKanbanColumnOrder(win, st, header, state, "itemsColumnOrder", () => G.itemsColumnOrder);
				grid.append(element);
				column = { element, title, count, body };
				st.readingColumns.set(state, column);
			}
			const atIndex = grid.children[columnIndex++];
			if (atIndex !== column.element) {
				if (typeof grid.moveBefore === "function") grid.moveBefore(column.element, atIndex);
				else grid.insertBefore(column.element, atIndex);
			}
			const label = state === "standalone" ? s("standaloneFilter")
				: state === "unread" ? s("itemsUnread") : TramaSettings.readingLabel(state);
			column.title.textContent = label;
			column.count.textContent = `(${entries.length})`;
			column.element.firstElementChild.title = label;
			column.element.style.setProperty("--gnv-kanban-color",
				readingTagColor(state, libraryID ?? entries[0]?.item.libraryID, state === "standalone" ? null : readingColumnTag(state, G.settings.reading)));
			container = column.body;
		}
		let next = container.firstChild;
		for (const { item, noteCount, colors } of entries.slice(0, st.limits.items)) {
			let card = st.itemCards.get(item.id);
			if (item.isNote()) {
				const sources = noteSources.get(item.id);
				const signature = JSON.stringify([item.getNote(), item.getTags(), sources,
					item.getTags().map(({ tag }) => Zotero.Tags.getColor(item.libraryID, tag))]);
				if (card?._gnvSignature !== signature) {
					const replacement = noteCard(win, { note: item, parent: null, sources, inItems: true });
					replacement._gnvSignature = signature;
					if (card === next) next = card.nextSibling;
					if (card?._gnvSnippet) st.noteExcerptObserver?.unobserve(card._gnvSnippet);
					if (card?._gnvLimitedTags) st.tagRowsObserver?.unobserve(card._gnvLimitedTags);
					card?.remove();
					card = replacement;
					const snippet = card.querySelector(".gnv-note-snippet");
					if (snippet) {
						st.noteExcerptObserver ??= new win.ResizeObserver(entries => {
							for (const { target } of entries) {
								target.classList.toggle("gnv-note-snippet-overflow", target.scrollHeight > target.clientHeight);
							}
						});
						card._gnvSnippet = snippet;
						st.noteExcerptObserver.observe(snippet);
					}
					st.itemCards.set(item.id, card);
				}
				card.classList.toggle("gnv-selected", st.selItem === item.id);
			}
			else {
				if (!card) {
					card = itemCard(win, item);
					st.itemCards.set(item.id, card);
				}
				const signature = itemCardSignature(item, noteCount, colors);
				updateItemCard(win, st, card, item, signature, noteCount, colors);
			}
			if (card !== next) {
				if (card.isConnected && typeof container.moveBefore === "function") container.moveBefore(card, next);
				else container.insertBefore(card, next);
			}
			const tags = card.querySelector(".gnv-tags-limited");
			if (tags !== card._gnvLimitedTags) {
				if (card._gnvLimitedTags) st.tagRowsObserver?.unobserve(card._gnvLimitedTags);
				card._gnvLimitedTags = tags;
				if (tags) {
					st.tagRowsObserver ??= new win.ResizeObserver(entries => {
						for (const { target } of entries) fitTagRows(target);
					});
					st.tagRowsObserver.observe(tags);
				}
			}
			next = card.nextSibling;
		}
		const footerKey = entries.length ? Math.max(0, entries.length - st.limits.items) : "empty";
		if (footerKey !== st.itemsFooterKeys.get(state)) {
			st.itemsFooterKeys.set(state, footerKey);
			container.querySelector(":scope > :is(.gnv-more, .gnv-empty)")?.remove();
			if (!entries.length && !state) {
				container.append(h(doc, "div", { class: "gnv-empty gnv-empty-import" }, s("empty"), " ", s("dropEmpty")));
			}
			else appendMore(doc, win, st, container, "items", entries.length);
		}
	}
	updateItemReaderBadges(st);
	grid.scrollTop = scroll;
}

function renderOther(win, st, data, make, tab) {
	const doc = win.document;
	const grid = st.otherGrid;
	grid.classList.remove("gnv-kanban");
	const scroll = st.otherTab === tab ? grid.scrollTop : 0;
	st.otherTab = tab;
	grid.replaceChildren();
	if (!data.length) {
		grid.append(h(doc, "div", { class: "gnv-empty" }, s("empty")));
		return;
	}
	for (const d of data.slice(0, st.limits[tab])) grid.append(make(win, d));
	appendMore(doc, win, st, grid, tab, data.length);
	grid.scrollTop = scroll;
}

function renderAnnotationsKanban(win, st, data) {

	const doc = win.document;
	const grid = st.otherGrid;

	grid.replaceChildren();

	if (!data.length) {
		grid.append(
			h(doc, "div",
				{ class: "gnv-empty" },
				s("empty")
			)
		);
		return;
	}

	grid.classList.add("gnv-kanban");

	const byPaper = Boolean(st.annColor);
	const groups = new Map();

	for (const item of data) {
		const key = byPaper ? (item.parent?.id ?? 0) : (item.ann.annotationColor || "#ffd400").toLowerCase();
		if (!groups.has(key)) {
			groups.set(key, []);
		}
		groups.get(key).push(item);
	}

	const prefs = G.settings.colors;
	const preferred = !byPaper && prefs.customOrder
		? TramaSettings.orderedColors([...groups.keys()], prefs.order)
		: groups.keys();
	const orderPref = byPaper ? `annotationPaperColumnOrder.${st.annColor.slice(1)}` : "annotationColorColumnOrder";
	const columns = kanbanColumnOrder(orderPref, preferred);
	for (const key of columns) {
		const anns = groups.get(key);
		const color = byPaper ? st.annColor : key;
		const paper = byPaper ? anns[0].parent : null;
		const title = byPaper ? paper?.getDisplayTitle() || s("untitled") : annotationColorLabel(win, color);
		const label = paper ? [paper.firstCreator || title, itemYear(paper)].filter(Boolean).join(" ") : title;

		const body = h(doc, "div", {
			class: "gnv-kanban-body"
		});

		for (const ann of anns) {
			body.append(
				annotationCard(win, ann)
			);
		}

		const column = h(doc,
			"div",
			{
				class: "gnv-kanban-column",
				"data-color": color
			},

			h(doc,
				"div",
				{
					class: "gnv-kanban-header",
					style: `--gnv-kanban-color: ${color}`,
					title,
				},
				h(doc, "span", { class: "gnv-kanban-swatch", "aria-hidden": "true" }),
				label,
				` (${anns.length})`
			),

			body
		);

		bindKanbanColumnOrder(win, st, column.firstElementChild, key, orderPref, () => columns);
		if (byPaper) {
			grid.append(column);
			continue;
		}

		column.addEventListener("dragover", (ev) => {
			if (!ev.dataTransfer?.types.includes("application/x-gnv-annotation-id")) return;
			ev.preventDefault();
			column.classList.add("gnv-drop-target");
		});

		column.addEventListener("dragleave", () => {
			column.classList.remove("gnv-drop-target");
		});

		column.addEventListener("drop", async (ev) => {

			ev.preventDefault();

			column.classList.remove("gnv-drop-target");

			const annID = Number(
				ev.dataTransfer.getData(
					"application/x-gnv-annotation-id"
				)
			);

			if (!annID) {
				return;
			}

			try {

				const ann =
					Zotero.Items.get(annID);

				if (!ann) {
					return;
				}

				await setAnnotationColor(win, ann, color);

			} catch (e) {

				Zotero.logError(
					`[GNV] recolor failed: ${e}`
				);
			}
		});


		grid.append(column);
	}
}

// Avoid undoing a card click while Zotero is still updating its selection.
function syncSelection(win, st, force = false) {
	let selected = [];
	try { selected = win.ZoteroPane.getSelectedItems() || []; }
	catch (e) { return; }

	const first = selected[0] || null;
	if (st.active && selected.length === 1) recordPaneNote(win, st, first);
	if (st.active && st.tab === "notes" && first?.isNote()) {
		const editor = libraryElement(win, "zotero-note-editor");
		if (editor?.item === first) st.libraryNoteTags = collapseNoteTagSection(editor, st.libraryNoteTags);
	}
	else st.libraryNoteTags = null;

	const sig = selected.map(i => i.id).join(",");
	if (!force && sig === st.selSig) return;
	st.selSig = sig;

	// Notes, attachments and annotations are traced back to their top-level item.
	let top = first;
	while (top && top.parentItem) top = top.parentItem;

	st.selItem = top ? top.id : null;
	st.selNote = first && first.isNote() ? first.id : null;
	if (st.pendingReveal != null) st.pendingReveal = st.selItem;

	for (const card of st.itemsGrid.querySelectorAll(".gnv-item-card")) {
		card.classList.toggle("gnv-selected", card._gnvItemID === st.selItem);
	}
	for (const card of st.otherGrid.querySelectorAll(".gnv-note")) {
		card.classList.toggle("gnv-selected", card._gnvNoteID === st.selNote);
	}
}

function promoteSelectedItem(win, st, includeFiltered = false) {
	st.pendingReveal = null;
	syncSelection(win, st, true);
	st.leadingItem = st.selItem == null ? null : {
		id: st.selItem, collection: collSig(win), scroll: true, includeFiltered,
	};
}

function installRelatedNavigation(win, st) {
	win.customElements.whenDefined("related-box").then(({ prototype }) => {
		if (G?.windows.get(win) !== st) return;
		const original = prototype._handleShowItem;
		if (typeof original !== "function") return;
		const showItem = function (id) {
			if (!st.active || Zotero.getMainWindow() !== win) return original.call(this, id);

			// Use Zotero's own navigation, which can switch collections to find the item.
			const navigation = win.ZoteroPane.selectItem(id);
			st.relatedNavigation = navigation;
			win.Zotero_Tabs.select(st.libraryTabID);
			win.focus();
			navigation.then(() => {
				if (!st.active || st.relatedNavigation !== navigation
					|| win.ZoteroPane.getSelectedItems()?.[0]?.id !== id) return;
				st.tab = "items";
				promoteSelectedItem(win, st, true);
				return render(win);
			}).catch(error => Zotero.logError(error));
		};
		prototype._handleShowItem = showItem;
		st.removeRelatedNavigation = () => {
			if (prototype._handleShowItem === showItem) prototype._handleShowItem = original;
		};
	});
}

async function refreshRelatedSections(ids) {
	for (const win of Zotero.getMainWindows()) {
		for (const details of win.document.querySelectorAll("item-details")) {
			const item = details.item;
			if (!item || !ids.includes(item.id)) continue;
			const box = details.querySelector("related-box");
			if (!box) continue;
			if (box.item !== item) box.item = item;
			try {
				await box._forceRenderAll?.();
			}
			catch (error) {
				Zotero.logError(error);
			}
		}
	}
}

// Highlights the requested item card and scrolls the Items grid to centre it.
function revealPendingItem(st) {
	if (st.pendingReveal == null) return;
	const id = st.pendingReveal;
	st.pendingReveal = null;

	const grid = st.itemsGrid;
	let target = null;
	for (const card of grid.querySelectorAll(".gnv-item-card")) {
		const match = card._gnvItemID === id;
		card.classList.toggle("gnv-selected", match);
		if (match) target = card;
	}
	if (!target) return;

	// Only the grid is scrolled: scrollIntoView() could also move its ancestors.
	const gridRect = grid.getBoundingClientRect();
	const cardRect = target.getBoundingClientRect();
	grid.scrollTop += cardRect.top - gridRect.top - (gridRect.height - cardRect.height) / 2;
}

async function render(win) {
	const st = G && G.windows.get(win);
	if (!st || !st.active) return;
	const token = ++st.token;
	const stale = () => !st.active || token !== st.token || G?.windows.get(win) !== st;
	const doc = win.document;

	syncOverlayOffset(win, st);

	const candidates = await getTopItems(win, stale);
	if (stale()) return;
	const collection = collSig(win);
	const added = st.newItems;
	if (added && added.collection !== collection) st.newItems = null;
	else if (added && st.tab === "items" && isLibraryTabSelected(win)) {
		const ids = new Set(candidates.filter(item => !st.hideStandaloneNotes || !item.isNote())
			.map(item => item.id));
		const id = added.ids.find(id => ids.has(id));
		if (id != null) {
			const pane = win.ZoteroPane;
			const selected = pane.getSelectedItems();
			if (selected.length !== 1 || selected[0].id !== id) {
				await pane.itemsView.selectItems([id], true);
			}
			if (stale() || collection !== collSig(win)) return;
			if (st.newItems === added) st.newItems = null;
			if (pane.getSelectedItems()[0]?.id === id) promoteSelectedItem(win, st, true);
		}
	}
	const query = st.tab === "items" ? cleanInlineText(st.textQueries.items).toLowerCase() : "";
	const terms = query ? query.split(/\s+/) : [];
	const filtered = filterGalleryItems(candidates, st.hiddenReadingStates, G.settings.reading, st.hideStandaloneNotes)
		.filter(item => matchesItemsSearch(item, terms));
	const top = st.tab === "items" ? sortGalleryItems(filtered, G.itemsSort) : filtered;
	if (st.leadingItem && st.leadingItem.collection !== collection) st.leadingItem = null;
	const leadingItem = st.tab === "items" ? st.leadingItem : null;
	let leadingIndex = leadingItem ? top.findIndex(item => item.id === leadingItem.id) : -1;
	if (leadingIndex > 0) {
		top.unshift(...top.splice(leadingIndex, 1));
		leadingIndex = 0;
	}
	else if (leadingIndex < 0 && leadingItem?.includeFiltered) {
		const related = candidates.find(item => item.id === leadingItem.id && (!st.hideStandaloneNotes || !item.isNote())
			&& matchesItemsSearch(item, terms));
		if (related) {
			top.unshift(related);
			leadingIndex = 0;
		}
	}
	const itemsLayoutKey = st.tab === "items" ? collectionReadingSessionKey(win) || "other" : null;
	const kanban = itemsLayoutKey !== null && G.itemsLayouts[itemsLayoutKey] === "kanban";
	const itemsCollectionChanged = st.tab === "items" && st.itemsGridCollection !== collection;
	const itemsLayoutChanged = st.tab === "items" && st.itemsKanban !== kanban;
	if ((itemsCollectionChanged || itemsLayoutChanged) && st.itemsGridCollection !== null) {
		st.resetScroll = true;
		st.limits.items = CARD_STEP;
	}
	const { entries, counts } = getViewData(st, top);
	const itemGroups = kanban ? new Map(G.itemsColumnOrder.map(state => [state, []]))
		: new Map([[null, entries]]);
	if (kanban) {
		for (const entry of entries) itemGroups.get(itemsReadingColumn(entry.item)).push(entry);
	}
	const notes = st.tab === "notes" ? entries.flatMap(entry => entry.notes) : [];
	const anns = st.tab === "annotations" ? entries.flatMap(entry => entry.annotations) : [];
	if (st.tab === "notes") {
		notes.sort((a, b) => (b.note.dateModified || "").localeCompare(a.note.dateModified || ""));
		for (let i = 0; i < notes.length; i++) {
			const entry = notes[i];
			if (entry.parent) continue;
			const sources = await getNoteSources(win, entry.note.getNote(), stale);
			if (stale()) return;
			notes[i] = { ...entry, sources };
		}
	}

	const itemNoteSources = new Map();
	if (st.tab === "items") {
		// The requested card may lie beyond the "Show more" limit.
		if (st.pendingReveal != null) {
			const index = Math.max(...Array.from(itemGroups.values(),
				group => group.findIndex(({ item }) => item.id === st.pendingReveal)));
			if (index >= st.limits.items) {
				st.limits.items = Math.ceil((index + 1) / CARD_STEP) * CARD_STEP;
			}
		}
		for (const { item } of [...itemGroups.values()].flatMap(group => group.slice(0, st.limits.items))) {
			if (!item.isNote()) continue;
			const sources = await getNoteSources(win, item.getNote(), stale);
			if (stale()) return;
			itemNoteSources.set(item.id, sources);
		}
	}
	if (collection !== collSig(win)) {
		scheduleRender(win, 0);
		return;
	}

	st.tabsEl.replaceChildren(...["items", "notes", "annotations"].map(name =>
		h(doc, "div", {
			class: "gnv-tab" + (st.tab === name ? " gnv-selected" : ""),
			onclick: () => {
				st.finishAnnotationMarquee?.(true);
				st.tab = name;
				Zotero.Prefs.set(TramaSettings.prefix + "lastTab", name);
				render(win);
			},
		}, s(name), h(doc, "span", { class: "gnv-count" }, counts[name]))));

	const showItems = st.tab === "items";
	updateChristmasSnow(win, st);
	st.itemsFiltersEl.classList.toggle("gnv-grid-hidden", !showItems);
	st.itemsLayoutSelect.value = kanban ? "kanban" : "grid";
	if (showItems) st.refreshItemsSort();
	const showAnns = st.tab === "annotations";
	renderPinnedNote(win, st);

	if (st.filtersEl) {
		// The filter bar is used by both the Notes and the Annotations tabs.
		st.filtersEl.classList.toggle("gnv-grid-hidden", showItems);
		if (showAnns) renderAnnotationFilters(win, st, anns);
	}

	const hideKanbanHeaders = !G.settings.colors.showKanbanLabels;
	st.itemsGrid.classList.toggle("gnv-hide-kanban-headers", hideKanbanHeaders);
	st.otherGrid.classList.toggle("gnv-hide-kanban-headers", hideKanbanHeaders);
	st.itemsGrid.classList.toggle("gnv-grid-hidden", !showItems);
	st.otherGrid.classList.toggle("gnv-grid-hidden", showItems);
	if (showItems) {
		if (itemsCollectionChanged || itemsLayoutChanged) {
			cancelItemEntrance(st);
			st.itemsFooterKeys.clear();
			st.itemsGrid.scrollLeft = 0;
		}
		if (itemsCollectionChanged) {
			teardownPreviews(st);
			st.itemsGrid.replaceChildren();
			st.readingColumns.clear();
		}
		else if (itemsLayoutChanged && kanban) {
			st.itemsGrid.querySelector(":scope > :is(.gnv-more, .gnv-empty)")?.remove();
		}
		const revealLeading = leadingItem?.scroll && leadingIndex >= 0;
		if (revealLeading) {
			st.resetScroll = true;
			leadingItem.scroll = false;
		}
		st.itemsKanban = kanban;
		st.itemsGrid.classList.toggle("gnv-items-kanban", kanban);
		renderItems(win, st, itemGroups, itemNoteSources);
		if (!kanban && itemsLayoutChanged) {
			// Cards shared with the grid have already moved out of the columns.
			for (const { element } of st.readingColumns.values()) element.remove();
			st.readingColumns.clear();
		}
		if (kanban && revealLeading) {
			const card = st.itemCards.get(leadingItem.id);
			if (card) {
				const grid = st.itemsGrid;
				const gridRect = grid.getBoundingClientRect();
				const cardRect = card.getBoundingClientRect();
				grid.scrollLeft += cardRect.left < gridRect.left ? cardRect.left - gridRect.left
					: Math.max(0, cardRect.right - gridRect.right);
			}
		}
		revealPendingItem(st);
		scheduleBackgroundPreviews(win, st);
		st.itemsGridCollection = collection;
		if (itemsCollectionChanged && st.overlay.classList.contains("gnv-visible")
			&& !win.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			animateItemEntrance(st);
		}
	}
	else if (st.tab === "notes") {
		stopBackgroundPreviews(st);
		renderNoteFilters(win, st, notes);
		renderNoteResults(win, st, notes);
	}
	else {
		stopBackgroundPreviews(st);
		renderAnnotationResults(win, st, anns);
	}
	if (showItems) {
		renderFilterSearch(st, "items", [st.itemsLayoutSelect, st.itemsSortControls], () => scheduleRender(win, 120));
	}
	const filterBar = showItems ? st.itemsFiltersEl : st.filtersEl;
	const searchGroup = filterBar.querySelector(".gnv-filter-search-group");
	if (searchGroup && st.readingFilter.parentNode !== searchGroup) searchGroup.append(st.readingFilter);
	if (!st.overlay.classList.contains("gnv-visible")) fadeOverlay(win, st, true);
}

function scheduleRender(win, delay = 250) {
	const st = G && G.windows.get(win);
	if (!st || !st.active) return;
	win.clearTimeout(st.timer);
	st.timer = win.setTimeout(() => render(win).catch(e => Zotero.logError(e)), delay);
}

function cancelRender(win, st) {
	st.finishAnnotationMarquee?.(true);
	cancelCardPreview(win, st);
	st.token++;
	win.clearTimeout(st.timer);
	st.timer = null;
}

// Hide the native items tree with inline !important styles (opacity can't be
// overridden by descendants the way `visibility` can). Anything that contains
// the toggle button or the original toolbar is left alone.
function setNativeListHidden(win, st, on) {
	if (on) {
		const targets = new Set(st.host.children);
		targets.delete(st.overlay);
		const tree = libraryElement(win, "zotero-items-tree");
		if (tree) targets.add(tree);

		const keepBars = [
			libraryElement(win, "zotero-items-toolbar"),
			libraryElement(win, "zotero-advanced-search-pane-deck"),
		].filter(Boolean);

		for (const el of targets) {
			if (
				el === st.overlay ||
				el.contains(st.button) ||
				st.overlay.contains(el) ||
				keepBars.some(bar => el === bar || el.contains(bar) || bar.contains(el))
			) continue;

			if (!st.hidden.has(el)) {
				st.hidden.set(el, ["opacity", "pointer-events"].map(property => [
					property, el.style.getPropertyValue(property), el.style.getPropertyPriority(property),
				]));
			}
			el.style.setProperty("opacity", "0", "important");
			el.style.setProperty("pointer-events", "none", "important");
		}
	}
	else {
		for (const [el, properties] of st.hidden) {
			for (const [property, value, priority] of properties) {
				if (value) el.style.setProperty(property, value, priority);
				else el.style.removeProperty(property);
			}
		}
		st.hidden.clear();
	}
}

function syncOverlayOffset(win, st) {
	const bar = libraryElement(win, "zotero-items-toolbar");
	if (!st.host || !st.overlay) {
		if (st.overlay) st.overlay.style.top = "0px";
		return;
	}
	const hostRect = st.host.getBoundingClientRect();
	const search = libraryElement(win, "zotero-advanced-search-pane-deck");
	const searchBottom = search && !search.hidden ? search.getBoundingClientRect().bottom : 0;
	const topOffset = Math.max(0, Math.round(Math.max(bar?.getBoundingClientRect().bottom || 0, searchBottom) - hostRect.top));
	st.overlay.style.top = `${topOffset}px`;
}

function cancelOverlayFade(st) {
	st.overlayFade?.cancel();
	st.overlayFade = null;
	cancelItemEntrance(st);
}

function cancelItemEntrance(st) {
	for (const animation of st.itemEntranceAnimations) animation.cancel();
	st.itemEntranceAnimations.length = 0;
}

function animateItemEntrance(st) {
	const viewport = st.itemsGrid.getBoundingClientRect();
	const rows = new Map();
	for (const card of st.itemsGrid.querySelectorAll(".gnv-item-card")) {
		const bounds = card.getBoundingClientRect();
		if (bounds.bottom <= viewport.top || bounds.top >= viewport.bottom) continue;
		const top = card.offsetTop;
		if (!rows.has(top)) {
			if (rows.size === 4) break;
			rows.set(top, []);
		}
		rows.get(top).push(card);
	}
	st.itemEntranceAnimations = [...rows.values()].flatMap((cards, row) => cards.map((card, column) => card.animate(
		[{ opacity: 0 }, { opacity: 1 }],
		{
			duration: 180,
			delay: row * 85 + Math.min(column * 20, 80),
			easing: "ease-in-out",
			fill: "backwards",
		}
	)));
}

function fadeOverlay(win, st, show) {
	const overlay = st.overlay;
	const from = st.overlayFade ? Number(win.getComputedStyle(overlay).opacity) :
		Number(overlay.classList.contains("gnv-visible"));
	const to = Number(show);
	cancelOverlayFade(st);
	if (!show) setNativeListHidden(win, st, false);
	overlay.inert = !show;
	overlay.classList.toggle("gnv-visible", show);

	const finish = () => {
		if (show) setNativeListHidden(win, st, true);
		else if (!st.active) {
			overlay.classList.remove("gnv-active");
			overlay.remove();
		}
	};
	if (from === to || win.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		finish();
		return;
	}

	const mosaic = show && st.tab === "items";
	if (mosaic) animateItemEntrance(st);
	const animation = overlay.animate([{ opacity: from }, { opacity: to }], {
		duration: (mosaic ? 100 : 150) * Math.abs(to - from),
		easing: "ease-out",
	});
	st.overlayFade = animation;
	animation.finished.then(() => {
		if (st.overlayFade !== animation) return;
		st.overlayFade = null;
		finish();
	}, () => {});
}

function setActive(win, on) {
	const st = G.windows.get(win);
	if (st.active === on) return;
	st.active = on;
	if (!on) stopChristmasSnow(win, st);
	if (st.noteHistory) st.noteHistory.bar.hidden = !on;
	if (on) st.button.setAttribute("checked", "true");
	else st.button.removeAttribute("checked");
	if (on) {
		st.christmasTree.hidden = !showChristmasTree();
		if (!st.overlay.isConnected) {
			st.overlay.inert = true;
			st.overlay.classList.add("gnv-active");
			st.host.appendChild(st.overlay);
		}
		syncOverlayOffset(win, st);
		bindItemsRefresh(win, st);
		st.collSig = collSig(win);
		st.sig = listSig(win);
		promoteSelectedItem(win, st);
		const rendering = render(win);
		const token = st.token;
		rendering.catch(error => {
			Zotero.logError(error);
			if (G?.windows.get(win) === st && token === st.token && !st.overlay.classList.contains("gnv-visible")) {
				setActive(win, false);
			}
		});
	}
	else {
		st.relatedNavigation = null;
		cancelRender(win, st);
		stopBackgroundPreviews(st);
		clearPaperDrag(st);
		st.itemMenuRequest = null;
		closeAnnotationQuickLook(st);
		closePinnedNoteEditor(st);
		fadeOverlay(win, st, false);
	}
}

/* ---------- per-window setup ---------- */

function onMainWindowLoad({ window: win }) {
	if ("libraryView" in (win.ZoteroPane || {})) {
		syncActiveLibraryView(win);
	}
	else mountGallery(win);
}

function onLibraryViewLoad({ window: win, libraryView }) {
	if (win.ZoteroPane?.libraryView === libraryView) syncActiveLibraryView(win);
}

function onLibraryViewUnload({ window: win, libraryView }) {
	if (G?.windows.get(win)?.libraryView === libraryView) onMainWindowUnload({ window: win });
}

function syncActiveLibraryView(win) {
	if (!G || !("libraryView" in (win.ZoteroPane || {})) || !isLibraryTabSelected(win)) return;
	const view = win.ZoteroPane.libraryView;
	const mounted = G.windows.get(win);
	if (mounted?.libraryView === view) return;
	if (mounted) onMainWindowUnload({ window: win });
	if (view?.loaded) mountGallery(win, view);
}

function mountGallery(win, libraryView = null) {
	if (!G || G.windows.has(win)) return;
	const doc = win.document;
	const host = libraryElement(win, "zotero-items-pane-content", libraryView)
		|| libraryElement(win, "zotero-items-pane-container", libraryView);
	const toolbar = libraryElement(win, "zotero-items-toolbar", libraryView);
	if (!host) { Zotero.debug("[gallery-notes-view] items pane not found"); return; }

	const link = doc.createElement("link");
	link.id = "gnv-style";
	link.rel = "stylesheet";
	link.href = G.rootURI + "style.css";
	doc.documentElement.appendChild(link);

	host.classList.add("gnv-host");
	const tabsEl = h(doc, "div", { id: "gnv-tabs" });
	const itemsGrid = h(doc, "div", { id: "gnv-grid-items", class: "gnv-grid" });
	const itemsFiltersEl = h(doc, "div", { id: "gnv-items-filters", class: "gnv-annot-filters gnv-grid-hidden" });
	const filtersEl = h(doc, "div", { id: "gnv-annot-filters", class: "gnv-annot-filters gnv-grid-hidden" });
	const otherGrid = h(doc, "div", { id: "gnv-grid-other", class: "gnv-grid gnv-grid-hidden" });
	const selInfoEl = h(doc, "span", { class: "gnv-sel-info" });
	const dragStyle = h(doc, "style", { id: "gnv-drag-style" }, WINDOW_CSS);
	doc.documentElement.appendChild(dragStyle);
	const pinnedNotePane = h(doc, "aside", { id: "gnv-pinned-note", class: "gnv-pinned-note", hidden: "", "aria-label": s("pinnedNote") });
	const pinnedNoteDivider = makePinnedNoteDivider(win, pinnedNotePane);
	const stack = h(doc, "div", { id: "gnv-stack" }, itemsGrid, itemsFiltersEl, filtersEl, otherGrid, pinnedNotePane, pinnedNoteDivider);
	const previewOverlay = h(doc, "div", { id: "gnv-preview-overlay", class: "gnv-preview-hidden" });
	previewOverlay.style.setProperty("--gnv-preview-text-scale", G.settings.notes.previewTextSize / 100);
	const tabBar = h(doc, "div", { id: "gnv-tab-bar" }, tabsEl);
	const christmasTree = h(doc, "span", { class: "gnv-christmas-tree", hidden: "", "aria-hidden": "true" }, "🎄");
	const overlay = h(doc, "div", { id: "gnv-overlay" }, tabBar, stack, christmasTree, previewOverlay);

	const button = doc.createXULElement("toolbarbutton");
	button.id = "gnv-toggle";
	button.className = "zotero-tb-button";
	button.setAttribute("tooltiptext", s("toggle"));
	button.setAttribute("type", "checkbox");
	button.style.listStyleImage = "none";

	const toggleSvg = doc.createElementNS(SVG_NS, "svg");
	toggleSvg.setAttribute("viewBox", "0 0 24 24");
	toggleSvg.setAttribute("width", "16");
	toggleSvg.setAttribute("height", "16");
	toggleSvg.setAttribute("fill", "none");
	toggleSvg.setAttribute("stroke", "currentColor");
	toggleSvg.setAttribute("stroke-width", "1.8");
	toggleSvg.setAttribute("aria-hidden", "true");
	toggleSvg.style.pointerEvents = "none";
	toggleSvg.innerHTML = `
  <rect x="3.5" y="3.5" width="7" height="7" rx="1.3" fill="currentColor"></rect>
  <rect x="13.5" y="3.5" width="7" height="7" rx="1.3"></rect>
  <rect x="3.5" y="13.5" width="7" height="7" rx="1.3"></rect>
  <rect x="13.5" y="13.5" width="7" height="7" rx="1.3"></rect>
`;

	button.appendChild(toggleSvg);
	button.addEventListener("command", () => setActive(win, !G.windows.get(win).active));
	if (toolbar) toolbar.appendChild(button);

	const savedView = libraryView && G.galleryViewStates.get(libraryView);
	const st = {
		libraryView,
		libraryTabID: libraryView ? win.Zotero_Tabs.selectedID : "zotero-pane",
		active: false,
		tab: savedView?.tab ?? TramaSettings.initialTab(G.settings),
		viewMode: savedView?.viewMode ?? TramaSettings.initialView(G.settings, "annotations"),
		noteViewMode: savedView?.noteViewMode ?? TramaSettings.initialView(G.settings, "notes"),

		token: 0,
		timer: null,
		overlayFade: null,
		itemEntranceAnimations: [],

		limits: {
			items: CARD_STEP,
			notes: CARD_STEP,
			annotations: CARD_STEP
		},

		itemCards: new Map(),
		itemsGridCollection: null,
		itemsKanban: false,
		readingColumns: new Map(),
		itemsFooterKeys: new Map(),
		itemsRefresh: null,
		onItemsRefresh: () => {
			trackReadingSession(win, st);
			if (st.active && st.tab === "items" && collSig(win) !== st.itemsGridCollection) {
				scheduleRender(win, 0);
			}
		},
		itemData: new Map(),
		itemDataParents: new Map(),
		otherTab: null,
		resetScroll: false,
		sig: "",
		collSig: "",

		poll: null,

		...(savedView?.filters ?? initialFilters(G.settings)),

		selAnn: new Set(),
		selAnchor: "",

		selInfoEl,
		dragStyle,

		host,
		overlay,
		christmasTree,
		previewOverlay,
		pinnedNotePane,
		pinnedNoteDivider,
		pinnedNoteID: savedView?.pinnedNoteID ?? null,
		pinnedNoteEditor: null,
		tabsEl,
		itemsGrid,
		filtersEl,
		itemsFiltersEl,
		otherGrid,
		textQueries: { items: "", notes: "", annotations: "", ...savedView?.textQueries },
		noteSearchText: new WeakMap(),
		openNoteAnnotationsHTML: "",
		openNoteAnnotations: new Set(),

		button,
		link,

		listeners: [],
		hidden: new Map(),
		live: new Set(),
		retainedPreviews: new Set(),

		io: null,
		backgroundPreviewTimer: null,
		backgroundPreviewIdle: null,
		lastPreviewScroll: -Infinity,
		preparedCovers: new WeakSet(),
		noteExcerptObserver: null,

		currentAnnCard: null,
		cardPreviewTimer: null,

		selNote: null,
		noteSelection: Promise.resolve(),

		selItem: null,
		leadingItem: null,
		newItems: null,
		pendingReveal: null,
		selSig: null
	};

	const readingFilter = st.readingFilter = makeReadingFilter(win, st);
	st.itemsLayoutSelect = h(doc, "select", {
		class: "gnv-filter-select",
		"aria-label": s("itemsLayout"),
		onchange: event => {
			const key = collectionReadingSessionKey(win) || "other";
			if (event.target.value === "kanban") G.itemsLayouts[key] = "kanban";
			else delete G.itemsLayouts[key];
			Zotero.Prefs.set(TramaSettings.prefix + "itemsLayouts", JSON.stringify(G.itemsLayouts));
			scheduleRender(win, 0);
		},
	}, h(doc, "option", { value: "grid" }, s("itemsGrid")),
	h(doc, "option", { value: "kanban" }, "Kanban"));
	const itemsSortControls = st.itemsSortControls = makeItemsSortControls(win, st);
	itemsFiltersEl.append(st.itemsLayoutSelect, itemsSortControls, readingFilter);
	bindFileDrop(itemsGrid, paths => onNewItemPDFDrop(win, st, paths));
	st.finishAnnotationMarquee = bindAnnotationMarquee(win, st);

	previewOverlay.addEventListener("click", (ev) => {
		if (ev.target === previewOverlay) closeAnnotationQuickLook(st);
	});
	itemsGrid.addEventListener("scroll", () => {
		st.lastPreviewScroll = win.performance.now();
		stopBackgroundPreviews(st, true);
		scheduleBackgroundPreviews(win, st);
	}, { passive: true });

	st.poll = win.setInterval(() => pollView(win), 1000);

	const resize = () => {
		if (st.active) {
			syncOverlayOffset(win, st);
		}
	};

	win.addEventListener("resize", resize);
	st.listeners.push([win, "resize", resize]);
	st.filterResizeObserver = new win.ResizeObserver(() => {
		stack.style.setProperty("--gnv-filter-height", `${filtersEl.offsetHeight}px`);
		stack.style.setProperty("--gnv-items-filter-height", `${itemsFiltersEl.offsetHeight}px`);
	});
	st.filterResizeObserver.observe(filtersEl, { box: "border-box" });
	st.filterResizeObserver.observe(itemsFiltersEl, { box: "border-box" });
	const searchDeck = libraryElement(win, "zotero-advanced-search-pane-deck");
	if (searchDeck) {
		st.searchResizeObserver = new win.ResizeObserver(resize);
		st.searchResizeObserver.observe(searchDeck);
	}

	const onKeyDown = (ev) => {
		if (!st.active || ev.code !== "Escape") return;
		if (st.finishAnnotationMarquee(true)) {
			ev.preventDefault();
			ev.stopPropagation();
			return;
		}
		if (itemsSortControls.open && st.tab === "items") {
			itemsSortControls.open = false;
			itemsSortControls.firstElementChild.focus();
			ev.preventDefault();
			ev.stopPropagation();
			return;
		}
		if (readingFilter.open) {
			readingFilter.open = false;
			readingFilter.firstElementChild.focus();
			ev.preventDefault();
			ev.stopPropagation();
			return;
		}
		cancelCardPreview(win, st);
		if (closeColorPalettes(st)) {
			ev.preventDefault();
			ev.stopPropagation();
			return;
		}
		if (st.previewOverlay.classList.contains("gnv-preview-hidden")) return;
		ev.preventDefault();
		ev.stopPropagation();
		closeAnnotationQuickLook(st);
	};
	win.addEventListener("keydown", onKeyDown, true);
	st.listeners.push([win, "keydown", onKeyDown, true]);

	const onOutsideMouseDown = (ev) => {
		if (readingFilter.open && !readingFilter.contains(ev.target)) readingFilter.open = false;
		if (itemsSortControls.open && !itemsSortControls.contains(ev.target)) itemsSortControls.open = false;
		if (st.active && !ev.target.closest?.(".gnv-palette, .gnv-note-color-btn, .gnv-annotation-color-btn")) closeColorPalettes(st);
	};
	win.addEventListener("mousedown", onOutsideMouseDown, true);
	st.listeners.push([win, "mousedown", onOutsideMouseDown, true]);	
	G.windows.set(win, st);
	installRelatedNavigation(win, st);
	st.noteHistory = installNoteHistory(win, st);
	st.removeReaderExtraction = installReaderExtraction(win);
	if (savedView?.active) setActive(win, true);
}

function onMainWindowUnload({ window: win }) {
	const st = G && G.windows.get(win);
	if (!st) return;
	stopChristmasSnow(win, st);
	if (st.libraryView) {
		const { active, tab, viewMode, noteViewMode, pinnedNoteID, textQueries,
			annColor, annPaper, noteScope, noteColor, hideStandaloneNotes, hiddenReadingStates } = st;
		G.galleryViewStates.set(st.libraryView, {
			active, tab, viewMode, noteViewMode, pinnedNoteID, textQueries,
			filters: { annColor, annPaper, noteScope, noteColor, hideStandaloneNotes, hiddenReadingStates },
		});
	}
	trackReadingSession(win, st, true);
	win.clearTimeout(st.highlightExtractionTimer);
	st.active = false;
	st.removeRelatedNavigation?.();
	st.searchResizeObserver?.disconnect();
	st.filterResizeObserver.disconnect();
	st.removeReaderExtraction?.();
	st.noteHistory?.bar.remove();
	cancelOverlayFade(st);
	st.itemsRefresh?.removeListener(st.onItemsRefresh);
	clearPaperDrag(st);
	cancelRender(win, st);
	win.clearInterval(st.poll);
	for (const [el, type, fn, cap] of st.listeners) el.removeEventListener(type, fn, cap);
	setNativeListHidden(win, st, false);
	teardownPreviews(st);
	closePDFPreviewWorker(st);
	closePinnedNoteEditor(st);
	st.overlay.remove();
	st.host.classList.remove("gnv-host");
	st.previewOverlay?.remove();
	st.button.remove();
	st.link.remove();
	st.dragStyle.remove();
	G.windows.delete(win);
}

function updatePreviewsForItemEvent(event, ids, extraData) {
	if (!["add", "modify", "delete", "trash", "refresh"].includes(event)) return;
	const changedAttachments = new Set();
	const changedParents = new Set();
	const modifiedParents = new Map();
	const deleted = [];
	for (const itemID of ids) {
		const item = Zotero.Items.get(itemID);
		const data = extraData?.[itemID];
		if (event === "delete") {
			if (data?.libraryID && data.key) deleted.push(attachmentPreviewID(data));
			changedAttachments.add(itemID);
		}
		if (item?.isAttachment()) {
			changedAttachments.add(itemID);
			if (item.parentID) changedParents.add(item.parentID);
		}
		if (item?.isRegularItem()) {
			if (event === "refresh") changedParents.add(itemID);
			else if (event === "modify") modifiedParents.set(itemID, item.getField("url"));
		}
		if (data?.parentItemID) changedParents.add(data.parentItemID);
	}
	invalidatePreviewCache(deleted);
	for (const [win, st] of G.windows) {
		for (const [itemID, card] of st.itemCards) {
			const cover = card._gnvCover;
			if (!cover) continue;
			if (changedAttachments.has(itemID) || changedAttachments.has(cover._gnvAttachmentID)
				|| changedParents.has(itemID)
				|| (modifiedParents.has(itemID) && modifiedParents.get(itemID) !== cover._gnvAttachmentURL)) {
				if (cover._gnvRequest) startPreview(win, st, cover, { recheck: true });
				else clearPreview(st, cover);
			}
		}
	}
}

function applySettings() {
	const previous = G.settings;
	const settings = G.settings = TramaSettings.read();
	if (previous.items.previewCacheMB !== settings.items.previewCacheMB) {
		queuePreviewWrite(trimDiskPreviewCache);
	}
	for (const { update } of G.readerColorLabels.values()) update();
	if (previous.navigation.filters && !settings.navigation.filters) {
		Zotero.Prefs.clear(TramaSettings.prefix + "filters");
	}
	for (const [win, st] of G.windows) {
		st.christmasTree.hidden = !showChristmasTree();
		updateChristmasSnow(win, st);
		st.previewOverlay.style.setProperty("--gnv-preview-text-scale", settings.notes.previewTextSize / 100);
		if (previous.navigation.collectionReadingSessions !== settings.navigation.collectionReadingSessions) {
			if (settings.navigation.collectionReadingSessions) bindItemsRefresh(win, st);
			trackReadingSession(win, st);
		}
		cancelRender(win, st);
		if (previous.navigation.tab !== settings.navigation.tab) st.tab = TramaSettings.initialTab(settings);
		if (previous.navigation.notes !== settings.navigation.notes) st.noteViewMode = TramaSettings.initialView(settings, "notes");
		if (previous.navigation.annotations !== settings.navigation.annotations) st.viewMode = TramaSettings.initialView(settings, "annotations");
		for (const card of st.itemCards.values()) {
			card._gnvSignature = null;
			if (!settings.items.covers && card._gnvCover) stopPreview(st, card._gnvCover);
		}
		if (!settings.items.covers) {
			stopBackgroundPreviews(st);
			st.io?.disconnect();
			st.io = null;
		}
		scheduleRender(win, 0);
	}
}

/* ---------- lifecycle ---------- */

function install() { }
function uninstall() { }

async function startup({ id, version, rootURI }) {
	await Zotero.initializationPromise;
	const settingsScope = { Zotero };
	Services.scriptloader.loadSubScript(rootURI + "settings.js", settingsScope);
	TramaSettings = settingsScope.TramaSettings;
	G = {
		id,
		version,
		rootURI,
		settings: TramaSettings.read(),
		windows: new Map(),
		galleryViewStates: new WeakMap(),
		christmasSnowWindows: new WeakSet(),
		itemsLayouts: TramaSettings.readJSON(TramaSettings.prefix + "itemsLayouts", {}),
		itemsSort: readItemSortOrder(),
		itemsColumnOrder: readItemsColumnOrder(),
		readingMoves: new Set(),
		readerColorLabels: new Map(),
		readerCitations: new Map(),
		citationIndexes: new Map(),
		citationBibliographies: new Map(),
		citationRequests: Promise.resolve(),
		notifierID: null,
		noteRelationWrites: Promise.resolve(),
		manifestDirty: false,
		manifestSavePending: false,
		manifestClosing: false,
		previewCache: new Map(),
		previewLookups: [],
		backgroundPreview: null,
		activePreviewLookups: 0,
		previewJobs: new Map(),
		renderingPreview: false,
		previewWrites: Promise.resolve(),
		previewRevisions: new Map(),
		previewInvalidations: new Map(),
		diskManifest: null,
		diskManifestLoad: null,
		diskPreviewBytes: 0,
	};
	try { await ensureDiskCacheLoaded(); } catch (e) { Zotero.logError(e); }
	if (G.diskPreviewBytes > diskPreviewLimit(G)) queuePreviewWrite(trimDiskPreviewCache);

	G.notifierID = Zotero.Notifier.registerObserver({
		notify: async (event, type, ids, extraData) => {
			if (type === "tab") {
				if (event === "select") {
					for (const win of Zotero.getMainWindows()) {
						if (ids.includes(win.Zotero_Tabs?.selectedID)) {
							syncActiveLibraryView(win);
							win.setTimeout(() => syncActiveLibraryView(win), 0);
						}
					}
				}
				return;
			}
			if (type === "item") {
				if (event === "delete" || event === "refresh"
					|| ids.some(itemID => Zotero.Items.get(itemID)?.isRegularItem())) {
					G.citationIndexes.clear();
				}
				if (event === "add") {
					scheduleHighlightExtraction(ids);
					const added = ids.filter(id => {
						const item = Zotero.Items.get(id);
						return item && !item.parentID && !extraData?.[id]?.skipSelect
							&& (item.isRegularItem() || item.isNote() || item.isPDFAttachment());
					});
					if (added.length) {
						for (const [win, st] of G.windows) {
							if (!st.active || !isLibraryTabSelected(win)) continue;
							const collection = collSig(win);
							const pending = st.newItems?.collection === collection ? st.newItems.ids : [];
							st.newItems = { collection, ids: [...added, ...pending] };
						}
					}
				}
				invalidateItemData(ids, extraData);
				updatePreviewsForItemEvent(event, ids, extraData);
				if (event === "add" || event === "modify") {
					for (const itemID of ids) {
						const note = Zotero.Items.get(itemID);
						if (!canSyncNoteRelations(note)) continue;
						// Run after the notification so our own saves can notify Zotero too.
						G.noteRelationWrites = G.noteRelationWrites
							.then(() => syncNoteRelations(Zotero.Items.get(itemID)))
							.catch(error => Zotero.logError(error));
					}
				}
			}
			for (const [win, st] of G.windows) {
				if (!st.active) continue;
				scheduleRender(win, 600);
			}
		},
	}, ["item", "collection-item", "item-tag", "tag", "tab"], "gallery-notes-view");

	for (const type of READER_COLOR_EVENTS) {
		Zotero.Reader.registerEventListener(type, watchReaderColorLabels, id);
	}
	Zotero.Reader.registerEventListener("renderToolbar", mountReaderCitations, id);
	for (const reader of Zotero.Reader._readers || []) {
		watchReaderColorLabels({ doc: reader._iframeWindow?.document });
		mountReaderCitations({ reader });
	}
	G.settingsObserver = Zotero.Prefs.registerObserver(TramaSettings.key, applySettings);
	try {
		await Zotero.PreferencePanes.register({
			pluginID: id,
			id: "trama-settings",
			label: "Trama",
			src: "settings.xhtml",
			scripts: ["settings.js", "settings-pane.js"],
			stylesheets: ["settings-pane.css"],
		});
	}
	catch (e) {
		Zotero.logError(e);
	}
	for (const win of Zotero.getMainWindows()) onMainWindowLoad({ window: win });
}

async function shutdown() {
	if (!G) return;
	for (const type of READER_COLOR_EVENTS) {
		Zotero.Reader.unregisterEventListener(type, watchReaderColorLabels);
	}
	for (const { cleanup } of G.readerColorLabels.values()) cleanup();
	Zotero.Reader.unregisterEventListener("renderToolbar", mountReaderCitations);
	for (const { cleanup } of G.readerCitations.values()) cleanup();
	if (G.notifierID) Zotero.Notifier.unregisterObserver(G.notifierID);
	await G.noteRelationWrites;
	if (G.settingsObserver) Zotero.Prefs.unregisterObserver(G.settingsObserver);
	for (const win of [...G.windows.keys()]) onMainWindowUnload({ window: win });
	G.manifestClosing = true;
	await queuePreviewWrite(saveDiskManifest);
	G = null;
}
