/* Trama for Zotero - Gallery & Notes View */

var G = null;

const NS_HTML = "http://www.w3.org/1999/xhtml";
const CARD_STEP = 300;
const MAX_MEMORY_PREVIEWS = 450;
const MAX_DISK_PREVIEWS = 2000;
const MAX_PREVIEW_LOOKUPS = 4;
const BACKGROUND_PREVIEW_DELAY = 900;
const MAC_PREVIEW_TIMEOUT = 3000;
const WINDOWS_PREVIEW_TIMEOUT = 6000;
const MAX_RETAINED_PREVIEWS = 96;
var TramaSettings;

const STR = {
	en: {
		toggle: "Gallery view", items: "Items", notes: "Notes", annotations: "Annotations",
		empty: "Nothing to show here.", more: "Show more", untitled: "(untitled)",
		standalone: "Standalone note", page: "p.",
		selected: "selected", dragLabel: "annotations",
		childNote: "Note", childNotes: "Notes",
		openChildNote: "Open note in the right pane",
		preview: "Preview", copyAnnotation: "Copy as text", copiedAnnotation: "Copied",
		changeAnnotationColor: "Change annotation color",
		pinNote: "Pin note", unpinNote: "Unpin note", pinnedNote: "Pinned note",
		resizePinnedNote: "Resize pinned note",
		noteBack: "Previous note", noteForward: "Next note", noteHistory: "Note history",
		recentNotes: "Recent notes",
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
		extractEmpty: "No text annotations in this PDF.",
		extractRules: "The note already has horizontal rules that would make the extracted block ambiguous.",
		dropDone: "PDF added.",
		dropFail: "Import failed. See the debug log.",
		noteDropFailed: "Could not insert the dragged content into the note.",
		linkNote: "Link a standalone note", linkNoteEmpty: "No matching notes",
		linkNoteLoading: "Loading notes…",
		linkNoteRelationFailed: "The link was inserted, but the notes could not be added to Related.",
	},

	it: {
		toggle: "Vista a schede", items: "Elementi", notes: "Note", annotations: "Annotazioni",
		empty: "Niente da mostrare.", more: "Mostra altri", untitled: "(senza titolo)",
		standalone: "Nota indipendente", page: "p.",
		selected: "selezionate", dragLabel: "annotazioni",
		childNote: "Nota", childNotes: "Note",
		openChildNote: "Apri la nota nel pannello di destra",
		preview: "Anteprima", copyAnnotation: "Copia come testo", copiedAnnotation: "Copiato",
		changeAnnotationColor: "Cambia colore dell’annotazione",
		pinNote: "Fissa nota", unpinNote: "Sblocca nota", pinnedNote: "Nota fissata",
		resizePinnedNote: "Ridimensiona la nota fissata",
		noteBack: "Nota precedente", noteForward: "Nota successiva", noteHistory: "Cronologia delle note",
		recentNotes: "Note recenti",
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
		extractEmpty: "Questo PDF non contiene annotazioni testuali.",
		extractRules: "La nota contiene già linee orizzontali che renderebbero ambiguo il blocco da aggiornare.",
		dropDone: "PDF aggiunto.",
		dropFail: "Importazione non riuscita. Vedi il registro di debug.",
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
  justify-content: space-between;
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
  margin: 8px 12px 4px 0;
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
 * On macOS and Windows, render outside Zotero. Other platforms use its native preview.
 * A single render queue and two cache levels cover visible and idle requests. */

function ensurePreviewElement(win) {
	if (win.customElements.get("attachment-preview")) return true;
	try {
		Services.scriptloader.loadSubScript("chrome://zotero/content/elements/attachmentPreview.js", win);
	}
	catch (e) {
		Zotero.debug("[gallery-notes-view] attachment-preview unavailable: " + e);
	}
	return !!win.customElements.get("attachment-preview");
}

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
			state.diskManifest = manifest;
			return manifest;
		})().catch(error => {
			state.diskManifestLoad = null;
			throw error;
		});
	}
	return state.diskManifestLoad;
}

async function saveDiskManifest() {
	if (!G || !G.diskManifest) return;
	try {
		const path = getPreviewManifestPath();
		await IOUtils.writeUTF8(path, JSON.stringify(G.diskManifest), { tmpPath: path + ".tmp" });
	}
	catch (e) {
		Zotero.logError(e);
	}
}

function scheduleManifestSave() {
	if (!G) return;
	const state = G;
	const t = ++state.manifestToken;
	Zotero.Promise.delay(1000).then(() => {
		if (G === state && t === state.manifestToken) return queuePreviewWrite(saveDiskManifest);
	});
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
			delete manifest[cacheKey];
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
	const manifest = await ensureDiskCacheLoaded();

	if (invalidated()) return;
	const file = fileNameForCacheKey(cacheKey);
	const filePath = PathUtils.join(getPreviewCacheDir(), file);
	try {
		await IOUtils.write(filePath, extracted.bytes ?? base64ToBytes(extracted.src), { tmpPath: filePath + ".tmp" });
		if (invalidated()) {
			await IOUtils.remove(filePath);
			return;
		}
		for (const k of Object.keys(manifest)) {
			if (k === cacheKey || !matchesPreviewID(k, id)) continue;
			const oldFile = manifest[k]?.file;
			delete manifest[k];
			if (oldFile) {
				try { await IOUtils.remove(PathUtils.join(getPreviewCacheDir(), oldFile)); } catch (e) { }
			}
		}
		manifest[cacheKey] = {
			file,
			ratio: extracted.ratio || 0.75,
			lastUsed: Date.now(),
		};

		const keys = Object.keys(manifest);
		if (keys.length > MAX_DISK_PREVIEWS) {
			keys.sort((a, b) => (manifest[a].lastUsed || 0) - (manifest[b].lastUsed || 0));
			const toRemove = keys.slice(0, keys.length - MAX_DISK_PREVIEWS);
			for (const k of toRemove) {
				const oldFile = manifest[k]?.file;
				delete manifest[k];
				if (oldFile) {
					try { await IOUtils.remove(PathUtils.join(getPreviewCacheDir(), oldFile)); } catch (e) { }
				}
			}
		}
		await saveDiskManifest();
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
	const matches = key => ids.some(id => matchesPreviewID(key, id));
	for (const key of state.previewCache.keys()) {
		if (matches(key)) state.previewCache.delete(key);
	}
	queuePreviewWrite(async () => {
		const manifest = await ensureDiskCacheLoaded();
		let changed = false;
		for (const key of Object.keys(manifest)) {
			if (!matches(key)) continue;
			const file = manifest[key]?.file;
			delete manifest[key];
			changed = true;
			if (file) {
				try { await IOUtils.remove(PathUtils.join(getPreviewCacheDir(), file)); } catch (e) { }
			}
		}
		if (changed) await saveDiskManifest();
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

// Copies page 1 from Zotero's internal reader into a small JPEG. The canvas lives in the
// reader's iframe, not inside <attachment-preview>, and appears a bit after render().
async function extractPreviewDataURL(win, previewEl, canceled, timeout = 4000) {
	const state = G;
	if (state.previewExtractionSupport === "unsupported") return null;
	const t0 = Date.now();
	let missingReaderProperty = false;
	while (Date.now() - t0 < timeout) {
		if (canceled() || !previewEl.isConnected) return null;
		try {
			const reader = previewEl._reader;
			const internalReader = reader?._internalReader;
			const primaryView = internalReader?._primaryView;
			const w = primaryView?._iframeWindow;
			// A declared property can still be empty while the native reader loads.
			missingReaderProperty = !("_reader" in previewEl)
				|| (reader != null && !("_internalReader" in reader))
				|| (internalReader != null && !("_primaryView" in internalReader))
				|| (primaryView != null && !("_iframeWindow" in primaryView));
			const readerDoc = w?.document;
			if (readerDoc) state.previewExtractionSupport = "supported";
			const page = readerDoc?.querySelector('.page[data-page-number="1"]');
			const canvas = page?.querySelector("canvas");
			if (page && page.dataset.loaded === "true" && canvas && canvas.width > 0 && canvas.height > 0) {
				const scale = Math.min(1, 360 / canvas.width);
				const out = win.document.createElementNS(NS_HTML, "canvas");
				out.width = Math.max(1, Math.round(canvas.width * scale));
				out.height = Math.max(1, Math.round(canvas.height * scale));
				const ctx = out.getContext("2d");
				ctx.fillStyle = "#fff"; // JPEG has no alpha
				ctx.fillRect(0, 0, out.width, out.height);
				ctx.drawImage(canvas, 0, 0, out.width, out.height);
				const src = out.toDataURL("image/jpeg", 0.82);
				if (src.length > 100) return { src, ratio: canvas.width / canvas.height };
			}
		}
		catch (e) {
			Zotero.debug("[gallery-notes-view] extract failed: " + e);
		}
		await Zotero.Promise.delay(100);
	}
	if (missingReaderProperty && !canceled() && previewEl.isConnected && previewEl.dataset.previewStatus === "success"
		&& state.previewExtractionSupport === "unknown") {
		state.previewExtractionSupport = "unsupported";
		Zotero.debug("[gallery-notes-view] reader document unavailable; using native previews for this session");
	}
	return null;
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
			if (e.isIntersecting) startPreview(win, st, e.target, { recheck: Boolean(e.target._gnvRequest?.background) });
			else stopPreview(st, e.target, { retainImage: true });
		}
	}, { root: st.itemsGrid, rootMargin: "300px 0px" });
}

function stopBackgroundPreviews(st) {
	const win = st.host.ownerDocument.defaultView;
	if (st.backgroundPreviewTimer != null) win.clearTimeout(st.backgroundPreviewTimer);
	if (st.backgroundPreviewIdle != null) win.cancelIdleCallback(st.backgroundPreviewIdle);
	st.backgroundPreviewTimer = null;
	st.backgroundPreviewIdle = null;
	const request = G?.backgroundPreview;
	if (request?.st === st) request.abort.abort();
}

function finishBackgroundPreview(request) {
	if (!request.background) return;
	if (G?.backgroundPreview === request) G.backgroundPreview = null;
	if (request.cover._gnvRequest === request) request.cover._gnvRequest = null;
}

function scheduleBackgroundPreviews(win, st) {
	if (st.backgroundPreviewTimer != null || st.backgroundPreviewIdle != null
		|| !st.active || st.tab !== "items" || !G?.settings.items.covers) return;
	st.backgroundPreviewTimer = win.setTimeout(() => {
		st.backgroundPreviewTimer = null;
		st.backgroundPreviewIdle = win.requestIdleCallback(() => {
			st.backgroundPreviewIdle = null;
			if (G?.windows.get(win) !== st || !st.active || st.tab !== "items"
				|| !G.settings.items.covers || G.previewExtractionSupport === "unsupported") return;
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
			for (const { _gnvCover: cover } of st.itemsGrid.children) {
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
		const visible = state.previewLookups.findIndex(visiblePreview);
		const [request] = state.previewLookups.splice(Math.max(0, visible), 1);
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
	const request = { win, st, cover, abort, force, retried, background };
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
	if (request.background || request.retried || request.stale()) return;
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
		clearPreview(st, cover);
		return;
	}

	const state = G;
	const id = attachmentPreviewID(att);
	if (force) {
		clearPreview(st, cover);
		await invalidatePreviewCache([id]);
		if (stale()) return;
	}
	const revision = state.previewRevisions.get(id);
	const invalidated = () => G !== state || state.previewRevisions.get(id) !== revision;
	const cacheKey = await cacheKeyForAttachment(att);
	if (stale() || invalidated()) return;
	if (!cacheKey) {
		clearPreview(st, cover);
		return;
	}
	if (cover._gnvPreviewKey === cacheKey) return;
	clearPreview(st, cover);

	// A manual refresh or deletion may still be removing this attachment's old JPEG.
	await state.previewInvalidations.get(id);
	if (stale() || invalidated()) return;
	if (request.background) {
		const manifest = await ensureDiskCacheLoaded().catch(() => null);
		if (stale() || invalidated() || state.previewCache.has(cacheKey) || manifest?.[cacheKey]?.file) return;
		return queuePreviewRender(state, cacheKey, id, att, revision, request);
	}
	const cached = await getPersistentPreview(cacheKey, () => stale() || invalidated());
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
	if (request.force) state.failedPreviewKeys.delete(cacheKey);
	if (state.failedPreviewKeys.has(cacheKey)) return false;
	if (!request.background) state.backgroundPreview?.abort.abort();
	let job = state.previewJobs.get(cacheKey);
	if (!job || job.revision !== revision) {
		job = { cacheKey, id, att, revision, requests: new Set() };
		job.invalidated = () => G !== state || state.previewRevisions.get(id) !== revision;
		state.previewJobs.set(cacheKey, job);
	}
	job.requests.add(request);
	runPreviewRenders(state).catch(e => Zotero.logError(e));
	return true;
}

function visiblePreview({ cover, st }) {
	if (!st.active || st.tab !== "items") return false;
	const card = cover.getBoundingClientRect();
	const grid = st.itemsGrid.getBoundingClientRect();
	return card.bottom > grid.top && card.top < grid.bottom;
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
					state.previewJobs.delete(job.cacheKey);
					continue;
				}
				const visible = [...job.requests].find(visiblePreview);
				pending.push({ job, request: visible || job.requests.values().next().value, visible: !!visible });
			}
			const next = pending.find(entry => entry.visible) || pending[0];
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
			if (!next.job.requests.size && state.previewJobs.get(next.job.cacheKey) === next.job) {
				state.previewJobs.delete(next.job.cacheKey);
			}
		}
	}
	finally {
		state.renderingPreview = false;
	}
}

// A detached Zotero preview can stop receiving iframe load events before
// its render promise settles. Release the queue when its card is canceled.
async function renderNativePreview(win, el, signal) {
	let timer;
	let cancel;
	try {
		const interrupted = new Promise(resolve => {
			cancel = () => resolve(false);
			signal.addEventListener("abort", cancel, { once: true });
			timer = win.setTimeout(cancel, 8000);
		});
		return await Promise.race([el.render().then(() => true), interrupted]);
	}
	finally {
		signal.removeEventListener("abort", cancel);
		win.clearTimeout(timer);
	}
}

function failPreviewJob(job) {
	for (const request of job.requests) retryPreview(request);
	job.requests.clear();
}

async function previewProcessOptions(path, dest) {
	if (Zotero.isMac) {
		return {
			command: "/usr/bin/nice",
			arguments: ["-n", "15", "/usr/bin/sips", "-s", "format", "jpeg",
				"-s", "formatOptions", "82", "-Z", "480", path, "--out", dest],
		};
	}

	G.windowsPreviewCommand ??= Zotero.File.getContentsFromURLAsync(G.rootURI + "windows-preview.ps1").then(script => {
		// Windows PowerShell expects UTF-16LE for -EncodedCommand.
		let bytes = "";
		for (let i = 0; i < script.length; i++) {
			const code = script.charCodeAt(i);
			bytes += String.fromCharCode(code & 255, code >> 8);
		}
		return btoa(bytes);
	});
	const script = await G.windowsPreviewCommand;
	return {
		command: PathUtils.join(Services.dirsvc.get("SysD", Ci.nsIFile).path,
			"WindowsPowerShell", "v1.0", "powershell.exe"),
		arguments: ["-NoLogo", "-NoProfile", "-NonInteractive", "-WindowStyle", "Hidden", "-EncodedCommand", script],
		environmentAppend: true,
		environment: { TRAMA_PREVIEW_INPUT: path, TRAMA_PREVIEW_OUTPUT: dest },
	};
}

async function extractExternalPreview(job, request) {
	const { win, abort, stale } = request;
	const path = await job.att.getFilePathAsync();
	if (!path || stale() || job.invalidated()) return null;
	await ensureDiskCacheLoaded();
	if (stale() || job.invalidated()) return null;

	const dest = PathUtils.join(getPreviewCacheDir(), `render-${Zotero.Utilities.randomString(16)}.jpg`);
	const { Subprocess } = ChromeUtils.importESModule("resource://gre/modules/Subprocess.sys.mjs");
	let process;
	let timer;
	const cancel = () => { void process.kill(0).catch(error => Zotero.logError(error)); };
	try {
		const options = await previewProcessOptions(path, dest);
		if (stale() || job.invalidated()) return null;
		process = await Subprocess.call(options);
		abort.signal.addEventListener("abort", cancel, { once: true });
		if (stale() || job.invalidated()) cancel();
		else timer = win.setTimeout(cancel, Zotero.isWin ? WINDOWS_PREVIEW_TIMEOUT : MAC_PREVIEW_TIMEOUT);
		const { exitCode } = await process.wait();
		if (exitCode !== 0 || stale() || job.invalidated()) return null;
		const { size } = await IOUtils.stat(dest);
		if (size < 4 || size > 512 * 1024) return null;
		const bytes = await IOUtils.read(dest);
		return bytes[0] === 0xff && bytes[1] === 0xd8 ? bytes : null;
	}
	finally {
		abort.signal.removeEventListener("abort", cancel);
		win.clearTimeout(timer);
		if (process) await Promise.allSettled([process.stdin.close(), process.stdout.close()]);
		await IOUtils.remove(dest, { ignoreAbsent: true }).catch(error => Zotero.logError(error));
	}
}

async function renderExternalPreviewJob(job, request) {
	const state = G;
	let bytes;
	try {
		bytes = await extractExternalPreview(job, request);
	}
	catch (error) {
		Zotero.logError(error);
	}
	if (request.stale() || job.invalidated()) {
		job.requests.delete(request);
		return;
	}
	if (!bytes) {
		state.failedPreviewKeys.add(job.cacheKey);
		if (state.failedPreviewKeys.size > MAX_DISK_PREVIEWS) {
			state.failedPreviewKeys.delete(state.failedPreviewKeys.values().next().value);
		}
		job.requests.clear();
		return;
	}
	publishPreview(job, { src: bytesToDataURL(bytes) }, bytes);
}

function publishPreview(job, entry, bytes) {
	putPreviewCache(job.cacheKey, entry);
	queuePreviewWrite(() => putPersistentPreview(job.id, job.cacheKey, { ...entry, bytes }, job.invalidated));
	for (const consumer of job.requests) {
		if (consumer.stale() || consumer.background) continue;
		mountCachedPreview(consumer.win, consumer.st, consumer.cover, entry);
		consumer.cover._gnvPreviewKey = job.cacheKey;
	}
	job.requests.clear();
}

async function renderPreviewJob(job, request) {
	if (Zotero.isMac || Zotero.isWin) return renderExternalPreviewJob(job, request);
	const { win, st, cover, stale } = request;
	const { att, cacheKey, invalidated } = job;
	if (!ensurePreviewElement(win)) {
		job.requests.delete(request);
		return;
	}
	const el = win.document.createXULElement("attachment-preview");
	el.setAttribute("tabindex", "-1");
	el.classList.add("gnv-preview-surface");
	cover.append(el);
	st.live.add(el);
	cover._gnvEl = el;
	try {
		el.disableResize = false;
		el.item = att;
		const rendered = await renderNativePreview(win, el, request.abort.signal);
		if (stale() || invalidated() || !el.isConnected) {
			job.requests.delete(request);
			return;
		}
		if (!rendered || el.dataset.previewStatus === "fail") {
			failPreviewJob(job);
			return;
		}
		const extracted = await extractPreviewDataURL(win, el, () => stale() || invalidated());
		if (stale() || invalidated() || !el.isConnected) {
			job.requests.delete(request);
			return;
		}
		if (!extracted) {
			if (request.background) {
				job.requests.delete(request);
				return;
			}
			if (el.dataset.previewStatus !== "success") {
				failPreviewJob(job);
				return;
			}
			// Keep a successful native preview when its canvas could not be copied.
			cover._gnvPreviewKey = cacheKey;
			el.classList.add("gnv-preview-ready");
			job.requests.delete(request);
			return;
		}
		clearPreview(st, cover);
		publishPreview(job, extracted);
	}
	finally {
		if (cover._gnvEl === el && (!cover._gnvPreviewKey || invalidated())) {
			clearPreview(st, cover);
		}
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

	return { type: "li", text: ownText, children: childLists };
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
					h(doc, "span", { class: "gnv-summary-marker", "aria-hidden": "true" }, markerText),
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

	const card = h(doc, "div", { class: "gnv-card gnv-item-card" }, cover);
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
	if (signature === card._gnvSignature) return;
	const readingColor = itemReadingColor(item);
	if (readingColor) card.style.setProperty("--gnv-reading-color", readingColor);
	else card.style.removeProperty("--gnv-reading-color");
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
	const tag = ["#read", "#reading", "#toRead"]
		.map(name => itemHasTag(item, name)).find(Boolean);
	if (!tag) return "";
	const status = tag.toLowerCase();
	const custom = G.settings.quickTags.buttons;
	const defaults = TramaSettings.defaults.quickTags.buttons;
	return Zotero.Tags.getColor(item.libraryID, tag)?.color
		|| custom.find(entry => entry.tag.toLowerCase() === status)?.color
		|| defaults.find(entry => entry.tag.toLowerCase() === status)?.color;
}

function supportsQuickTags(item) {
	return item && (item.isRegularItem() || (item.isNote() && !item.parentID));
}

// Older records may contain multiple states. Use a single state consistently in the view.
const READING_STATE_PRIORITY = ["read", "reading", "toRead", "unread"];

function getReadingState(tags, stateTags) {
	return READING_STATE_PRIORITY.find(state => stateTags[state].some(tag => tags.has(tag))) || "unassigned";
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
		const readingTags = new Set(Object.values(stateTags).flat());
		for (const tag of tags) {
			if (readingTags.has(tag)) item.removeTag(tag);
		}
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

async function cycleItemQualityRating(win, item) {
	if (!supportsQuickTags(item)) return;
	if (!Zotero.Libraries.get(item.libraryID).editable) {
		return showMessage("#Q1–#Q3", s("dropReadOnly"));
	}

	const current = getItemQualityRating(item);
	const next = (current + 1) % 4; // 0 -> 1 (#Q3) -> 2 (#Q2) -> 3 (#Q1) -> 0

	// Rimuove eventuali tag di qualità precedenti per evitare conflitti
	for (const entry of QUALITY_RATING_TAGS) {
		if (!entry) continue;
		for (const t of item.getTags()) {
			if ((t.tag || "").trim().toLowerCase() === entry.tag.toLowerCase()) {
				item.removeTag(t.tag);
			}
		}
	}

	if (next > 0) {
		const target = QUALITY_RATING_TAGS[next];
		item.addTag(target.tag);
		try {
			if (!Zotero.Tags.getColor(item.libraryID, target.tag)) {
				await Zotero.Tags.setColor(item.libraryID, target.tag, target.color);
			}
		}
		catch (e) {
			Zotero.debug("[gallery-notes-view] rating tag color setup skipped: " + e);
		}
	}

	await item.saveTx();

	const st = G && G.windows.get(win);
	if (st && st.active) {
		scheduleRender(win, 50);
	}
}

function itemCardActions(win, item, ratingBar) {
	const tags = quickTagBar(win, item);
	return (ratingBar || tags) ? h(win.document, "div", { class: "gnv-card-actions" }, ratingBar, tags) : null;
}

function quickRatingBar(win, item) {
	if (!supportsQuickTags(item)) return null;
	const doc = win.document;
	const rating = getItemQualityRating(item);
	const info = rating > 0 ? QUALITY_RATING_TAGS[rating] : null;
	const title = info ? info.label : "#Q3 / #Q2 / #Q1";

	const marks = [1, 2, 3].map(level => h(doc, "span", {
		class: "gnv-rating-mark",
		"aria-hidden": "true",
	}, level <= rating ? icon(doc, "star") : h(doc, "span", { class: "gnv-rating-dot" })));

	const btn = h(doc, "button", {
		type: "button",
		class: "gnv-item-rating-btn",
		title,
		"aria-label": title,
	}, marks);

	btn.addEventListener("mousedown", (ev) => ev.stopPropagation());
	btn.addEventListener("click", (ev) => {
		ev.preventDefault();
		ev.stopPropagation();
		cycleItemQualityRating(win, item).catch(e => Zotero.logError(e));
	});
	btn.addEventListener("dblclick", (ev) => ev.stopPropagation());

	return h(doc, "div", { class: "gnv-item-quick-rating" }, btn);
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

async function onEmptyItemsPDFDrop(win, st, paths) {
	if (!st.active || st.tab !== "items" || st.itemsFooterKey !== "empty" || st.importingPDF) return;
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
	const searchBox = win.document.getElementById("zotero-tb-search")?.searchTextbox;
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
		st.pendingReveal = id;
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
	const editor = win.document.getElementById("zotero-note-editor");
	if (!itemPane || !editor || note.deleted) return false;
	if (itemPane.collapsed) {
		itemPane.collapsed = false;
		pane.updateLayoutConstraints?.();
	}
	// Select visible notes without clearing filters. For notes outside the
	// current results, use Zotero's own editor without changing the item list.
	await pane.itemsView.selectItems([note.id], true);
	if (!st.active || win.Zotero_Tabs.selectedID !== "zotero-pane") return false;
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
	const editor = win.document.getElementById("zotero-note-editor");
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
	if (!history || history.navigating || win.Zotero_Tabs.selectedID !== "zotero-pane") return;
	const pane = win.ZoteroPane.itemPane;
	const editor = win.document.getElementById("zotero-note-editor");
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
				refreshExisting = notes.editable && !result.created;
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

function buildNoteExtraction(doc, pdf) {
	const result = doc.createDocumentFragment();
	result.append(h(doc, "hr"));

	const groups = new Map();
	const annotations = pdf.getAnnotations().sort((a, b) =>
		(a.annotationSortIndex || "").localeCompare(b.annotationSortIndex || ""));
	for (const annotation of annotations) {
		if (!annotation.annotationText?.trim() && !annotation.annotationComment?.trim()) continue;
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
			if (page) line.append(text ? " " : "", "(" + s("page") + " " + page + ")");
			if (comment) line.append(text || page ? " " : "", h(doc, "em", {}, comment));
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

async function writeReaderExtraction(win, refresh, { automatic = false, targetEditor, editorIsCurrent } = {}) {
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

	const errorKey = await Zotero.DB.executeTransaction(async () => {
		if (!current()) return;
		const latestHTML = liveHTML();
		if (typeof latestHTML !== "string") return "extractFailed";
		const parsed = readNoteExtraction(win, latestHTML, note);
		if (parsed.invalid || parsed.source !== original.source) return "extractInvalid";
		if (parsed.outsideRules || (!refresh && parsed.rules.length)) return "extractRules";
		const { doc, root } = parsed;
		const block = buildNoteExtraction(doc, pdf);
		if (refresh) {
			root.insertBefore(block, parsed.blocks[0]);
			for (const node of parsed.blocks) node.remove();
			ensureExtractionHeading(doc, root, parent);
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
		if (!splitBlocks && !nodes.some(node => node.nodeType === 1 && node.matches("ul, ol"))) {
			appendItem(...nodes);
			continue;
		}
		let inline = null;
		for (const node of nodes) {
			if (node.nodeType === 1 && node.matches("ul, ol")) {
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

function bulletDropPosition(view, coordinates) {
	const hit = view?.posAtCoords(coordinates);
	if (!hit) return null;
	const position = view.state.doc.resolve(hit.pos);
	// In an existing list, insert a peer list so an ordered item cannot swallow the bullet.
	for (let depth = 1; depth <= position.depth; depth++) {
		if (["ordered_list", "bullet_list"].includes(position.node(depth).type.name)) return position.after(1);
	}
	return hit.pos;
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

async function relateLinkedNotes(source, destination) {
	if (!source.id || source.id === destination.id || source.libraryID !== destination.libraryID) return;
	await Zotero.DB.executeTransaction(async () => {
		if (source.deleted || destination.deleted || !source.isEditable() || !destination.isEditable()) {
			throw new Error("Cannot relate notes that are deleted or read-only");
		}
		const options = { skipDateModifiedUpdate: true };
		if (source.addRelatedItem(destination)) await source.save(options);
		if (destination.addRelatedItem(source)) await destination.save(options);
	});
}

function installNoteLinkMenu(win, editor, doc, isCurrent) {
	let session, popup, timer;
	const frame = () => editor.getCurrentInstance()?._iframeWindow?.wrappedJSObject;
	const view = () => frame()?._currentEditorInstance?._getHistoryView();
	const allowed = () => G?.windows.get(win)?.active && isCurrent(editor) && editor.mode === "edit";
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
		relateLinkedNotes(source, item).catch(error => {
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
		win.clearTimeout(timer);
		if (session) timer = win.setTimeout(paint, 0);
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
		if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || !allowed()
			|| !event.target.closest?.(".ProseMirror")) return;
		const target = view();
		const selection = target?.state.selection;
		if (!selection?.empty || selection.$from.parent.type.spec.code) return;
		const start = selection.$from.start();
		if (selection.from !== start && !/\s/.test(target.state.doc.textBetween(selection.from - 1, selection.from, "", "\ufffc"))) return;
		close();
		const opened = session = { note: editor.item, view: target, start: selection.from, blockStart: start, index: 0 };
		refreshSoon();
		loadNoteLinkChoices(opened.note).then(notes => {
			if (session !== opened) return;
			opened.notes = notes;
			refreshSoon();
		}).catch(error => {
			Zotero.logError(error);
			if (session === opened) close();
		});
	};
	const onPointer = event => {
		if (popup && !popup.contains(event.target)) close();
	};
	// Both the hyperlink popup and keyboard activation send this editor message.
	// Handle it before Zotero's openURL listener invokes zotero://select.
	const editorWindow = doc.defaultView;
	const openNoteLink = event => {
		const st = G?.windows.get(win);
		if (!st?.active || win.Zotero_Tabs.selectedID !== "zotero-pane" || !isCurrent(editor)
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
			if (!st.active || win.Zotero_Tabs.selectedID !== "zotero-pane") return;
			recordPaneNote(win, st, source);
			return showNoteInCurrentView(win, st, note);
		}).catch(error => Zotero.logError(error));
	};
	const listeners = { keydown, input: refreshSoon, selectionchange: refreshSoon, mousedown: onPointer, focusout: close };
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
	const libraryEditors = ({ forMarkerStyling = false } = {}) => {
		const st = G?.windows.get(win);
		if (!st?.active || win.Zotero_Tabs.selectedID !== "zotero-pane") return [];
		const inNotes = st.tab === "notes";
		if (!inNotes && !forMarkerStyling) return [];
		const pane = win.ZoteroPane.itemPane;
		const library = pane?.mode === "note" && !pane.collapsed
			? win.document.getElementById("zotero-note-editor") : null;
		const pinned = inNotes && !st.pinnedNotePane.hidden ? st.pinnedNoteEditor : null;
		return [library, pinned].filter(Boolean);
	};
	const editorIsCurrent = editor => activeEditor() === editor || libraryEditors().includes(editor);
	const listenForBulletDrops = (editor, doc) => {
		const dragStart = () => {
			draggedNote = libraryEditors({ forMarkerStyling: true }).includes(editor)
				? { doc, item: editor.item } : null;
		};
		const dragEnd = () => { draggedNote = null; };
		const drop = async event => {
			const { dataTransfer: transfer } = event;
			const source = draggedNote;
			draggedNote = null;
			if (!transfer || transfer.files.length || editor.mode !== "edit"
				|| !libraryEditors({ forMarkerStyling: true }).includes(editor)) return;
			const cardDrop = transfer.getData("application/x-gnv-annotation-id");
			if (!cardDrop && (!source?.item?.id || source.doc === doc)) return;
			const instance = editor.getCurrentInstance();
			const note = editor.item;
			const frame = instance?._iframeWindow?.wrappedJSObject;
			const getView = () => frame?._currentEditorInstance?._getHistoryView();
			const view = getView();
			if (!note?.id || !view || !doc.querySelector(".ProseMirror")?.contains(event.target)) return;
			const coordinates = Components.utils.cloneInto({ left: event.clientX, top: event.clientY }, frame);
			if (bulletDropPosition(view, coordinates) === null) return;
			const annotationData = cardDrop && transfer.getData("zotero/annotation");
			const html = !cardDrop && transfer.getData("text/html");
			const plain = !cardDrop && transfer.getData("text/plain");
			if (!annotationData && !html && !plain) return;
			event.preventDefault();
			event.stopImmediatePropagation();
			try {
				let list;
				if (annotationData) {
					const annotations = JSON.parse(annotationData);
					await instance.importImages(annotations);
					list = droppedBulletList(win, annotations.map(annotation =>
						Zotero.EditorInstanceUtilities.serializeAnnotations([annotation]).html));
				}
				else {
					const textHTML = html || h(win.document, "p", {}, plain).outerHTML;
					list = droppedBulletList(win, [textHTML], { splitBlocks: true });
					await copyDroppedNoteImages(list, source.item, note);
				}
				if (!list.children.length || editor.item !== note || editor.getCurrentInstance() !== instance
					|| !libraryEditors({ forMarkerStyling: true }).includes(editor)) return;
				const position = bulletDropPosition(getView(), coordinates);
				if (position !== null) instance._postMessage({ action: "insertHTML", pos: position, html: list.outerHTML });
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
		if (win.Zotero_Tabs.selectedID === "zotero-pane" && !editorIsCurrent(editor)) return;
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

	const colorMarkers = entry => {
		const { doc } = entry;
		const rule = ":is(hr, div:has(> hr:only-child))";
		const list = `${rule} ~ ul:has(~ ${rule})`;
		const colors = new Map();
		for (const marker of doc.querySelectorAll(`${list} > li > p:first-child > span:first-child[style]`)) {
			if (marker.textContent === "\u2060" && marker.style.color) {
				colors.set(marker.getAttribute("style"), marker.style.color);
			}
		}
		if (!entry.markerStyles && colors.size) {
			entry.markerStyles = h(doc, "style");
			doc.head.append(entry.markerStyles);
		}
		if (!entry.markerStyles) return;
		const css = Array.from(colors, ([style, color]) =>
			`${list} > li:has(> p:first-child > span:first-child[style=${JSON.stringify(style)}])::marker { color: ${color}; font-size: 1.45em; }`
		).join("\n");
		if (entry.markerStyles.textContent !== css) entry.markerStyles.textContent = css;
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
		const active = activeEditor();
		collapseNoteTagsOnOpen(active);
		if (active) editors.add(active);
		for (const editor of libraryEditors({ forMarkerStyling: true })) editors.add(editor);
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
					colorMarkers(entry);
				});
				watchedEditors.set(editor, entry);
				entry.observer.observe(doc.documentElement, {
					childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["style"],
				});
				colorMarkers(entry);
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

	for (const [color, entries] of groups) {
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
					style: `border-top:6px solid ${headerColor}`
				},
				`${title} (${entries.length})`
			),
			body
		);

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
		// Unknown tags (wrappers, spans, links) are unwrapped: only their content is kept.
		return NOTE_TAGS.has(tag) ? [h(doc, tag, {}, kids)] : kids;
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

	st.previewOverlay.replaceChildren(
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
				noteTags.map(t => h(doc, "span", { class: "gnv-tag" }, t)))
		)
	);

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
		? win.document.getElementById("zotero-note-editor")?.item : null;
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
	json.attachmentItemID = att.id;
	return json;
}

function onAnnotationDragStart(win, st, card, ev) {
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
	dt.setData(
		"application/x-gnv-annotation-id",
		String(card._gnv.ann.id)
	);

	dt.setData(
		"application/x-gnv-current-color",
		card._gnv.ann.annotationColor || "#ffd400"
	);
	dt.effectAllowed = "copy";
	dt.setData("zotero/annotation", JSON.stringify(payload));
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

function watchReaderColorLabels({ reader, doc = reader?._iframeWindow?.document }) {
	if (!G || !doc?.defaultView || !doc.body || G.readerColorLabels.has(doc)) return;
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
	const observer = new doc.defaultView.MutationObserver(() => refresh());
	const cleanup = () => {
		observer.disconnect();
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
	doc.defaultView.addEventListener("pagehide", cleanup, { once: true });
	state.readerColorLabels.set(doc, { update, cleanup });
	update();
}

function saveFilters(st, tab) {
	if (!G.settings.navigation.filters) return;
	const key = TramaSettings.prefix + "filters";
	const filters = TramaSettings.readJSON(key, {});
	const keys = tab === "reading" ? ["hiddenReadingStates"]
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
		hiddenReadingStates: Array.isArray(saved.hiddenReadingStates)
			? [...new Set(saved.hiddenReadingStates.filter(state => Object.hasOwn(TramaSettings.readingStates, state)))]
			: [],
	};
}

function filterPapersByReadingStatus(items, hiddenStates, stateTags) {
	if (!hiddenStates.length) return items;
	const hidden = new Set(hiddenStates);
	return items.filter(item => {
		if (!item.isRegularItem()) return true;
		const tags = new Set(item.getTags().map(({ tag }) => tag));
		return !hidden.has(getReadingState(tags, stateTags));
	});
}

function makeReadingFilter(win, st) {
	const doc = win.document;
	const summary = h(doc, "summary");
	const boxes = new Map();
	const refresh = () => {
		const count = st.hiddenReadingStates.length;
		summary.textContent = s("readingFilter") + (count ? ` · ${count} ${s(count === 1 ? "readingHiddenOne" : "readingHidden")}` : "");
		for (const [state, box] of boxes) box.checked = !st.hiddenReadingStates.includes(state);
		reset.disabled = !count;
	};
	const apply = () => {
		st.hiddenReadingStates = [...boxes].filter(([, box]) => !box.checked).map(([state]) => state);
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
	const reset = h(doc, "button", { type: "button", class: "gnv-filter-reset", onclick: () => {
		for (const box of boxes.values()) box.checked = true;
		apply();
		summary.focus();
	} }, s("readingShowAll"));
	panel.append(reset);
	refresh();
	return h(doc, "details", { class: "gnv-reading-filter" }, summary, panel);
}

function updateOpenPaperIndicators(select) {
	if (!select) return;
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
		if (attachment?.parentID) openPapers.add(String(attachment.parentID));
	}
	for (const option of select.options) {
		const title = option.dataset.paperTitle;
		if (title === undefined) continue;
		const isOpen = openPapers.has(option.value);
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
	const el = st.filtersEl;
	const doc = el.ownerDocument;
	const annotations = tab === "annotations";
	const isIt = TramaSettings.italian();
	const searchLabel = annotations
		? (isIt ? "Cerca nelle annotazioni" : "Search annotations")
		: (isIt ? "Cerca nelle note" : "Search notes");
	const group = el.querySelector(".gnv-filter-search-group") || h(doc, "div", { class: "gnv-filter-search-group" },
		h(doc, "div", { class: "gnv-filter-search" },
			h(doc, "input", { type: "text", role: "searchbox" }),
			h(doc, "button", { type: "button", hidden: "",
				"aria-label": isIt ? "Cancella ricerca" : "Clear search" }, "×")));
	const search = group.lastElementChild;
	if (annotations) {
		if (!group.contains(st.selInfoEl)) search.before(st.selInfoEl);
	}
	else st.selInfoEl.remove();

	const [input, clear] = search.children;
	const query = st.textQueries[tab];
	input.placeholder = searchLabel;
	input.setAttribute("aria-label", searchLabel);
	if (input.value !== query) input.value = query;
	clear.hidden = !input.value;
	const update = () => {
		if (!st.active || st.tab !== tab) return;
		st.textQueries[tab] = input.value;
		clear.hidden = !input.value;
		st.limits[tab] = CARD_STEP;
		st.otherGrid.scrollTop = 0;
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
	for (const control of [...el.children]) {
		if (control !== group) control.remove();
	}
	group.before(...controls.filter(Boolean));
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

function pollView(win) {
	const st = G && G.windows.get(win);
	if (!st || !st.active) return;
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
function renderItems(win, st, entries, noteSources) {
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

	const shown = entries.slice(0, st.limits.items);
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

	let next = grid.firstChild;
	for (const { item, noteCount, colors } of shown) {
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
			if (card.parentNode === grid && typeof grid.moveBefore === "function") grid.moveBefore(card, next);
			else {
				const cover = card._gnvCover;
				const remount = cover?._gnvEl?.localName === "attachment-preview";
				if (remount) stopPreview(st, cover);
				grid.insertBefore(card, next);
				if (remount) startPreview(win, st, cover);
			}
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
	const footerKey = shown.length ? entries.length - shown.length : "empty";
	if (footerKey !== st.itemsFooterKey) {
		st.itemsFooterKey = footerKey;
		while (next) {
			const node = next;
			next = next.nextSibling;
			node.remove();
		}
		if (!shown.length) {
			const target = h(doc, "div", { class: "gnv-empty gnv-empty-import" }, s("empty"), " ", s("dropEmpty"));
			bindFileDrop(target, paths => onEmptyItemsPDFDrop(win, st, paths));
			grid.append(target);
		}
		else appendMore(doc, win, st, grid, "items", entries.length);
	}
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
		const key = byPaper ? item.parent?.id : (item.ann.annotationColor || "#ffd400").toLowerCase();
		if (!groups.has(key)) {
			groups.set(key, []);
		}
		groups.get(key).push(item);
	}

	const prefs = G.settings.colors;
	const columns = !byPaper && prefs.customOrder
		? TramaSettings.orderedColors([...groups.keys()], prefs.order)
		: groups.keys();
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
					style: `border-top:6px solid ${prefs.display === "name" ? "transparent" : color}`,
					title,
				},
				!byPaper && prefs.display === "swatch"
					? h(doc, "span", { class: "gnv-visually-hidden" }, title)
					: label,
				` (${anns.length})`
			),

			body
		);

		if (byPaper) {
			grid.append(column);
			continue;
		}

		column.addEventListener("dragover", (ev) => {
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

// Aligns the highlighted cards with Zotero's selection. It acts only when that selection changes (or when forced by "reveal"), so that it cannot undo a card click whose selection is still in progress.
function syncSelection(win, st, reveal = false) {
	let selected = [];
	try { selected = win.ZoteroPane.getSelectedItems() || []; }
	catch (e) { return; }

	const first = selected[0] || null;
	if (st.active && selected.length === 1) recordPaneNote(win, st, first);
	if (st.active && st.tab === "notes" && first?.isNote()) {
		const editor = win.document.getElementById("zotero-note-editor");
		if (editor?.item === first) st.libraryNoteTags = collapseNoteTagSection(editor, st.libraryNoteTags);
	}
	else st.libraryNoteTags = null;

	const sig = selected.map(i => i.id).join(",");
	if (!reveal && sig === st.selSig) return;
	st.selSig = sig;

	// Notes, attachments and annotations are traced back to their top-level item.
	let top = first;
	while (top && top.parentItem) top = top.parentItem;

	st.selItem = top ? top.id : null;
	st.selNote = first && first.isNote() ? first.id : null;
	// Scrolling is requested on activation; a request still pending follows the new selection.
	if (reveal || st.pendingReveal != null) st.pendingReveal = st.selItem;

	for (const card of st.itemsGrid.querySelectorAll(".gnv-item-card")) {
		card.classList.toggle("gnv-selected", card._gnvItemID === st.selItem);
	}
	for (const card of st.otherGrid.querySelectorAll(".gnv-note")) {
		card.classList.toggle("gnv-selected", card._gnvNoteID === st.selNote);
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
	const top = filterPapersByReadingStatus(candidates, st.hiddenReadingStates, G.settings.reading);
	const collection = collSig(win);
	const rebuildItems = st.tab === "items" && st.itemsGridCollection !== collection;
	if (rebuildItems && st.itemsGridCollection !== null) {
		st.resetScroll = true;
		st.limits.items = CARD_STEP;
	}
	const { entries, counts } = getViewData(st, top);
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
			const index = top.findIndex(i => i.id === st.pendingReveal);
			if (index >= st.limits.items) {
				st.limits.items = Math.ceil((index + 1) / CARD_STEP) * CARD_STEP;
			}
		}
		for (const { item } of entries.slice(0, st.limits.items)) {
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
				st.tab = name;
				Zotero.Prefs.set(TramaSettings.prefix + "lastTab", name);
				render(win);
			},
		}, s(name), h(doc, "span", { class: "gnv-count" }, counts[name]))));

	const showItems = st.tab === "items";
	const showAnns = st.tab === "annotations";
	renderPinnedNote(win, st);

	if (st.filtersEl) {
		// The filter bar is used by both the Notes and the Annotations tabs.
		st.filtersEl.classList.toggle("gnv-grid-hidden", showItems);
		if (showAnns) renderAnnotationFilters(win, st, anns);
	}

	st.itemsGrid.classList.toggle("gnv-grid-hidden", !showItems);
	st.otherGrid.classList.toggle("gnv-grid-hidden", showItems);
	if (showItems) {
		if (rebuildItems) {
			cancelItemEntrance(st);
			teardownPreviews(st);
			st.itemsGrid.replaceChildren();
			st.itemsFooterKey = null;
		}
		renderItems(win, st, entries, itemNoteSources);
		revealPendingItem(st);
		scheduleBackgroundPreviews(win, st);
		st.itemsGridCollection = collection;
		if (rebuildItems && st.overlay.classList.contains("gnv-visible")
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
	if (!st.overlay.classList.contains("gnv-visible")) fadeOverlay(win, st, true);
}

function scheduleRender(win, delay = 250) {
	const st = G && G.windows.get(win);
	if (!st || !st.active) return;
	win.clearTimeout(st.timer);
	st.timer = win.setTimeout(() => render(win).catch(e => Zotero.logError(e)), delay);
}

function cancelRender(win, st) {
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
		const doc = win.document;
		const targets = new Set(st.host.children);
		targets.delete(st.overlay);
		const tree = doc.getElementById("zotero-items-tree");
		if (tree) targets.add(tree);

		const keepBars = [
			doc.getElementById("zotero-items-toolbar"),
			doc.getElementById("zotero-advanced-search-pane-deck"),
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
	const doc = win.document;
	const bar = doc.getElementById("zotero-items-toolbar");
	if (!st.host || !st.overlay) {
		if (st.overlay) st.overlay.style.top = "0px";
		return;
	}
	const hostRect = st.host.getBoundingClientRect();
	const search = doc.getElementById("zotero-advanced-search-pane-deck");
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
	if (st.noteHistory) st.noteHistory.bar.hidden = !on;
	st.button.setAttribute("checked", on ? "true" : "false");
	if (on) {
		if (!st.overlay.isConnected) {
			st.overlay.inert = true;
			st.overlay.classList.add("gnv-active");
			st.host.appendChild(st.overlay);
		}
		syncOverlayOffset(win, st);
		const refresh = win.ZoteroPane.itemsView?.onRefresh;
		if (refresh !== st.itemsRefresh) {
			st.itemsRefresh?.removeListener(st.onItemsRefresh);
			st.itemsRefresh = refresh;
			refresh?.addListener(st.onItemsRefresh);
		}
		const collection = collSig(win);
		const previousSelection = st.selSig;
		const collectionChanged = collection !== st.collSig;
		st.collSig = collection;
		st.sig = listSig(win);
		syncSelection(win, st);
		if (collectionChanged || st.selSig !== previousSelection) st.pendingReveal = st.selItem;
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
	if (!G || G.windows.has(win)) return;
	const doc = win.document;
	const host = doc.getElementById("zotero-items-pane-content")
		|| doc.getElementById("zotero-items-pane-container");
	const toolbar = doc.getElementById("zotero-items-toolbar");
	if (!host) { Zotero.debug("[gallery-notes-view] items pane not found"); return; }

	const link = doc.createElement("link");
	link.id = "gnv-style";
	link.rel = "stylesheet";
	link.href = G.rootURI + "style.css";
	doc.documentElement.appendChild(link);

	host.classList.add("gnv-host");
	const tabsEl = h(doc, "div", { id: "gnv-tabs" });
	const itemsGrid = h(doc, "div", { id: "gnv-grid-items", class: "gnv-grid" });
	const filtersEl = h(doc, "div", { id: "gnv-annot-filters", class: "gnv-annot-filters gnv-grid-hidden" });
	const otherGrid = h(doc, "div", { id: "gnv-grid-other", class: "gnv-grid gnv-grid-hidden" });
	const selInfoEl = h(doc, "span", { class: "gnv-sel-info" });
	const dragStyle = h(doc, "style", { id: "gnv-drag-style" }, WINDOW_CSS);
	doc.documentElement.appendChild(dragStyle);
	const pinnedNotePane = h(doc, "aside", { id: "gnv-pinned-note", class: "gnv-pinned-note", hidden: "", "aria-label": s("pinnedNote") });
	const pinnedNoteDivider = makePinnedNoteDivider(win, pinnedNotePane);
	const stack = h(doc, "div", { id: "gnv-stack" }, itemsGrid, filtersEl, otherGrid, pinnedNotePane, pinnedNoteDivider);
	const previewOverlay = h(doc, "div", { id: "gnv-preview-overlay", class: "gnv-preview-hidden" });
	previewOverlay.style.setProperty("--gnv-preview-text-scale", G.settings.notes.previewTextSize / 100);
	const tabBar = h(doc, "div", { id: "gnv-tab-bar" }, tabsEl);
	const overlay = h(doc, "div", { id: "gnv-overlay" }, tabBar, stack, previewOverlay);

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

	const st = {
		active: false,
		tab: TramaSettings.initialTab(G.settings),
		viewMode: TramaSettings.initialView(G.settings, "annotations"),
		noteViewMode: TramaSettings.initialView(G.settings, "notes"),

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
		itemsRefresh: null,
		onItemsRefresh: () => {
			if (st.active && st.tab === "items" && collSig(win) !== st.itemsGridCollection) {
				scheduleRender(win, 0);
			}
		},
		itemData: new Map(),
		itemDataParents: new Map(),
		itemsFooterKey: null,
		otherTab: null,
		resetScroll: false,
		sig: "",
		collSig: "",

		poll: null,

		...initialFilters(G.settings),

		selAnn: new Set(),
		selAnchor: "",

		selInfoEl,
		dragStyle,

		host,
		overlay,
		previewOverlay,
		pinnedNotePane,
		pinnedNoteDivider,
		pinnedNoteID: null,
		pinnedNoteEditor: null,
		tabsEl,
		itemsGrid,
		filtersEl,
		otherGrid,
		textQueries: { notes: "", annotations: "" },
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
		pendingReveal: null,
		selSig: null
	};

	const readingFilter = makeReadingFilter(win, st);
	tabBar.append(readingFilter);

	previewOverlay.addEventListener("click", (ev) => {
		if (ev.target === previewOverlay) closeAnnotationQuickLook(st);
	});
	itemsGrid.addEventListener("scroll", () => {
		st.lastPreviewScroll = win.performance.now();
		stopBackgroundPreviews(st);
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
	});
	st.filterResizeObserver.observe(filtersEl, { box: "border-box" });
	const searchDeck = doc.getElementById("zotero-advanced-search-pane-deck");
	if (searchDeck) {
		st.searchResizeObserver = new win.ResizeObserver(resize);
		st.searchResizeObserver.observe(searchDeck);
	}

	const onKeyDown = (ev) => {
		if (!st.active || ev.code !== "Escape") return;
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
		if (st.active && !ev.target.closest?.(".gnv-palette, .gnv-note-color-btn, .gnv-annotation-color-btn")) closeColorPalettes(st);
	};
	win.addEventListener("mousedown", onOutsideMouseDown, true);
	st.listeners.push([win, "mousedown", onOutsideMouseDown, true]);	
	G.windows.set(win, st);
	st.noteHistory = installNoteHistory(win, st);
	st.removeReaderExtraction = installReaderExtraction(win);
}

function onMainWindowUnload({ window: win }) {
	const st = G && G.windows.get(win);
	if (!st) return;
	st.active = false;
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
	for (const { update } of G.readerColorLabels.values()) update();
	if (previous.navigation.filters && !settings.navigation.filters) {
		Zotero.Prefs.clear(TramaSettings.prefix + "filters");
	}
	for (const [win, st] of G.windows) {
		st.previewOverlay.style.setProperty("--gnv-preview-text-scale", settings.notes.previewTextSize / 100);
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
		readerColorLabels: new Map(),
		notifierID: null,
		noteRelationWrites: Promise.resolve(),
		manifestToken: 0,
		previewCache: new Map(),
		previewLookups: [],
		backgroundPreview: null,
		activePreviewLookups: 0,
		previewJobs: new Map(),
		failedPreviewKeys: new Set(),
		renderingPreview: false,
		previewExtractionSupport: "unknown",
		previewWrites: Promise.resolve(),
		previewRevisions: new Map(),
		previewInvalidations: new Map(),
		diskManifest: null,
		diskManifestLoad: null,
	};
	try { await ensureDiskCacheLoaded(); } catch (e) { Zotero.logError(e); }

	G.notifierID = Zotero.Notifier.registerObserver({
		notify: async (event, type, ids, extraData) => {
			if (type === "item") {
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
	}, ["item", "collection-item", "item-tag", "tag"], "gallery-notes-view");

	for (const type of READER_COLOR_EVENTS) {
		Zotero.Reader.registerEventListener(type, watchReaderColorLabels, id);
	}
	for (const reader of Zotero.Reader._readers || []) {
		watchReaderColorLabels({ doc: reader._iframeWindow?.document });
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
	if (G.notifierID) Zotero.Notifier.unregisterObserver(G.notifierID);
	await G.noteRelationWrites;
	if (G.settingsObserver) Zotero.Prefs.unregisterObserver(G.settingsObserver);
	for (const win of [...G.windows.keys()]) onMainWindowUnload({ window: win });
	G.manifestToken++;
	await queuePreviewWrite(saveDiskManifest);
	G = null;
}
