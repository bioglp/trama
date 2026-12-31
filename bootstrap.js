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
		connections: "Trama", connectionSelect: "Select an item or note in Zotero to see its connections.",
		connectionCenter: "Center here", connectionExpand: "Expand connections", connectionCollapse: "Collapse connections",
		connectionOpen: "Open", connectionMore: "Show more connections",
		readerSwitchToPaperNote: "Paper note", readerSwitchToWorkNote: "Pinned note",
		connectionFit: "Fit map", connectionZoomIn: "Zoom in", connectionZoomOut: "Zoom out",
		connectionResetLayout: "Reset layout",
		connectionBack: "Back", connectionForward: "Forward", connectionLinkStart: "Link…", connectionLink: "Link", connectionLinkCancel: "Cancel",
		connectionLinkPick: "Select a second item in the same library.", connectionLinkExisting: "Already linked in Zotero.",
		connectionLinkDrag: "Drag to another item to link it",
		connectionCollectionPapers: "Papers in this collection", connectionCollectionSearch: "Search by title, author or year",
		connectionCollectionEmpty: "No matching papers.", connectionCollectionAdd: "Link paper to note",
		connectionInterchange: "Paper linked to multiple standalone notes",
		connectionEvidence: "Annotations for this connection", connectionEvidenceEmpty: "No matching passages were found in the linked notes.",
		connectionPassages: "Passages in the note", connectionRelated: "Related connection",
		connectionPassageUnavailable: "The passage could not be located in the note.",
		connectionEvidenceResize: "Resize connection panel",
		connectionLinkError: "Could not link the selected items.",
		connectionNone: "No related items match the current filters.", connectionLoadError: "Could not load connections.",
		readerReminder: "Reading reminder", readerReminderPage: "Page {page}", readerReminderPlaceholder: "What do you want to remember?",
		readerReminderSave: "Save", readerReminderEdit: "Edit", readerReminderDone: "Done", readerReminderGo: "Go to page",
		readerReminderWaiting: "Wait for the PDF to finish loading.", readerReminderError: "Could not open the saved page.",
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
		pinNoteFailed: "The note could not be pinned.",
		resizePinnedNote: "Resize pinned note",
		noteBack: "Previous note", noteForward: "Next note", noteHistory: "Note history",
		recentNotes: "Recent notes",
		itemOpenInReader: "Open in Zotero reader", itemReadingPosition: "Reading position", itemsGrid: "Grid", itemsLayout: "Items layout",
		itemsSort: "Sort by", itemsSortYear: "Year", itemsSortAuthor: "Author", itemsSortJournal: "Journal",
		copyDOI: "Copy DOI",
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
		extractPDFAlready: "This note already has an extraction from the open PDF. Use Update extracted annotations.",
		extractPDFMissing: "This note has no extraction from the open PDF.",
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
		connections: "Trama", connectionSelect: "Seleziona un item o una nota in Zotero per vedere le connessioni.",
		connectionCenter: "Metti al centro", connectionExpand: "Espandi connessioni", connectionCollapse: "Riduci connessioni",
		connectionOpen: "Apri", connectionMore: "Mostra altre connessioni",
		readerSwitchToPaperNote: "Nota del paper", readerSwitchToWorkNote: "Nota fissata",
		connectionFit: "Adatta mappa", connectionZoomIn: "Ingrandisci", connectionZoomOut: "Riduci zoom",
		connectionResetLayout: "Ripristina layout",
		connectionBack: "Indietro", connectionForward: "Avanti", connectionLinkStart: "Collega…", connectionLink: "Collega", connectionLinkCancel: "Annulla",
		connectionLinkPick: "Seleziona un secondo elemento nella stessa libreria.", connectionLinkExisting: "Già collegati in Zotero.",
		connectionLinkDrag: "Trascina su un altro elemento per collegarlo",
		connectionCollectionPapers: "Paper della collezione", connectionCollectionSearch: "Cerca per titolo, autore o anno",
		connectionCollectionEmpty: "Nessun paper corrispondente.", connectionCollectionAdd: "Collega il paper alla nota",
		connectionInterchange: "Paper collegato a più note standalone",
		connectionEvidence: "Annotazioni del collegamento", connectionEvidenceEmpty: "Nessun passaggio corrispondente nelle note collegate.",
		connectionPassages: "Passaggi nella nota", connectionRelated: "Collegamento Related",
		connectionPassageUnavailable: "Impossibile ritrovare il passaggio nella nota.",
		connectionEvidenceResize: "Ridimensiona il pannello del collegamento",
		connectionLinkError: "Impossibile collegare gli elementi selezionati.",
		connectionNone: "Nessun elemento correlato corrisponde ai filtri attivi.", connectionLoadError: "Impossibile caricare le connessioni.",
		readerReminder: "Promemoria di lettura", readerReminderPage: "Pagina {page}", readerReminderPlaceholder: "Che cosa vuoi ricordare?",
		readerReminderSave: "Salva", readerReminderEdit: "Modifica", readerReminderDone: "Fatto", readerReminderGo: "Vai alla pagina",
		readerReminderWaiting: "Attendi il caricamento del PDF.", readerReminderError: "Impossibile aprire la pagina salvata.",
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
		pinNoteFailed: "Impossibile fissare la nota.",
		resizePinnedNote: "Ridimensiona la nota fissata",
		noteBack: "Nota precedente", noteForward: "Nota successiva", noteHistory: "Cronologia delle note",
		recentNotes: "Note recenti",
		itemOpenInReader: "Aperto nel lettore Zotero", itemReadingPosition: "Posizione di lettura", itemsGrid: "Griglia", itemsLayout: "Vista Items",
		itemsSort: "Ordina per", itemsSortYear: "Anno", itemsSortAuthor: "Autore", itemsSortJournal: "Rivista",
		copyDOI: "Copia DOI",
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
		extractPDFAlready: "Questa nota contiene già un’estrazione dal PDF aperto. Usa Aggiorna annotazioni estratte.",
		extractPDFMissing: "Questa nota non contiene un’estrazione dal PDF aperto.",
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

// Window-specific toolbar, filter and drag styles.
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
	bookmark: [["path", { d: "M6 3h12v18l-6-4-6 4z" }]],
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
	network: [
		["path", { d: "M12 9V6.5m-2.5 7-3.1 3m8.1-3 3.1 3" }],
		["circle", { cx: 12, cy: 12, r: 3 }],
		["circle", { cx: 12, cy: 4, r: 2.5 }],
		["circle", { cx: 4.5, cy: 18.5, r: 2.5 }],
		["circle", { cx: 19.5, cy: 18.5, r: 2.5 }],
	],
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
			pageCount: meta.pageCount,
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
			pageCount: extracted.pageCount,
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

function displayedReaderPageStats(reader) {
	const state = reader?._internalReader?._state;
	return state?.primary === false ? state.secondaryViewStats : state?.primaryViewStats;
}

function updateCoverReadingProgress(cover) {
	const line = cover._gnvReadingProgress;
	const image = cover._gnvEl;
	if (!line || !image) return;
	const attachment = Zotero.Items.get(cover._gnvAttachmentID);
	if (!attachment?.isPDFAttachment()) {
		line.hidden = true;
		return;
	}
	const reader = (Zotero.Reader._readers || []).find(reader => reader.itemID === attachment.id
		&& !reader._isTabClosed && reader._internalReader);
	const stats = displayedReaderPageStats(reader);
	const page = stats?.pageIndex ?? reader?.getPrimaryViewState?.()?.pageIndex
		?? attachment.getAttachmentLastPageIndex?.();
	if (Number.isSafeInteger(stats?.pagesCount) && stats.pagesCount > 0) image._gnvPageCount = stats.pagesCount;
	const pageCount = image._gnvPageCount;
	const hasPosition = Number.isSafeInteger(page) && page >= 0;
	if (!pageCount && hasPosition && !image._gnvPageCountRequested && Zotero.Fulltext?.getPages) {
		// Old cached JPEGs have no page count. Use the existing full-text index.
		image._gnvPageCountRequested = true;
		Zotero.Fulltext.getPages(attachment.id).then(result => {
			if (cover._gnvEl !== image || !result?.total) return;
			image._gnvPageCount = result.total;
			updateCoverReadingProgress(cover);
		}).catch(error => Zotero.logError(error));
	}
	if (!hasPosition || !Number.isSafeInteger(pageCount) || pageCount <= 0) {
		if (!line.hidden) line.hidden = true;
		return;
	}
	const percent = Math.min(100, Math.floor(100 * (page + 1) / pageCount));
	if (line.getAttribute("aria-valuenow") !== String(percent)) {
		line.setAttribute("aria-valuenow", percent);
		line.style.setProperty("--gnv-reading-percent", `${percent}%`);
	}
	if (line.hidden) line.hidden = false;
}

function mountCachedPreview(win, st, cover, cached) {
	const img = h(win.document, "img", {
		class: "gnv-cached-preview gnv-preview-surface",
		alt: "",
	});
	cover.append(img);
	st.live.add(img);
	cover._gnvEl = img;
	img._gnvPageCount = cached.pageCount;
	img.addEventListener("load", () => {
		if (cover._gnvEl !== img) return;
		img.classList.add("gnv-preview-ready");
		updateCoverReadingProgress(cover);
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
	if (cover._gnvReadingProgress) cover._gnvReadingProgress.hidden = true;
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
	const hasExtraction = doc.querySelector(`.ProseMirror a[href$="${EXTRACTION_END}"]`);
	if (!entry.markerStyles && !itemsByColor.size && !hasExtraction) return;
	if (!entry.markerStyles) {
		entry.markerStyles = h(doc, "style");
		doc.head.append(entry.markerStyles);
	}
	const css = [...itemsByColor].map(([color, selectors]) =>
		`:is(${selectors.join(",")})::marker { color: ${color}; font-size: 1.45em; }`).join("\n") + `
		.ProseMirror h2 > a[href$="${EXTRACTION_START}"]:not(:hover):not(:focus) {
			color: inherit;
			text-decoration: none;
		}
		.ProseMirror p:has(> a[href$="${EXTRACTION_END}"]:only-child) {
			border-block-start: 1px solid color-mix(in srgb, currentColor 20%, transparent);
			margin-block: 0.9em;
			line-height: 0;
		}
		.ProseMirror p > a[href$="${EXTRACTION_END}"]:only-child {
			font-size: 0;
		}
		.ProseMirror h2:has(> a[href$="${EXTRACTION_START}"]) + :is(hr, div:has(> hr:only-child)),
		.ProseMirror :is(hr, div:has(> hr:only-child)):has(+ p > a[href$="${EXTRACTION_END}"]) {
			display: none;
		}
	`;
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
	cover._gnvReadingProgress = h(doc, "span", {
		class: "gnv-reading-progress", hidden: "", role: "progressbar",
		"aria-label": s("itemReadingPosition"),
	});
	cover.append(cover._gnvReadingProgress);
	if (st.io) st.io.observe(cover);

	const readerBadge = h(doc, "span", {
		class: "gnv-open-reader-badge", hidden: "", role: "img",
		title: s("itemOpenInReader"), "aria-label": s("itemOpenInReader"),
	}, icon(doc, "journal"));
	const card = h(doc, "div", { class: "gnv-card gnv-item-card" }, readerBadge, cover);
	card._gnvReaderBadge = readerBadge;
	card._gnvCover = cover;
	card._gnvItemID = item.id;
	card.addEventListener("click", event => {
		if (event.detail <= 1) selectItemCard(win, st, item, event);
	});
	card.addEventListener("dblclick", event => {
		if (event.shiftKey || event.metaKey || event.ctrlKey) return;
		const paper = cover._gnvItem;
		st.itemSelectionQueue.then(async () => {
			const pinned = await savePinnedReaderNote(st, paper.libraryID);
			await openPaperWithNotes(win, paper, pinned);
		}).catch(error => Zotero.logError(error));
	});
	bindItemContextMenu(win, st, card, item, cover);

	if (item.isRegularItem() && item.isTopLevelItem()) bindCollectionItemDrag(win, st, card, item, "items");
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

function bindCollectionItemDrag(win, st, handle, item, tab) {
	handle.draggable = true;
	handle.addEventListener("dragstart", event => {
		const view = win.ZoteroPane.itemsView;
		const source = view?.collectionTreeRows?.[0] || view?.collectionTreeRow
			|| win.ZoteroPane.collectionsView?.selectedTreeRow;
		if (!st.active || st.tab !== tab || !event.dataTransfer || !source
			|| event.target.closest?.("button")) {
			event.preventDefault();
			return;
		}
		st.paperDragSource = Zotero.DragDrop.currentDragSource = source;
		try {
			const ids = tab === "items" && st.selItems.has(item.id)
				? [...st.itemsGrid.querySelectorAll(".gnv-item-card")].map(card => card._gnvItemID)
					.filter(id => st.selItems.has(id))
				: [item.id];
			Zotero.Utilities.Internal.onDragItems(event, ids.length ? ids : [item.id], handle);
			if (tab === "items" && item.isRegularItem() && st.itemsKanban) {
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
	handle.addEventListener("dragend", () => clearPaperDrag(st));
}

function bindNoteCollectionDrag(win, st, banner, note) {
	let gesture;
	let suppressClick = false;
	const clear = () => {
		gesture?.target?.classList.remove("gnv-note-collection-target");
		gesture = null;
	};
	const collectionAt = event => {
		const tree = win.ZoteroPane.collectionsView;
		const row = win.document.elementFromPoint(event.clientX, event.clientY)?.closest(".row");
		if (!row || !tree?.domEl?.contains(row)) return null;
		for (let index = 0; index < tree.rowCount; index++) {
			if (tree.tree.getRowElement(index) !== row) continue;
			const entry = tree.getRow(index);
			return entry?.isCollection() && entry.editable && !entry.ref.deleted
				&& entry.ref.libraryID === note.libraryID ? { row, collection: entry.ref } : null;
		}
		return null;
	};
	banner.addEventListener("pointerdown", event => {
		suppressClick = false;
		if (event.button !== 0 || !st.active || st.tab !== "notes" || event.target.closest("button")) return;
		gesture = { pointer: event.pointerId, x: event.clientX, y: event.clientY, target: null };
		banner.setPointerCapture(event.pointerId);
	});
	banner.addEventListener("pointermove", event => {
		if (gesture?.pointer !== event.pointerId) return;
		if (!suppressClick && Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) < 5) return;
		suppressClick = true;
		cancelCardPreview(win, st);
		const row = collectionAt(event)?.row;
		if (gesture.target === row) return;
		gesture.target?.classList.remove("gnv-note-collection-target");
		gesture.target = row;
		row?.classList.add("gnv-note-collection-target");
	});
	banner.addEventListener("pointerup", event => {
		if (gesture?.pointer !== event.pointerId) return;
		const target = suppressClick && collectionAt(event)?.collection;
		clear();
		if (!target || !st.active || st.tab !== "notes") return;
		const ids = st.selectedCollectionNotes.has(note.id)
			? [...st.otherGrid.querySelectorAll(".gnv-note-standalone")].map(card => card._gnvNoteID)
				.filter(id => st.selectedCollectionNotes.has(id))
			: [note.id];
		Zotero.DB.executeTransaction(async () => {
			if (target.deleted || !target.isEditable()) return;
			for (const item of Zotero.Items.get(ids)) {
				if (!item.isNote() || item.parentID || item.deleted || item.libraryID !== target.libraryID
					|| target.hasItem(item.id)) continue;
				item.addToCollection(target.id);
				await item.save();
			}
		}).catch(error => Zotero.logError(error));
	});
	banner.addEventListener("lostpointercapture", clear);
	banner.addEventListener("click", event => {
		if (suppressClick && event.detail) event.stopPropagation();
	});
}

function itemCardSelection(st, id, { shiftKey, metaKey, ctrlKey }, isMac) {
	const toggle = isMac ? metaKey : ctrlKey;
	const cards = [...st.itemsGrid.querySelectorAll(".gnv-item-card")].map(card => card._gnvItemID);
	const selected = new Set(toggle ? cards.filter(cardID => st.selItems.has(cardID)) : []);
	const anchor = cards.indexOf(st.itemSelectionAnchor);
	const target = cards.indexOf(id);
	if (shiftKey && anchor >= 0 && target >= 0) {
		for (const cardID of cards.slice(Math.min(anchor, target), Math.max(anchor, target) + 1)) selected.add(cardID);
	}
	else {
		st.itemSelectionAnchor = id;
		if (selected.has(id)) selected.delete(id);
		else selected.add(id);
	}
	return selected;
}

function paintItemCardSelection(st, ids = st.selItems) {
	for (const card of st.itemsGrid.querySelectorAll(".gnv-item-card")) {
		card.classList.toggle("gnv-selected", ids.has(card._gnvItemID));
	}
}

function applyItemCardSelection(win, st, ids, openNote = false) {
	const pane = win.ZoteroPane;
	const view = pane.itemsView;
	const collection = collSig(win);
	const request = st.itemSelectionRequest = {};
	st.selItems = ids;
	st.selItem = ids.values().next().value ?? null;
	paintItemCardSelection(st, ids);
	const current = () => G?.windows.get(win) === st && st.active && st.tab === "items"
		&& st.itemSelectionRequest === request && pane.itemsView === view && collSig(win) === collection;
	const run = st.itemSelectionQueue.then(async () => {
		if (!current()) return false;
		if (openNote && pane.itemPane?.collapsed) {
			pane.itemPane.collapsed = false;
			pane.updateLayoutConstraints?.();
		}
		const selected = pane.getSelectedItems();
		if (selected.length !== ids.size || selected.some(item => !ids.has(item.id))) {
			if (ids.size) await view.selectItems([...ids], true, true);
			else view.selection.clearSelection();
		}
		if (!current()) return false;
		const actual = pane.getSelectedItems();
		return actual.length === ids.size && actual.every(item => ids.has(item.id));
	}).catch(error => {
		Zotero.logError(error);
		return false;
	}).finally(() => {
		if (st.itemSelectionRequest !== request) return;
		st.itemSelectionRequest = null;
		if (G?.windows.get(win) === st && st.active) syncSelection(win, st, true);
	});
	st.itemSelectionQueue = run;
	return run;
}

function selectItemCard(win, st, item, event) {
	if (!st.active || st.tab !== "items") return;
	st.itemMenuRequest = null;
	const ids = itemCardSelection(st, item.id, event, Zotero.isMac);
	applyItemCardSelection(win, st, ids, item.isNote() && !(event.shiftKey || event.metaKey || event.ctrlKey));
}

function bindItemContextMenu(win, st, card, item, cover) {
	card.addEventListener("contextmenu", async (ev) => {
		if (!st.active || st.tab !== "items") return;
		ev.preventDefault();
		ev.stopPropagation();
		const request = st.itemMenuRequest = Symbol();
		if (ev.altKey && G.settings.items.covers && cover?.contains(ev.target)) {
			startPreview(win, st, cover, { force: true });
			return;
		}

		const pane = win.ZoteroPane;
		const ids = new Set([item.id]);
		if (st.selItems.has(item.id)) {
			for (const cardID of st.itemCards.keys()) {
				if (st.selItems.has(cardID)) ids.add(cardID);
			}
		}
		else st.itemSelectionAnchor = item.id;
		try {
			const synchronized = await applyItemCardSelection(win, st, ids);
			if (!synchronized || !st.active || st.tab !== "items" || st.itemMenuRequest !== request) return;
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
	card.classList.toggle("gnv-selected", st.selItems.has(item.id));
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
	const doi = pub && Zotero.Utilities.cleanDOI(item.getField("DOI") || "");
	let doiFeedbackTimer;
	const journalIcon = pub && icon(doc, "journal");
	const journalName = pub && h(doc, "span", { class: "gnv-row-text" }, h(doc, "em", { class: "gnv-journal-name" }, pub));
	const journalControl = doi ? h(doc, "button", {
		type: "button", class: "gnv-journal-copy-doi", "aria-label": s("copyDOI"),
		onclick: event => {
			event.stopPropagation();
			if (event.detail > 1) return;
			try {
				Zotero.Utilities.Internal.copyTextToClipboard(`https://doi.org/${doi}`);
				const button = event.currentTarget;
				button.classList.add("gnv-doi-copied");
				win.clearTimeout(doiFeedbackTimer);
				doiFeedbackTimer = win.setTimeout(() => button.classList.remove("gnv-doi-copied"), 650);
			}
			catch (error) {
				Zotero.logError(error);
			}
		},
		ondblclick: event => event.stopPropagation(),
	}, journalIcon, journalName) : [journalIcon, journalName];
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
			pub && h(doc, "div", { class: "gnv-row" }, journalControl),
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
	const states = G.settings.reading.states;
	const id = getReadingState(new Set(item.getTags().map(({ tag }) => tag)), states);
	return states.find(state => state.id === id)?.color;
}

function supportsQuickTags(item) {
	return item && (item.isRegularItem() || (item.isNote() && !item.parentID));
}

// For older items with several states, use the furthest matching stage.
function getReadingState(tags, states) {
	return states.findLast(state => state.tags.some(tag => tags.has(tag)))?.id || "unassigned";
}

function itemsReadingColumn(item) {
	if (item.isNote()) return "standalone";
	return item.isRegularItem()
		? getReadingState(new Set(item.getTags().map(({ tag }) => tag)), G.settings.reading.states)
		: "unassigned";
}

function removeReadingTags(item, states) {
	const readingTags = new Set(states.flatMap(state => state.tags));
	for (const { tag } of item.getTags()) {
		if (readingTags.has(tag)) item.removeTag(tag);
	}
}

function readingColumnTag(id, states) {
	return states.find(state => state.id === id)?.tags[0];
}

function readItemsColumnOrder(states) {
	return kanbanColumnOrder("itemsColumnOrder", ["unassigned", ...states.map(state => state.id), "standalone"]);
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
		Zotero.Prefs.set(TramaSettings.prefix + pref, JSON.stringify(order));
		if (tab === "items") G.itemsColumnOrder = readItemsColumnOrder(G.settings.reading.states);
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
		const stateTags = G.settings.reading.states;
		const tag = readingColumnTag(state, stateTags);
		return drag && st.active && st.tab === "items" && st.itemsKanban
			&& drag.collection === collSig(win) && !G.readingMoves.has(drag.item.id)
			&& event.dataTransfer?.types.includes("application/x-trama-reading-item")
			&& Zotero.Libraries.get(drag.item.libraryID)?.editable
			&& itemsReadingColumn(drag.item) !== state
			&& (tag || state === "unassigned");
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
			const stateTags = G.settings.reading.states;
			const tag = readingColumnTag(state, stateTags);
			removeReadingTags(item, stateTags);
			if (tag) item.addTag(tag);
			await item.saveTx();
		}
		catch (error) {
			item.setTags(previousTags);
			Zotero.logError(error);
			showMessage(TramaSettings.readingLabel(state, G.settings.reading.states), s("readingMoveFailed"));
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

	const stateTags = G.settings.reading.states;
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
	const stateTags = G.settings.reading.states;
	const state = item.isRegularItem()
		? getReadingState(new Set(item.getTags().map(({ tag }) => tag)), stateTags) : "unassigned";
	const regular = item.isRegularItem();
	const configured = G.settings.quickTags.buttons.filter(({ tag }) =>
		!regular || getReadingState(new Set([tag]), stateTags) === "unassigned");
	const reading = regular ? stateTags.filter(state => state.quick && state.tags[0]).map(state => ({
		tag: state.tags[0], color: state.color, label: TramaSettings.readingLabel(state.id, stateTags),
	})) : [];
	const buttons = [...reading, ...configured].map(({ tag, color, label = tag }) => {
		const buttonState = regular ? getReadingState(new Set([tag]), stateTags) : "unassigned";
		const active = buttonState === "unassigned" ? itemHasTag(item, tag) : state === buttonState;
		const btn = h(doc, "button", {
			type: "button",
			class: "gnv-item-tag-btn" + (active ? " is-active" : ""),
			title: label,
			"aria-label": label,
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

async function savePinnedReaderNote(st, libraryID) {
	const editor = st.pinnedNotePane.hidden ? null : st.pinnedNoteEditor;
	const note = editor?.item;
	if (!note?.isNote() || note.deleted || note.libraryID !== libraryID) return null;
	if (editor.mode === "edit") {
		try { await editor.saveSync(); }
		catch (error) { Zotero.logError(error); }
	}
	return note;
}

async function openPaperWithNotes(win, paper, preferredNote = null) {
	const pdf = paper.isRegularItem() ? await findAvailablePDF(paper) : null;
	if (!pdf) return win.ZoteroPane.viewItems([paper]);
	if (preferredNote && !preferredNote.deleted && preferredNote.libraryID === pdf.libraryID) {
		return openNoteInReader(win, pdf, preferredNote, null, { rememberWorkNote: true });
	}
	return openNoteInReader(win, pdf, null, paper);
}

async function openNoteInReader(win, pdf, note, paper, { rememberWorkNote = false, location = null, annotationID = null } = {}) {
	const gallery = G?.windows.get(win);
	if (gallery?.active) stopBackgroundPreviews(gallery);
	// The Notes pane belongs to the tabbed reader.
	let reader = await Zotero.Reader.open(pdf.id, location, { openInWindow: false });
	if (reader && !reader.tabID) {
		reader = await Zotero.Reader.open(pdf.id, location, { openInWindow: false, allowDuplicate: true });
	}
	const readerWindow = reader?._window || Zotero.getMainWindow() || win;
	const tabs = readerWindow.Zotero_Tabs;
	const tabID = reader?.tabID || tabs.getTabIDByItemID(pdf.id);
	if (!tabID) return;
	if (rememberWorkNote && G) {
		let noteSwitches = G.readerNoteSwitches.get(readerWindow);
		if (!noteSwitches) G.readerNoteSwitches.set(readerWindow, noteSwitches = new Map());
		const previous = noteSwitches.get(tabID);
		if (previous?.workNoteID !== note.id) noteSwitches.set(tabID, { workNoteID: note.id });
	}

	const sidebar = readerWindow.ZoteroContextPane;
	const context = sidebar?.context;
	if (!context?._getCurrentNotesContext) return;

	// An unloaded reader tab and its library's notes context initialize asynchronously.
	for (let attempt = 0; attempt < 60 && tabs.selectedID === tabID; attempt++) {
		const notes = context._getCurrentNotesContext();
		reader = Zotero.Reader.getByTabID(tabID);
		if (reader?._internalReader && notes?.libraryID === pdf.libraryID) {
			if (annotationID) {
				try { await reader.navigate({ annotationID }); }
				catch (error) { Zotero.logError(error); }
				if (tabs.selectedID !== tabID) return;
			}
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
			// A tab's child-note editor is only for notes belonging to its paper.
			// A thematic note must open through Zotero's own pinned-note path.
			const belongsToPaper = note?.parentID && note.parentID === pdf.parentID;
			let editor = belongsToPaper && notes.mode === "childNote" ? notes._getCurrentEditor() : null;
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
function openExtractionPDF(win, note) {
	const tabs = win.Zotero_Tabs;
	const selected = Zotero.Reader.getByTabID(tabs.selectedID);
	const matches = pdf => pdf?.isPDFAttachment() && !pdf.deleted && pdf.libraryID === note.libraryID
		&& (!note.parentID || pdf.parentID === note.parentID);
	const active = selected && Zotero.Items.get(selected.itemID);
	if (matches(active)) return active;
	const candidates = openPDFTabs(tabs).sort((a, b) => (b.timeSelected || 0) - (a.timeSelected || 0));
	return candidates.map(tab => Zotero.Items.get(tab.data.itemID)).find(matches);
}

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

function readStandaloneExtraction(win, html, note, pdf) {
	const legacyTag = note.getTags().find(({ tag }) => tag.startsWith(EXTRACTION_TAG));
	if (legacyTag) {
		const previous = readNoteExtraction(win, html, note);
		if (previous.invalid) return previous;
		return { ...previous, legacy: previous,
			source: previous.key === pdf.key ? Zotero.URI.getItemURI(pdf) : null };
	}
	const doc = new win.DOMParser().parseFromString(html, "text/html");
	const root = doc.body.firstElementChild?.matches("div[data-schema-version]")
		? doc.body.firstElementChild : doc.body;
	const uri = Zotero.URI.getItemURI(pdf);
	const blocks = Array.from(root.children);
	const boundaries = suffix => [...root.querySelectorAll("a[href]")]
		.filter(link => link.getAttribute("href") === uri + suffix)
		.map(link => blocks.indexOf(link.closest("h2, p")));
	const starts = boundaries(EXTRACTION_START);
	const ends = boundaries(EXTRACTION_END);
	if (!starts.length && !ends.length) return { doc, root };
	if (starts.length !== 1 || ends.length !== 1 || starts[0] < 0 || ends[0] <= starts[0]) return { invalid: true };
	return { doc, root, source: uri, blocks: blocks.slice(starts[0], ends[0] + 1) };
}

function standaloneExtractionBoundaries(doc, pdf) {
	const uri = Zotero.URI.getItemURI(pdf);
	const title = pdf.parentItem?.getDisplayTitle() || pdf.getDisplayTitle();
	return [
		h(doc, "h2", {}, h(doc, "a", { href: uri + EXTRACTION_START }, title)),
		h(doc, "p", {}, h(doc, "a", { href: uri + EXTRACTION_END }, "—")),
	];
}

async function prepareExtractionImages(pdf, note, instance, original, current) {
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
			if (payload.imageAttachmentKey) images.set(annotation.key, payload.imageAttachmentKey);
		}
		catch (error) {
			Zotero.logError(error);
		}
	}
	return images;
}

function buildNoteExtraction(win, doc, pdf, images = new Map(), { rules = true } = {}) {
	const result = doc.createDocumentFragment();
	if (rules) result.append(h(doc, "hr"));

	const groups = new Map();
	const annotations = pdf.getAnnotations().sort((a, b) =>
		(a.annotationSortIndex || "").localeCompare(b.annotationSortIndex || ""));
	for (const annotation of annotations) {
		const graphic = ["image", "ink"].includes(annotation.annotationType);
		if (!graphic && !annotation.annotationText?.trim() && !annotation.annotationComment?.trim()) continue;
		const color = annotation.annotationColor?.toLowerCase() || "";
		if (!groups.has(color)) groups.set(color, []);
		groups.get(color).push(annotation);
	}
	const prefs = G.settings.colors;
	const order = prefs.customOrder ? prefs.order : TramaSettings.baseColors();
	for (const color of TramaSettings.orderedColors([...groups.keys()], order)) {
		result.append(h(doc, "h2", {}, annotationColorLabel(null, color)));
		const list = h(doc, "ul", { "data-tight": "true" });
		for (const annotation of groups.get(color)) {
			const payload = annotationDragJSON(annotation, pdf);
			const imageKey = images.get(annotation.key);
			if (imageKey) payload.imageAttachmentKey = imageKey;
			const { html } = Zotero.EditorInstanceUtilities.serializeAnnotations([payload]);
			const bullets = droppedBulletList(win, [html]);
			if (["image", "ink"].includes(payload.type) && !imageKey) {
				if (!bullets.firstElementChild) bullets.append(h(bullets.ownerDocument, "li", {}));
				if (!bullets.firstElementChild.textContent.trim() || payload.type === "ink") {
					bullets.firstElementChild.prepend(h(bullets.ownerDocument, "p", {}, s("extractImageUnavailable")));
				}
			}
			removeEmptyAnnotationBullets(bullets);
			retainDroppedAnnotationReference(bullets, payload);
			for (const item of [...bullets.children]) {
				addAnnotationBulletColor(item, color);
				list.append(item);
			}
		}
		result.append(list);
	}
	if (!groups.size) result.append(h(doc, "p", {}, s("extractEmpty")));
	if (rules) result.append(h(doc, "hr"));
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
		writeInitialExtraction(doc, doc.body, buildNoteExtraction(win, doc, pdf), paper);
		const note = new Zotero.Item("note");
		note.libraryID = paper.libraryID;
		note.parentID = paper.id;
		note.setNote(doc.body.innerHTML);
		note.addTag(EXTRACTION_TAG + pdf.key, 1);
		await note.save();
		const stateTags = G.settings.reading.states;
		const tags = new Set(paper.getTags().map(({ tag }) => tag));
		if (getReadingState(tags, stateTags) === "unread") {
			const readingTag = readingColumnTag("reading", stateTags);
			if (readingTag) {
				removeReadingTags(paper, stateTags);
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
	if (!note?.isNote() || note.deleted || editor.mode !== "edit" || !instance) return;
	const readerItem = openExtractionPDF(win, note);
	const standalone = !note.parentID;
	if (standalone && (automatic || !readerItem?.isPDFAttachment() || readerItem.deleted
		|| readerItem.libraryID !== note.libraryID)) return;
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
	const readExtraction = value => standalone
		? readStandaloneExtraction(win, value, note, readerItem) : readNoteExtraction(win, value, note);
	const original = readExtraction(html);
	if (original.invalid) return report("extractInvalid");
	if (refresh && !original.source) return report(standalone ? "extractPDFMissing" : "extractMissing");
	if (!refresh && original.source) return report(standalone ? "extractPDFAlready" : "extractAlready");

	const parent = standalone ? readerItem.parentItem : note.parentItem;
	const pdf = standalone ? readerItem
		: original.key ? Zotero.Items.getByLibraryAndKey(note.libraryID, original.key)
		: original.uri ? await Zotero.URI.getURIItem(original.uri)
		: readerItem?.isPDFAttachment() && readerItem.parentID === note.parentID ? readerItem
		: (await parent?.getBestAttachments())?.find(attachment => attachment.isPDFAttachment() && !attachment.deleted);
	if (!current()) return;
	if (!pdf?.isPDFAttachment() || pdf.deleted
		|| (standalone ? pdf.id !== readerItem.id : !parent || pdf.parentID !== parent.id)) {
		return report("extractSource");
	}
	if (requiredPDFID && pdf.id !== requiredPDFID) return;
	if (!standalone && (original.outsideRules || (!refresh && original.rules.length))) return report("extractRules");
	const images = await prepareExtractionImages(pdf, note, instance, original, current);
	if (!current()) return;

	const errorKey = await Zotero.DB.executeTransaction(async () => {
		if (!current()) return;
		const latestHTML = liveHTML();
		if (typeof latestHTML !== "string") return "extractFailed";
		const parsed = readExtraction(latestHTML);
		if (parsed.invalid || parsed.source !== original.source) return "extractInvalid";
		if (!standalone && (parsed.outsideRules || (!refresh && parsed.rules.length))) return "extractRules";
		const { doc, root } = parsed;
		const block = buildNoteExtraction(win, doc, pdf, images, { rules: !standalone });
		if (standalone) {
			const [start, end] = standaloneExtractionBoundaries(doc, pdf);
			if (refresh) {
				root.insertBefore(start, parsed.blocks[0]);
				start.after(block, end);
				for (const node of parsed.blocks) node.remove();
			}
			else {
				if (parsed.legacy) {
					const previous = Zotero.Items.getByLibraryAndKey(note.libraryID, parsed.legacy.key);
					if (!previous?.isPDFAttachment()) return "extractSource";
					const [previousStart, previousEnd] = standaloneExtractionBoundaries(doc, previous);
					parsed.legacy.blocks[0].before(previousStart);
					parsed.legacy.blocks.at(-1).after(previousEnd);
				}
				root.append(start, block, end);
			}
			if (parsed.legacy) note.removeTag(EXTRACTION_TAG + parsed.legacy.key);
		}
		else if (refresh) {
			root.insertBefore(block, parsed.blocks[0]);
			for (const node of parsed.blocks) node.remove();
			if (!standalone && !requiredPDFID) ensureExtractionHeading(doc, root, parent);
		}
		else {
			const empty = !root.textContent.trim() && !root.querySelector("img, table, hr");
			if (empty && parent) writeInitialExtraction(doc, root, block, parent);
			else {
				if (!standalone) ensureExtractionHeading(doc, root, parent);
				root.append(block);
			}
		}
		const changed = note.setNote(doc.body.innerHTML);
		if (!standalone && !parsed.key) note.addTag(EXTRACTION_TAG + pdf.key, 1);
		if (changed || parsed.legacy || (!standalone && !parsed.key)) await note.save();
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

function retainDroppedAnnotationReference(bullets, annotation) {
	if (bullets.querySelector("[data-annotation]") || !annotation.id) return;
	const attachment = Zotero.Items.get(annotation.attachmentItemID);
	if (!attachment) return;
	const doc = bullets.ownerDocument;
	const walker = doc.createTreeWalker(bullets, 4);
	for (let text = walker.nextNode(); text; text = walker.nextNode()) {
		if (!text.data.trim() || text.parentElement.closest("[data-citation], .citation")) continue;
		const citation = readNoteMetadata(bullets.querySelector("[data-citation]")?.getAttribute("data-citation"));
		const reference = {
			attachmentURI: Zotero.URI.getItemURI(attachment), annotationKey: annotation.id,
			color: annotation.color, pageLabel: annotation.pageLabel, position: annotation.position,
			citationItem: citation?.citationItems?.[0],
		};
		text.replaceWith(h(doc, "span", {
			class: "highlight", "data-annotation": encodeURIComponent(JSON.stringify(reference)),
		}, text.data));
		return;
	}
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

function findPaperReferencesInNote(content, paperURI, attachmentURIs, author, year) {
	const matches = new Set();
	const matchesCitation = items => Array.isArray(items) && items.some(item =>
		Array.isArray(item?.uris) && item.uris.includes(paperURI));
	for (const element of content.querySelectorAll("[data-annotation], [data-citation]")) {
		const annotation = readNoteMetadata(element.getAttribute("data-annotation"));
		const citation = readNoteMetadata(element.getAttribute("data-citation"));
		if (attachmentURIs.has(annotation?.attachmentURI) || matchesCitation([annotation?.citationItem])
			|| matchesCitation(citation?.citationItems)) {
			matches.add(element.closest("p, blockquote, li") || element);
		}
	}
	if (author && year) {
		const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		const citationText = new RegExp(`(?:^|[^\\p{L}\\p{N}])${escape(author)}(?![\\p{L}\\p{N}])[^;()]{0,80}\\b${escape(year)}[a-z]?\\b`, "iu");
		for (const block of content.querySelectorAll("p, li:not(:has(p, li))")) {
			const text = cleanInlineText(block.textContent);
			if ([...text.matchAll(/\(([^()]*)\)/g)].some(([, group]) =>
				group.split(";").some(reference => citationText.test(reference)))) matches.add(block);
		}
	}
	return [...matches].filter(block => block !== content && content.contains(block))
		.sort((a, b) => a.compareDocumentPosition(b) & 4 ? -1 : 1);
}

function paperReferencesInNote(content, paper) {
	const attachments = Zotero.Items.get(paper.getAttachments());
	const attachmentURIs = new Set(attachments.map(attachment => Zotero.URI.getItemURI(attachment)));
	return findPaperReferencesInNote(content, Zotero.URI.getItemURI(paper), attachmentURIs,
		paper.getCreators()[0]?.lastName, itemYear(paper));
}

function revealConnectionCitation(win, st, item) {
	st.clearConnectionCitation?.();
	const previous = st.connectionCitationCursor;
	st.connectionCitationCursor = null;
	const paper = item.isRegularItem() ? item : item.isPDFAttachment() ? item.parentItem : null;
	if (!paper) return;
	const editor = workNoteEditor(win, st);
	if (!editor?.item?.isNote()) return;
	const doc = (editor.getCurrentInstance?.()?._iframeWindow || editor._iframe?.contentWindow)?.document;
	const content = doc?.querySelector(".ProseMirror");
	if (!content) return;
	const matches = paperReferencesInNote(content, paper);
	if (!matches.length) return;
	const noteID = editor.item.id;
	const current = previous?.paperID === paper.id && previous.noteID === noteID && previous.doc === doc
		? matches.indexOf(previous.block) : -1;
	const block = matches[(current + 1) % matches.length];
	st.connectionCitationCursor = { paperID: paper.id, noteID, doc, block };
	highlightConnectionPassage(win, st, content, block);
}

function highlightConnectionPassage(win, st, content, block) {
	st.clearConnectionCitation?.();
	const doc = content.ownerDocument;
	const steps = [];
	for (let element = block; element !== content; element = element.parentElement) {
		steps.unshift(`:nth-child(${Array.prototype.indexOf.call(element.parentElement.children, element) + 1})`);
	}
	const style = h(doc, "style", {}, `.ProseMirror > ${steps.join(" > ")} {
		background-color: rgb(0 168 198 / 18%);
		box-shadow: -3px 0 0 #00a8c6;
	}`);
	doc.head.append(style);
	const timer = win.setTimeout(() => st.clearConnectionCitation?.(), 15000);
	st.clearConnectionCitation = () => {
		win.clearTimeout(timer);
		style.remove();
		st.clearConnectionCitation = null;
	};
	block.scrollIntoView({ block: "center", inline: "nearest" });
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

function zoteroItemSelectURL(item) {
	const library = item.libraryID === Zotero.Libraries.userLibraryID
		? "library" : `groups/${Zotero.Groups.getGroupIDFromLibraryID(item.libraryID)}`;
	return `zotero://select/${library}/items/${item.key}`;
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
		const mark = target.state.schema.marks.link.create(Components.utils.cloneInto({
			href: zoteroItemSelectURL(item),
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

function makeNoteTypingSound(win) {
	let context;
	let output;
	let sample;
	let configuredPrefs;
	const prepare = () => {
		const prefs = G?.settings.notes;
		if (!prefs?.typingSound || !(prefs.typingSoundFolder || prefs.typingSoundPath)) return;
		if (prefs === configuredPrefs) return sample;
		const folder = prefs.typingSoundFolder;
		const files = prefs.typingSoundFiles;
		const signature = folder ? JSON.stringify([folder, files]) : prefs.typingSoundPath;
		if (!context) {
			context = new win.AudioContext({ latencyHint: "interactive" });
			output = context.createGain();
			output.gain.value = 0.18;
			output.connect(context.destination);
		}
		if (sample?.signature !== signature) {
			const audio = context;
			const entry = sample = { signature, buffers: { key: [], space: [], enter: [] } };
			const load = async (kind, path, maxDuration) => {
				if (kind !== "key" && !await IOUtils.exists(path)) return;
				const bytes = await IOUtils.read(path);
				if (sample !== entry || context !== audio) return;
				const buffer = await audio.decodeAudioData(new win.Uint8Array(bytes).buffer);
				if (sample !== entry || context !== audio) return;
				// Bake the short tail into the sample once, before the editor needs it.
				const frames = Math.min(buffer.length, Math.round(buffer.sampleRate * maxDuration));
				const fade = Math.min(frames, Math.round(buffer.sampleRate * 0.012));
				const click = audio.createBuffer(buffer.numberOfChannels, frames, buffer.sampleRate);
				for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
					const data = click.getChannelData(channel);
					data.set(buffer.getChannelData(channel).subarray(0, frames));
					for (let i = 0; i < fade; i++) data[frames - 1 - i] *= i / fade;
				}
				entry.buffers[kind].push(click);
			};
			const preload = (kind, path, duration) => load(kind, path, duration).catch(error => Zotero.logError(error));
			if (folder) {
				entry.ready = (async () => {
					if (files.key === "variants") {
						const names = (await IOUtils.getChildren(folder)).map(path => PathUtils.filename(path));
						await Promise.all(TramaSettings.typingSoundVariants(names)
							.map(name => preload("key", PathUtils.join(folder, name), 0.045)));
					}
					else if (files.key) await preload("key", PathUtils.join(folder, files.key), 0.045);
				})().catch(error => Zotero.logError(error));
				for (const kind of ["space", "enter"]) {
					if (files[kind]) preload(kind, PathUtils.join(folder, files[kind]), 0.065);
				}
			}
			else {
				entry.ready = preload("key", prefs.typingSoundPath, 0.045);
				const taptixKey = /(^|[\\/])down\d+(\.(?:wav|mp3))$/i;
				if (taptixKey.test(prefs.typingSoundPath)) {
					for (const kind of ["space", "enter"]) {
						const path = prefs.typingSoundPath.replace(taptixKey, (_, separator, extension) => `${separator}down_${kind}${extension}`);
						preload(kind, path, 0.065);
					}
				}
			}
		}
		configuredPrefs = prefs;
		return sample;
	};
	const play = async (event, editor) => {
		if (!event.isTrusted || event.isComposing || event.repeat || event.ctrlKey || event.metaKey
			|| editor.mode !== "edit" || !event.target.closest?.(".ProseMirror")?.isContentEditable) return;
		if (event.key.length !== 1 && !["Enter", "Backspace", "Delete"].includes(event.key)) return;
		try {
			const entry = prepare();
			if (!entry) return;
			const prefs = configuredPrefs;
			const audio = context;
			const pressedAt = win.performance.now();
			if (audio.state !== "running") await audio.resume();
			const kind = event.key === " " ? "space" : event.key === "Enter" ? "enter" : "key";
			if (!entry.buffers[kind].length && !entry.buffers.key.length) await entry.ready;
			const choices = entry.buffers[kind].length ? entry.buffers[kind] : entry.buffers.key;
			if (context !== audio || sample !== entry || !choices.length || win.performance.now() - pressedAt > 45
				|| G?.settings.notes !== prefs) return;
			const buffer = choices[choices.length === 1 ? 0 : Math.floor(Math.random() * choices.length)];

			const source = audio.createBufferSource();
			source.buffer = buffer;
			source.connect(output);
			source.onended = () => source.disconnect();
			source.start();
		}
		catch (error) {
			Zotero.logError(error);
		}
	};
	return {
		play,
		preload() {
			try { prepare(); } catch (error) { Zotero.logError(error); }
		},
		warmUp() {
			try {
				if (prepare() && context.state !== "running") context.resume().catch(error => Zotero.logError(error));
			}
			catch (error) { Zotero.logError(error); }
		},
		close() {
			context?.close().catch(error => Zotero.logError(error));
			context = output = sample = configuredPrefs = null;
		},
	};
}

function installReaderExtraction(win) {
	let busy = false;
	let readerNoteSwitch;
	let switchingReaderNote = false;
	const typingSound = makeNoteTypingSound(win);
	const contextPane = win.document.getElementById("zotero-context-pane-inner");
	const watchedEditors = new Map();
	let openedNote;
	let draggedNote;
	const activeEditor = () => win.ZoteroContextPane?.context?.activeEditor;
	const syncReaderNoteSwitch = () => {
		const tabID = win.Zotero_Tabs?.selectedID;
		const pair = G?.readerNoteSwitches.get(win)?.get(tabID);
		const sidebar = win.ZoteroContextPane;
		const notes = sidebar?.context?._getCurrentNotesContext?.();
		const editor = activeEditor();
		const workNote = pair && Zotero.Items.get(pair.workNoteID);
		const reader = pair && Zotero.Reader.getByTabID(tabID);
		const pdf = reader && Zotero.Items.get(reader.itemID);
		const header = notes?.selectedPanel?.querySelector(".parent-title-container");
		if (!workNote?.isNote() || workNote.deleted || !pdf?.parentItem || !header || !editor?.item?.isNote()
			|| isLibraryTabSelected(win) || sidebar.collapsed || sidebar.context.mode !== "notes") {
			readerNoteSwitch?.remove();
			return;
		}
		if (editor.item.parentID === pdf.parentID && editor.item.id !== workNote.id) pair.paperNoteID = editor.item.id;
		const paperNote = pair.paperNoteID && Zotero.Items.get(pair.paperNoteID);
		if (paperNote?.id === workNote.id || workNote.parentID === pdf.parentID && !paperNote) {
			readerNoteSwitch?.remove();
			return;
		}
		const label = s(editor.item.id === workNote.id ? "readerSwitchToPaperNote" : "readerSwitchToWorkNote");
		readerNoteSwitch ||= h(win.document, "button", {
			type: "button", class: "gnv-reader-note-switch",
			onclick: async () => {
				if (switchingReaderNote) return;
				const activeTabID = win.Zotero_Tabs.selectedID;
				const activePair = G?.readerNoteSwitches.get(win)?.get(activeTabID);
				const current = activeEditor();
				const activeReader = activePair && Zotero.Reader.getByTabID(activeTabID);
				const attachment = activeReader && Zotero.Items.get(activeReader.itemID);
				const parent = attachment?.parentItem;
				const pinned = activePair && Zotero.Items.get(activePair.workNoteID);
				if (!current?.item || !parent || !pinned || pinned.deleted) return;
				switchingReaderNote = true;
				try {
					if (current.mode === "edit") await current.saveSync();
					if (win.Zotero_Tabs.selectedID !== activeTabID || activeEditor() !== current) return;
					if (current.item.id !== pinned.id) await openNoteInReader(win, attachment, pinned);
					else {
						const saved = activePair.paperNoteID && Zotero.Items.get(activePair.paperNoteID);
						const target = saved?.parentID === parent.id && !saved.deleted ? saved : mostRecentlyModifiedNote(parent);
						if (target) await openNoteInReader(win, attachment, target);
						else await openNoteInReader(win, attachment, null, parent);
					}
				}
				catch (error) {
					Zotero.logError(error);
				}
				finally {
					switchingReaderNote = false;
				}
			},
		});
		if (readerNoteSwitch.textContent !== label) readerNoteSwitch.textContent = label;
		if (readerNoteSwitch.parentNode !== header) header.append(readerNoteSwitch);
	};
	const editorDocument = editor =>
		(editor?.getCurrentInstance?.()?._iframeWindow || editor?._iframe?.contentWindow)?.document;
	const libraryNoteEditor = () => libraryElement(win, "zotero-note-editor")
		|| win.ZoteroPane.itemPane?._noteEditor;
	const tabNoteEditor = () => win.document.getElementById(win.Zotero_Tabs?.selectedID)
		?.querySelector("note-editor.note-tab");
	const libraryEditors = ({ forMarkerStyling = false } = {}) => {
		const st = G?.windows.get(win);
		if (!st?.active || !isLibraryTabSelected(win)) return [];
		const inNotes = st.tab === "notes";
		if (!inNotes && !forMarkerStyling) return [];
		const pane = win.ZoteroPane.itemPane;
		const library = pane?.mode === "note" && !pane.collapsed
			? libraryNoteEditor() : null;
		const pinned = st.pinnedNotePane.hidden ? null : st.pinnedNoteEditor;
		return [library, pinned].filter(Boolean);
	};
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
			const readerAnnotations = transfer.getData("zotero/annotation");
			const centralReaderNote = st?.tab === "connections" && !isLibraryTabSelected(win)
				&& activeEditor() === editor && (st.connectionNavigator?.rootID === editor.item?.id
					|| st.pinnedNoteID === editor.item?.id);
			// Let the native reader drop import its annotations into the pinned note.
			if (readerAnnotations && centralReaderNote) return;
			const annotationData = readerAnnotations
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
				const insertedReferences = new Set();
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
						retainDroppedAnnotationReference(bullets, annotation);
						const attachment = bullets.children.length && Zotero.Items.get(annotation.attachmentItemID);
						if (attachment && annotation.id) {
							insertedReferences.add(annotationReferenceID(attachment.libraryID, attachment.key, annotation.id));
						}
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
							if (st?.active && st.tab === "annotations" && editor === workNoteEditor(win, st)) {
								if (insertedReferences.size && !currentView.state.doc.eq(before)) {
									if (st.recentAnnotationDrop?.noteID !== note.id) {
										st.recentAnnotationDrop = { noteID: note.id, references: new Map() };
									}
									for (const reference of insertedReferences) st.recentAnnotationDrop.references.set(reference, before);
								}
								syncOpenNoteAnnotations(win, st);
							}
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
		targetEditor: editor, editorIsCurrent: () => editor.isConnected && watchedEditors.has(editor),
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

	const popupNotes = new WeakMap();
	const populate = (editor, doc) => {
		const note = editor.item;
		if (!note?.isNote() || note.deleted) return;
		const popup = doc.querySelector(".more-dropdown .popup");
		if (!popup) return;
		const gallery = G?.windows.get(win);
		const canExtract = editor.mode === "edit" && (note.parentID || openExtractionPDF(win, note));
		const available = [...(canExtract ? commands : commands.slice(-1))];
		if (gallery) {
			const unpin = Boolean(note.id && gallery.pinnedNoteID === note.id);
			available.push([unpin ? "unpinNote" : "pinNote", async () => {
				if (editor.mode === "edit" && editor !== gallery.pinnedNoteEditor) await editor.saveSync();
				if (!note.id && note.isEditable()) await note.saveTx();
				if (!note.id || note.deleted) throw new Error("Cannot pin an unavailable note");
				// Saving can refresh or replace Zotero's editor. Complete the
				// action for the note selected at the time of the click.
				if (G?.windows.get(win) !== gallery) return;
				if (!gallery.active && !unpin) setActive(win, true);
				if ((gallery.pinnedNoteID === note.id) === unpin) togglePinnedNote(win, gallery, note);
			}, "pinNoteFailed"]);
		}
		const existing = [...popup.querySelectorAll("button.gnv-extraction-option")];
		// New notes can have no Zotero ID yet. Compare the item object so our
		// DOM changes do not cause the editor observer to rebuild the same menu.
		if (popupNotes.get(popup) === note && existing.length === available.length
			&& existing.every((button, index) => button.dataset.command === available[index][0])) return;
		popupNotes.set(popup, note);
		for (const node of popup.querySelectorAll(".gnv-extraction-option")) node.remove();
		if (!available.length) return;
		const options = doc.createDocumentFragment();
		options.append(h(doc, "div", { class: "separator gnv-extraction-option" }));
		for (const [key, run, errorKey] of available) {
			options.append(h(doc, "button", {
				class: "option gnv-extraction-option", type: "button", role: "menuitem", tabindex: "-1",
				"data-command": key,
				onmousedown: event => event.preventDefault(),
				onclick: async () => {
					if (busy || !editor.isConnected || editor.item !== note || note.deleted
						|| editorDocument(editor) !== doc || !G?.windows.has(win)) return;
					busy = true;
					try { await run(editor); }
					catch (error) {
						Zotero.logError(error);
						if (errorKey) Services.prompt.alert(win, "Trama", s(errorKey));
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
			entry.doc.removeEventListener("keydown", entry.onTyping, true);
			entry.doc.removeEventListener("focusin", entry.onTypingFocus, true);
			entry.doc.removeEventListener("pointerdown", entry.onTypingPointerDown, true);
			entry.removeBulletDrops();
			entry.removeNoteLinkMenu();
			entry.markerStyles?.remove();
			for (const node of entry.doc.querySelectorAll(".gnv-extraction-option")) node.remove();
		}
		watchedEditors.delete(editor);
	};

	const sync = () => {
		syncReaderNoteSwitch();
		const editors = new Set(contextPane?.querySelectorAll("note-editor") || []);
		const library = libraryNoteEditor();
		if (library) editors.add(library);
		const active = activeEditor();
		collapseNoteTagsOnOpen(active);
		if (active) editors.add(active);
		const tabEditor = tabNoteEditor();
		if (tabEditor) editors.add(tabEditor);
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
					onTyping: event => typingSound.play(event, editor),
					onTypingFocus: event => {
						if (editor.mode === "edit" && event.target.closest?.(".ProseMirror")?.isContentEditable) {
							typingSound.preload();
						}
					},
					onTypingPointerDown: event => {
						const gallery = G?.windows.get(win);
						if (event.button === 0 && gallery?.active && gallery.tab === "connections"
							&& libraryEditors({ forMarkerStyling: true }).includes(editor)) {
							gallery.clearConnectionSelection?.();
						}
						if (event.isTrusted && editor.mode === "edit" && event.target.closest?.(".ProseMirror")?.isContentEditable) {
							typingSound.warmUp();
						}
					},
					removeBulletDrops: listenForBulletDrops(editor, doc),
					removeNoteLinkMenu: installNoteLinkMenu(win, editor, doc,
						noteEditor => activeEditor() === noteEditor || libraryEditors({ forMarkerStyling: true }).includes(noteEditor)),
				};
				doc.addEventListener("keydown", entry.onTyping, true);
				doc.addEventListener("focusin", entry.onTypingFocus, true);
				doc.addEventListener("pointerdown", entry.onTypingPointerDown, true);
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
		readerNoteSwitch?.remove();
		for (const entry of watchedEditors) detach(entry);
		typingSound.close();
	};
}

// Switches to the Items tab and selects the card of the given item.
async function showItemCard(win, st, item) {
	st.tab = "items";
	// Consumed by the first render that gets as far as drawing the Items grid, even if the one started here is superseded by another.
	st.pendingReveal = item.id;
	// Same effect as clicking the card: keeps Zotero's selection in step with it.
	await win.ZoteroPane.selectItem(item.id);
	syncSelection(win, st, true);
	await render(win);
}

// Text of the first non-empty H1 in the note (author and year), or "" if there is none.
function getNoteHeading(win, noteHtml) {
	const doc = new win.DOMParser().parseFromString(noteHtml || "", "text/html");
	return firstNoteHeading(doc, "h1");
}

function firstNoteHeading(doc, selector) {
	for (const heading of doc.querySelectorAll(selector)) {
		const text = cleanInlineText(heading.textContent);
		if (text) return text;
	}
	return "";
}

/* ---------- permanent (standalone) notes ---------- */

// Annotations quoted in a note, read from the data-annotation attributes written by Zotero's note editor. The current colour of an annotation wins over the one saved in the note.
function noteAnnotationReferences(Parser, noteHtml) {
	const doc = new Parser().parseFromString(noteHtml || "", "text/html");
	return { ...collectNoteAnnotationReferences(doc), doc };
}

function collectNoteAnnotationReferences(content) {
	const references = new Map();
	let complete = true;
	for (const el of content.querySelectorAll("[data-annotation]")) {
		const data = readNoteMetadata(el.getAttribute("data-annotation"));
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
	const resolved = new Map();
	let complete = parsed.complete;
	const resolve = uri => {
		if (!resolved.has(uri)) resolved.set(uri, Zotero.URI.getURIItem(uri));
		return resolved.get(uri);
	};
	const resolveCitation = async citationItem => {
		const uris = citationItem?.uris;
		for (const uri of Array.isArray(uris) ? uris : []) {
			if (typeof uri !== "string") continue;
			const item = await resolve(uri);
			if (item?.isRegularItem()) return item;
		}
		return null;
	};
	const addPaper = paper => {
		if (!paper?.isRegularItem()) complete = false;
		else if (paper.libraryID === note.libraryID) papers.set(Zotero.URI.getItemURI(paper), paper);
	};
	for (const data of parsed.references.values()) {
		const attachment = data.attachmentURI && await resolve(data.attachmentURI);
		const parent = attachment?.parentItem;
		addPaper(parent?.isRegularItem() ? parent : await resolveCitation(data.citationItem));
	}
	// Dropping an item into Zotero's editor inserts a citation, without an annotation.
	for (const node of parsed.doc.querySelectorAll("[data-citation]")) {
		const citation = readNoteMetadata(node.getAttribute("data-citation"));
		if (!Array.isArray(citation?.citationItems) || !citation.citationItems.length) {
			complete = false;
			continue;
		}
		for (const item of citation.citationItems) addPaper(await resolveCitation(item));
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
	const additions = [...papers].filter(([uri, paper]) => !paper.deleted
		&& (!current.has(uri) || !paper.getRelationsByPredicate(predicate).includes(noteURI)));
	const removals = complete ? [...managed].filter(uri => !papers.has(uri)) : [];
	if (!additions.length && !removals.length) return;

	const removedPapers = new Map();
	for (const uri of removals) removedPapers.set(uri, await Zotero.URI.getURIItem(uri));
	const updated = new Set();
	await Zotero.DB.executeTransaction(async () => {
		if (!canSyncNoteRelations(note) || note.getNote() !== html) return;
		const saveOptions = { skipDateModifiedUpdate: true };
		let changed = false;
		for (const [uri, paper] of additions) {
			if (!paper.isEditable()) continue;
			const hadForward = note.getRelationsByPredicate(predicate).includes(uri);
			const hadReverse = paper.getRelationsByPredicate(predicate).includes(noteURI);
			const forward = !hadForward && note.addRelatedItem(paper);
			const reverse = !hadReverse && paper.addRelatedItem(note);
			// Only a wholly new pair may be removed later by Trama.
			if (forward && reverse) managed.add(uri);
			changed ||= forward;
			if (reverse) {
				await paper.save(saveOptions);
				updated.add(paper.id);
			}
		}
		for (const uri of removals) {
			const paper = removedPapers.get(uri);
			if (paper && !paper.isEditable()) continue;
			if (note.removeRelation(predicate, uri)) {
				changed = true;
				if (paper?.removeRelation(predicate, noteURI)) {
					await paper.save(saveOptions);
					updated.add(paper.id);
				}
			}
			managed.delete(uri);
		}
		if (changed) {
			await note.save(saveOptions);
			updated.add(note.id);
		}
	});

	if (managed.size !== saved.size || [...managed].some(uri => !saved.has(uri))) {
		if (managed.size) Zotero.Prefs.set(key, JSON.stringify([...managed]));
		else Zotero.Prefs.clear(key);
	}
	if (updated.size) await refreshRelatedSections([...updated]);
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
	const visible = new Set(filtered.filter(({ note }) => !note.parentID).map(({ note }) => note.id));
	for (const id of st.selectedCollectionNotes) {
		if (!visible.has(id)) st.selectedCollectionNotes.delete(id);
	}
	if (!visible.has(st.collectionNoteAnchor)) st.collectionNoteAnchor = null;
	if (st.noteViewMode === "kanban") renderNotesKanban(win, st, filtered);
	else renderOther(win, st, filtered, noteCard, "notes");
}

function noteCard(win, { note, parent, sources, inItems = false }) {
	const doc = win.document;
	const st = G.windows.get(win);
	const rawHtml = note.getNote();
	const hasParent = Boolean(parent);
	const parentTitle = hasParent ? (parent.getDisplayTitle() || s("untitled")) : s("standalone");
	const parsed = new win.DOMParser().parseFromString(rawHtml || "", "text/html");
	const title = firstNoteHeading(parsed, hasParent ? "h1" : "h1, h2, h3, h4, h5, h6") || note.getNoteTitle() || s("untitled");
	const bannerTitle = hasParent ? parentTitle : title;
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

	const pinBtn = h(doc, "button", {
		type: "button",
		class: inItems ? "gnv-note-banner-action gnv-note-pin" : "gnv-annot-eye gnv-note-pin",
		onclick: event => {
			event.stopPropagation();
			if (event.detail <= 1) togglePinnedNote(win, st, note);
		},
		ondblclick: event => event.stopPropagation(),
	}, icon(doc, "pin"));
	updateNotePinButton(pinBtn, st.pinnedNoteID === note.id);

	const card = h(doc, "div", {
		class: "gnv-card gnv-note" + (hasParent ? "" : " gnv-note-standalone")
			+ (inItems ? " gnv-item-card gnv-note-compact" : "")
			+ ((inItems ? st.selItems.has(note.id) : isNoteCardSelected(st, note.id)) ? " gnv-selected" : ""),
	},
		h(doc, "div", { class: "gnv-note-banner" },
			h(doc, "span", { class: "gnv-note-badge" }, icon(doc, hasParent ? "journal" : "bulb")),
			h(doc, "span", { class: "gnv-note-paper", title: bannerTitle }, bannerTitle),
			inItems && !hasParent && h(doc, "button", {
				type: "button", class: "gnv-note-banner-action", title: s("connections"), "aria-label": s("connections"),
				onclick: event => {
					event.stopPropagation();
					const sourceID = win.ZoteroPane.getSelectedItems()?.[0]?.id;
					st.connectionNavigator = createConnectionNavigator(note.id, sourceID);
					switchTramaTab(win, st, "connections");
				},
				ondblclick: event => event.stopPropagation(),
			}, icon(doc, "network")),
			inItems && pinBtn),
		h(doc, "div", { class: "gnv-body gnv-note-body" },
			hasParent && h(doc, "div", { class: "gnv-title gnv-note-title", title }, title),
			hasSummary && h(doc, "span", { class: "gnv-note-summary-badge" }, s("summaryLabel")),
			cardText && h(doc, "div", {
				class: "gnv-snippet gnv-note-snippet" + (hasSummary ? " gnv-note-summary-text" : ""),
				style: length ? `-webkit-line-clamp:${length.lines}` : null,
			}, cardText),
			tags),
		inItems && itemCardActions(win, note, ratingBar));

	decorateNoteColor(win, card, note, hasParent ? null : sources);
	if (!hasParent) decorateStandaloneNoteSources(win, card, sources);
	if (!note.parentID) {
		const banner = card.querySelector(".gnv-note-banner");
		if (inItems) bindCollectionItemDrag(win, st, banner, note, "items");
		else bindNoteCollectionDrag(win, st, banner, note);
	}

	card._gnvNoteID = note.id;
	const selectNote = ({ metaKey, ctrlKey, shiftKey } = {}) => {
		const grid = st.otherGrid;
		const toggle = Zotero.isMac ? metaKey : ctrlKey;
		const selected = st.selectedCollectionNotes;
		if (!hasParent && (toggle || shiftKey)) {
			const ids = [...grid.querySelectorAll(".gnv-note-standalone")].map(card => card._gnvNoteID);
			const anchor = ids.indexOf(st.collectionNoteAnchor ?? st.selNote);
			const index = ids.indexOf(note.id);
			if (shiftKey && anchor >= 0 && index >= 0) {
				if (!toggle) selected.clear();
				for (const id of ids.slice(Math.min(anchor, index), Math.max(anchor, index) + 1)) selected.add(id);
			}
			else {
				if (!selected.size && ids.includes(st.selNote)) selected.add(st.selNote);
				if (toggle && selected.has(note.id)) selected.delete(note.id);
				else selected.add(note.id);
				st.collectionNoteAnchor = note.id;
			}
			st.selNote = null;
			paintNoteCardSelection(st);
			return;
		}
		selected.clear();
		st.collectionNoteAnchor = hasParent ? null : note.id;
		for (const c of grid.querySelectorAll(".gnv-card.gnv-selected")) c.classList.remove("gnv-selected");
		card.classList.add("gnv-selected");
		st.selNote = note.id;
		st.noteSelection = st.noteSelection
			.then(() => showInItemPane(win, note))
			.catch(e => Zotero.logError(e));
	};
	if (inItems) {
		card._gnvItemID = note.id;
		bindItemContextMenu(win, st, card, note);
		card.addEventListener("click", event => {
			if (event.detail <= 1) selectItemCard(win, st, note, event);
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
		if (event.dataTransfer?.types.includes("zotero/item")) return;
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
	const visible = Boolean(note && (st.tab === "items" || st.tab === "notes" || st.tab === "annotations" || st.tab === "connections"));
	const panel = st.pinnedNotePane;
	const editor = st.pinnedNoteEditor;
	const mode = note?.isEditable() ? "edit" : "view";
	if (editor && (editor.item !== note || editor.mode !== mode)) closePinnedNoteEditor(st);
	panel.hidden = !visible;
	st.pinnedNoteDivider.hidden = !visible;
	st.overlay.classList.toggle("gnv-has-pinned-note", visible);
	st.overlay.classList.toggle("gnv-items-pinned-note", visible && st.tab === "items");
	st.overlay.classList.toggle("gnv-connection-pinned-note", visible && st.tab === "connections");
	for (const card of st.overlay.querySelectorAll(".gnv-note")) {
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
				togglePinnedNote(win, st, note);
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
	if (st.tab === "annotations") syncOpenNoteAnnotations(win, st);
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

async function openAnnotation(win, st, att, ann) {
	const opts = { allowDuplicate: false };
	let position = null;
	try { position = JSON.parse(ann.annotationPosition); } catch (e) { }
	const pinned = await savePinnedReaderNote(st, att.libraryID);
	if (pinned) {
		return openNoteInReader(win, att, pinned, null, {
			rememberWorkNote: true,
			location: position ? { position } : { annotationID: ann.key },
			annotationID: position ? ann.key : null,
		});
	}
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

function workNoteEditor(win, st) {
	if (!st.pinnedNotePane.hidden && st.pinnedNoteEditor) return st.pinnedNoteEditor;
	const pane = win.ZoteroPane.itemPane;
	return !pane?.collapsed && pane?.mode === "note" ? libraryElement(win, "zotero-note-editor") : null;
}

function syncOpenNoteAnnotations(win, st) {
	const editor = workNoteEditor(win, st);
	const note = editor?.item;
	const valid = note?.isNote() && !note.deleted;
	const html = valid ? note.getNote() : "";
	let liveHTML = null;
	let currentDoc;
	if (valid) {
		const instance = editor.getCurrentInstance?.();
		if (instance?._item?.id === note.id) {
			try {
				const frame = instance._iframeWindow?.wrappedJSObject;
				const serialized = frame?.getDataSync?.(true)?.html;
				if (typeof serialized === "string") liveHTML = serialized;
				if (st.recentAnnotationDrop?.noteID === note.id) currentDoc = frame?._currentEditorInstance?._getHistoryView()?.state.doc;
			}
			catch (error) {
				// The editor may still be loading. Saved references remain available.
			}
		}
	}
	if (!valid || st.recentAnnotationDrop?.noteID !== note.id) st.recentAnnotationDrop = null;
	const pending = st.recentAnnotationDrop?.references;
	if (st.openNoteAnnotationsNoteID === note?.id && st.openNoteAnnotationsHTML === html
		&& st.openNoteAnnotationsLiveHTML === liveHTML && !pending?.size) return;
	st.openNoteAnnotationsNoteID = note?.id;
	st.openNoteAnnotationsHTML = html;
	st.openNoteAnnotationsLiveHTML = liveHTML;
	st.openNoteAnnotations.clear();
	st.openNoteAnnotationURIs = new Set();
	st.openNoteExcerptDocuments = [];
	st.openNoteExcerptsByPaper = new Map();
	// Once the editor has serialized the current note, its content also reflects
	// deletions that have not yet reached Zotero's saved copy.
	const source = liveHTML ?? html;
	if (source) {
		const { references, doc } = noteAnnotationReferences(win.DOMParser, source);
		st.openNoteExcerptDocuments.push(doc.body);
		for (const { attachmentURI, annotationKey } of references.values()) {
			if (!attachmentURI) continue;
			st.openNoteAnnotationURIs.add(`${attachmentURI}|${annotationKey}`);
			try {
				const attachment = Zotero.URI.getURIItemLibraryKey(attachmentURI);
				if (attachment) {
					const id = annotationReferenceID(attachment.libraryID, attachment.key, annotationKey);
					st.openNoteAnnotations.add(id);
					pending?.delete(id);
				}
			}
			catch (error) {
				Zotero.debug("[Trama] Could not resolve note annotation reference: " + error);
			}
		}
	}
	for (const [id, before] of pending || []) {
		if (currentDoc?.eq(before)) pending.delete(id);
		else st.openNoteAnnotations.add(id);
	}
	for (const card of annotationCards(st)) {
		updateAnnotationNoteIndicator(st, card);
	}
}

function annotationExcerptInOpenNote(st, ann, paper) {
	const excerpt = cleanInlineText(visibleBulletText(ann.annotationText || ""));
	if (!paper || excerpt.length < 24 || !st.openNoteExcerptDocuments?.length) return false;
	let passages = st.openNoteExcerptsByPaper.get(paper.id);
	if (!passages) {
		passages = st.openNoteExcerptDocuments.flatMap(content => paperReferencesInNote(content, paper)
			.map(block => cleanInlineText(visibleBulletText(block.textContent))));
		st.openNoteExcerptsByPaper.set(paper.id, passages);
	}
	return passages.some(passage => {
		const quote = passage.replace(/^[“"«]\s*/, "");
		if (!quote.startsWith(excerpt)) return false;
		const rest = quote.slice(excerpt.length).trimStart();
		return !rest || /^[”"»(]/.test(rest);
	});
}

function updateAnnotationNoteIndicator(st, card) {
	const { referenceID, uriReference, colorIndicator, ann, parent } = card._gnv;
	const linked = st.openNoteAnnotations.has(referenceID)
		|| st.openNoteAnnotationURIs?.has(uriReference)
		|| annotationExcerptInOpenNote(st, ann, parent);
	const status = TramaSettings.italian() ? "Già presente nella nota aperta" : "Already in the open note";
	const action = ann.isEditable() ? s("changeAnnotationColor") : "";
	const label = [action, linked ? status : ""].filter(Boolean).join(" · ");
	card.classList.toggle("gnv-annotation-in-note", linked);
	if (!ann.isEditable()) colorIndicator.hidden = !linked;
	colorIndicator.title = label;
	colorIndicator.setAttribute("aria-label", label);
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

function bindCardMarquee(win, st, tab) {
	const items = tab === "items";
	const grid = items ? st.itemsGrid : st.otherGrid;
	const paint = selected => {
		if (items) paintItemCardSelection(st, selected);
		else {
			st.selAnn = selected;
			syncAnnotationSelection(st);
		}
	};
	let gesture;
	const finish = (restore = false) => {
		if (!gesture) return false;
		const { id, box, previous } = gesture;
		gesture = null;
		box?.remove();
		if (grid.hasPointerCapture(id)) grid.releasePointerCapture(id);
		if (restore && box) {
			paint(items ? st.selItems : previous);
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
			const cards = items ? grid.querySelectorAll(".gnv-item-card") : annotationCards(st);
			for (const card of cards) {
				const rect = card.getBoundingClientRect();
				if (left < rect.right && right > rect.left && top < rect.bottom && bottom > rect.top) {
					selected.add(items ? card._gnvItemID : card._gnv.ann.key);
				}
			}
		}
		Object.assign(gesture.box.style, {
			left: `${left}px`, top: `${top}px`,
			width: `${Math.max(0, right - left)}px`, height: `${Math.max(0, bottom - top)}px`,
		});
		gesture.selection = selected;
		paint(selected);
	};
	grid.addEventListener("pointerdown", event => {
		if (gesture || !st.active || st.tab !== tab || event.button !== 0 || event.pointerType !== "mouse"
			|| (items && Zotero.isMac && event.ctrlKey)
			|| (event.target !== grid && !event.target.matches?.(".gnv-kanban-body, .gnv-kanban-column")
				&& !(items && event.target.matches?.(".gnv-empty")))) return;
		const bounds = grid.getBoundingClientRect();
		if (event.clientX >= bounds.left + grid.clientWidth || event.clientY >= bounds.top + grid.clientHeight) return;
		gesture = {
			id: event.pointerId, startX: event.clientX, startY: event.clientY,
			scrollX: grid.scrollLeft, scrollY: grid.scrollTop,
			additive: event.shiftKey || event.ctrlKey || event.metaKey, previous: new Set(items ? st.selItems : st.selAnn),
		};
		grid.setPointerCapture(event.pointerId);
		event.preventDefault();
	});
	grid.addEventListener("pointermove", event => {
		if (gesture?.id !== event.pointerId) return;
		if (!gesture.box) {
			if (Math.hypot(event.clientX - gesture.startX, event.clientY - gesture.startY) < 4) return;
			cancelCardPreview(win, st);
			gesture.box = h(win.document, "div", { class: "gnv-selection-marquee", "aria-hidden": "true" });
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
			if (!items) st.selAnchor = null;
		}
		const { selection } = gesture;
		finish();
		if (items) {
			st.itemSelectionAnchor = null;
			st.itemMenuRequest = null;
			applyItemCardSelection(win, st, selection ?? new Set());
		}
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


function mostRecentlyModifiedNote(parent) {
	return parent.getNotes()
		.map(id => Zotero.Items.get(id))
		.filter(note => note && !note.deleted)
		.sort((a, b) => (b.dateModified || "").localeCompare(a.dateModified || ""))[0];
}

// Shows the latest note of the annotated paper, or the paper itself if it has no notes.
function showAnnotationSource(win, st, parent) {
	if (!parent) return;
	const note = mostRecentlyModifiedNote(parent);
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
	let colorIndicator;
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
		colorIndicator = colorButton;
	}
	else {
		colorIndicator = h(doc, "span", { class: "gnv-annot-eye gnv-annotation-color-btn", role: "img", hidden: "" });
	}
	card.append(colorIndicator);

	const referenceID = annotationReferenceID(att?.libraryID, att?.key, ann.key);
	const uriReference = att ? `${Zotero.URI.getItemURI(att)}|${ann.key}` : null;
	card._gnv = { ann, att, parent, referenceID, uriReference, colorIndicator };
	updateAnnotationNoteIndicator(st, card);
	bindCardPreview(win, st, card, "annotations",
		() => openAnnotationQuickLook(win, st, card),
		() => showAnnotationSource(win, st, parent),
		event => onAnnotationClick(st, card, event));
	card.addEventListener("dblclick", (ev) => {
		ev.preventDefault();
		// Wait for the item pane selection, so that it cannot interfere with opening the PDF.
		st.noteSelection
			.then(() => openAnnotation(win, st, att, ann))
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

function makeReaderReminder(doc, reader, attachment) {
	const title = s("readerReminder");
	const pref = `${TramaSettings.prefix}readerReminder.${attachment.libraryID}.${attachment.key}`;
	const read = () => {
		const saved = TramaSettings.readJSON(pref, null);
		return typeof saved?.text === "string" && Number.isSafeInteger(saved.pageIndex) && saved.pageIndex >= 0
			? saved : null;
	};
	const currentPage = () => {
		const stats = displayedReaderPageStats(reader);
		const pageIndex = stats?.pageIndex ?? reader.getPrimaryViewState?.()?.pageIndex;
		return Number.isSafeInteger(pageIndex) && pageIndex >= 0
			? { pageIndex, pageLabel: stats?.pageLabel || reader.getCurrentPage?.() || String(pageIndex + 1) }
			: null;
	};
	const pageLabel = page => s("readerReminderPage").replace("{page}", page.pageLabel || page.pageIndex + 1);
	const bookmark = icon(doc, "bookmark");
	bookmark.setAttribute("aria-hidden", "true");
	const button = h(doc, "button", {
		class: "toolbar-button gnv-reminder-toggle", type: "button", title, "aria-label": title,
		"aria-expanded": "false", "aria-controls": "gnv-reader-reminder", popovertarget: "gnv-reader-reminder",
	}, bookmark);
	const panel = h(doc, "section", { id: "gnv-reader-reminder", popover: "auto", "aria-label": title });
	const action = (label, run) => h(doc, "button", { type: "button", onclick: run }, s(label));
	const close = () => {
		if (panel.matches(":popover-open")) panel.hidePopover();
		button.focus();
	};
	const refreshBadge = () => button.classList.toggle("gnv-has-reminder", Boolean(read()));
	const edit = (page, text = "") => {
		if (!page) {
			panel.replaceChildren(h(doc, "p", { role: "status" }, s("readerReminderWaiting")));
			return;
		}
		const input = h(doc, "textarea", { rows: 3, placeholder: s("readerReminderPlaceholder"),
			"aria-label": s("readerReminderPlaceholder") });
		input.value = text;
		const save = h(doc, "button", { type: "submit" }, s("readerReminderSave"));
		save.disabled = !text.trim();
		input.addEventListener("input", () => { save.disabled = !input.value.trim(); });
		const form = h(doc, "form", { onsubmit: event => {
			event.preventDefault();
			const value = input.value.trim();
			if (!value) return;
			Zotero.Prefs.set(pref, JSON.stringify({ pageIndex: page.pageIndex, pageLabel: page.pageLabel, text: value }));
			refreshBadge();
			render();
			panel.querySelector("button")?.focus();
		} },
		h(doc, "small", {}, pageLabel(page)), input, h(doc, "div", { class: "gnv-reminder-actions" }, save));
		panel.replaceChildren(form);
		if (panel.matches(":popover-open")) input.focus();
	};
	const render = () => {
		const saved = read();
		if (!saved) return edit(currentPage());
		const status = h(doc, "small", { role: "status", hidden: "" });
		panel.replaceChildren(h(doc, "small", {}, pageLabel(saved)),
			h(doc, "p", { class: "gnv-reminder-text" }, saved.text), status,
			h(doc, "div", { class: "gnv-reminder-actions" },
				action("readerReminderGo", async () => {
					try {
						await reader.navigate({ pageIndex: saved.pageIndex });
						close();
					}
					catch (error) {
						Zotero.logError(error);
						status.textContent = s("readerReminderError");
						status.hidden = false;
					}
				}),
				action("readerReminderEdit", () => edit(saved, saved.text)),
				action("readerReminderDone", () => {
					Zotero.Prefs.clear(pref);
					refreshBadge();
					close();
				})));
	};
	button.addEventListener("click", event => {
		event.preventDefault();
		event.stopPropagation();
		if (panel.matches(":popover-open")) return close();
		const bounds = button.getBoundingClientRect();
		const right = Math.max(8, doc.defaultView.innerWidth - bounds.right);
		panel.style.inset = `${bounds.bottom + 5}px ${right}px auto auto`;
		panel.style.maxWidth = `calc(100vw - ${right + 8}px)`;
		panel.style.maxHeight = `calc(100vh - ${bounds.bottom + 13}px)`;
		refreshBadge();
		render();
		panel.showPopover();
		panel.querySelector("textarea, button")?.focus();
	});
	panel.addEventListener("toggle", () =>
		button.setAttribute("aria-expanded", String(panel.matches(":popover-open"))));
	panel.addEventListener("keydown", event => {
		if (event.key !== "Escape") return;
		event.stopPropagation();
		event.preventDefault();
		close();
	});
	refreshBadge();
	doc.body.append(panel);
	return { button, cleanup() { button.remove(); panel.remove(); } };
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
	const reminder = makeReaderReminder(doc, reader, attachment);
	const toolbarGroup = h(doc, "span", {
		class: "gnv-reader-toolbar-group",
		style: "display:inline-flex;flex:none;flex-flow:row nowrap;align-items:center;gap:2px",
	}, button, reminder.button);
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
		if (toolbarGroup.isConnected) return;
		if (appendToToolbar) appendToToolbar(toolbarGroup);
		else doc.querySelector(".toolbar .custom-sections, .toolbar .end")?.append(toolbarGroup);
	}
	const cleanup = () => {
		cancelPrefetch?.();
		state.readerCitations.delete(doc);
		doc.defaultView?.removeEventListener("pagehide", cleanup);
		reminder.cleanup();
		toolbarGroup.remove();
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
			? [...new Set(saved.hiddenReadingStates.filter(state => state === "unassigned" || G.settings.reading.states.some(entry => entry.id === state)))]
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
		(focus || panel.querySelector(".gnv-items-sort-fields button") || summary).focus();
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
			const directionLabel = s(direction === "asc" ? "itemsSortAsc" : "itemsSortDesc");
			return h(doc, "li", { class: "gnv-items-sort-row" },
				h(doc, "span", {}, labels[key]),
				button("direction", directionLabel, directionLabel, false,
					() => update(order.map(entry => entry.key === key
						? itemSortCriterion(key, direction === "asc" ? "desc" : "asc") : entry), identifier("direction"))),
				button("up", "↑", s("itemsSortUp"), index === 0, () => move(-1, "up")),
				button("down", "↓", s("itemsSortDown"), index === order.length - 1, () => move(1, "down")),
				button("remove", "×", s("itemsSortRemove"), false,
					() => update(order.filter(entry => entry.key !== key))));
		});
		const available = Object.entries(labels).filter(([key]) => !order.some(entry => entry.key === key));
		const add = available.length ? h(doc, "div", {
			class: "gnv-items-sort-fields", role: "group", "aria-label": s("itemsSortAdd"),
		}, available.map(([key, label]) => h(doc, "button", {
			type: "button", onclick: () => update([...order, itemSortCriterion(key)], `${key}-direction`),
		}, label))) : null;
		panel.replaceChildren(...[
			rows.length ? h(doc, "ol", {}, rows) : h(doc, "div", {}, s("itemsSortNative")),
			add,
			rows.length ? h(doc, "button", { type: "button", onclick: () => update([]) }, s("itemsSortNative")) : null,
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
	const standalone = h(doc, "input", { type: "checkbox", onchange: apply });
	panel.append(h(doc, "label", {}, standalone, s("standaloneFilter")));
	const reset = h(doc, "button", { type: "button", class: "gnv-filter-reset", onclick: () => {
		for (const box of boxes.values()) box.checked = true;
		standalone.checked = true;
		apply();
		summary.focus();
	} }, s("readingShowAll"));
	panel.append(reset);
	st.refreshReadingFilter = () => {
		for (const box of boxes.values()) box.parentNode.remove();
		boxes.clear();
		const states = G.settings.reading.states;
		for (const state of [...states.map(entry => entry.id), "unassigned"]) {
			const box = h(doc, "input", { type: "checkbox", onchange: apply });
			boxes.set(state, box);
			standalone.parentNode.before(h(doc, "label", {}, box, TramaSettings.readingLabel(state, states)));
		}
		st.hiddenReadingStates = st.hiddenReadingStates.filter(state => boxes.has(state));
		refresh();
	};
	st.refreshReadingFilter();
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
	const papers = [];
	for (const option of select.options) {
		const paperLabel = option.dataset.paperLabel;
		if (paperLabel === undefined) continue;
		const isOpen = openPapers.has(Number(option.value));
		option.classList.toggle("gnv-paper-open", isOpen);
		const label = isOpen ? `> ${paperLabel}` : paperLabel;
		if (option.textContent !== label) option.textContent = label;
		papers.push({ option, isOpen, order: Number(option.dataset.paperOrder) });
	}
	papers.sort((a, b) => Number(b.isOpen) - Number(a.isOpen) || a.order - b.order);
	const selected = select.value;
	for (const [index, { option }] of papers.entries()) {
		const current = select.options[index + 1];
		if (current !== option) select.insertBefore(option, current);
	}
	if (select.value !== selected) select.value = selected;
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
			papersMap.set(key, a.parent);
		}
	}
	const collator = Zotero.getLocaleCollation();
	const papers = [...papersMap.entries()].map(([id, paper]) => ({
		id,
		author: paper.getCreators()[0]?.lastName || paper.firstCreator || "",
		displayAuthor: paper.firstCreator,
		year: itemYear(paper),
		title: paper.getDisplayTitle() || s("untitled"),
	})).sort((a, b) => Number(!a.author) - Number(!b.author)
		|| collator.compareString(1, a.author, b.author)
		|| Number(!a.year) - Number(!b.year)
		|| collator.compareString(1, a.year, b.year)
		|| collator.compareString(1, a.title, b.title));
	const titleSegments = new Intl.Segmenter(Zotero.locale || "en");
	const paperOptions = papers.map(({ id, displayAuthor, year, title }, index) => {
		const prefix = [displayAuthor, year].filter(Boolean).join(" · ");
		const characters = Array.from(titleSegments.segment(title), part => part.segment);
		const maxTitleLength = 48;
		const excerpt = characters.length > maxTitleLength
			? characters.slice(0, maxTitleLength - 1).join("").trimEnd() + "…" : title;
		const label = [prefix, excerpt].filter(Boolean).join(" — ");
		return h(doc, "option", {
			value: id,
			"data-paper-label": label,
			"data-paper-order": index,
			title: [prefix, title].filter(Boolean).join(" — "),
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

function updateDecorativeIcon(st) {
	const { decorativeIcons, companion } = G.settings.appearance;
	const choice = showChristmasTree() ? "christmas" : decorativeIcons ? companion : "none";
	const decoration = st.decorativeIcon;
	decoration.hidden = choice === "none";
	if (decoration.dataset.choice === choice) return;
	decoration.dataset.choice = choice;
	if (choice === "christmas") decoration.textContent = "🎄";
	else if (choice === "none") decoration.replaceChildren();
	else decoration.replaceChildren(TramaSettings.companionIcon(decoration.ownerDocument, choice));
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
	updateDecorativeIcon(st);
	updateChristmasSnow(win, st);
	const readerSelected = !isLibraryTabSelected(win);
	if (readerSelected !== st.previewPausedForReader) {
		st.previewPausedForReader = readerSelected;
		if (readerSelected) stopBackgroundPreviews(st);
		else scheduleBackgroundPreviews(win, st);
	}
	if (st.tab === "items") {
		updateItemReaderBadges(st);
		for (const { _gnvCover: cover } of st.itemCards.values()) {
			if (cover?._gnvEl?.classList.contains("gnv-preview-ready")) updateCoverReadingProgress(cover);
		}
	}
	if (st.tab === "annotations") {
		updateOpenPaperIndicators(st.filtersEl.querySelector(".gnv-paper-select"));
		syncOpenNoteAnnotations(win, st);
	}
	syncSelection(win, st);
	if (st.tab === "connections") {
		const selectedID = win.ZoteroPane.getSelectedItems()?.[0]?.id;
		const collectionID = win.ZoteroPane.getSelectedCollections?.()[0]?.id;
		if (collectionID !== st.connectionCollectionID
			|| (!st.connectionNoteOpening && selectedID !== st.connectionNavigator?.sourceID)) scheduleRender(win, 0);
		return;
	}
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
		itemYear(item), item.getField("publicationTitle"), item.getField("DOI"), item.getField("extra"),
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

	for (const [state, column] of st.readingColumns) {
		if (!st.itemsKanban || groups.has(state)) continue;
		column.element.remove();
		st.readingColumns.delete(state);
		st.itemsFooterKeys.delete(state);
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
				: TramaSettings.readingLabel(state, G.settings.reading.states);
			column.title.textContent = label;
			column.count.textContent = `(${entries.length})`;
			column.element.firstElementChild.title = label;
			column.element.style.setProperty("--gnv-kanban-color",
				G.settings.reading.states.find(entry => entry.id === state)?.color || "#888888");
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
				card.classList.toggle("gnv-selected", st.selItems.has(item.id));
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
	if (st.itemSelectionRequest) return;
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
	st.selItems = new Set(selected.map(item => {
		while (item.parentItem) item = item.parentItem;
		return item.id;
	}));
	st.selItem = st.selItems.values().next().value ?? null;
	st.selNote = first && first.isNote() ? first.id : null;
	if (st.pendingReveal != null) st.pendingReveal = st.selItem;

	paintItemCardSelection(st);
	paintNoteCardSelection(st);
}

function isNoteCardSelected(st, id) {
	return st.selectedCollectionNotes.size ? st.selectedCollectionNotes.has(id) : st.selNote === id;
}

function paintNoteCardSelection(st) {
	for (const card of st.otherGrid.querySelectorAll(".gnv-note")) {
		card.classList.toggle("gnv-selected", isNoteCardSelected(st, card._gnvNoteID));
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
		if (match) target = card;
	}
	if (!target) return;

	// Only the grid is scrolled: scrollIntoView() could also move its ancestors.
	const gridRect = grid.getBoundingClientRect();
	const cardRect = target.getBoundingClientRect();
	grid.scrollTop += cardRect.top - gridRect.top - (gridRect.height - cardRect.height) / 2;
}

const CONNECTION_PAGE_SIZE = 80;
const CONNECTION_MIN_ZOOM = 0.7;
const CONNECTION_MAX_ZOOM = 1.5;

async function getConnectedItems(item) {
	const predicate = Zotero.Relations.relatedItemPredicate;
	const uri = Zotero.URI.getItemURI(item);
	const [outgoing, incoming] = await Promise.all([
		Promise.all(item.getRelationsByPredicate(predicate).map(target => Zotero.URI.getURIItem(target))),
		Zotero.Relations.getByObject("item", uri),
	]);
	const related = new Map();
	for (const target of [...outgoing, ...incoming.filter(edge => edge.predicate === predicate).map(edge => edge.subject)]) {
		if (target && !target.deleted && target.id !== item.id) related.set(target.id, target);
	}
	return [...related.values()];
}

async function connectionGraph(root, expanded, limit, isVisible, stale) {
	const nodes = new Map([[root.id, { item: root, level: 0 }]]);
	let depth = 1;
	let limited = false;
	for (const node of nodes.values()) {
		const neighbors = await getConnectedItems(node.item);
		if (stale()) return null;
		node.neighbors = neighbors.filter(item => item.id === root.id || isVisible(item));
		if (node.item.id !== root.id && !expanded.has(node.item.id)) continue;
		for (const item of node.neighbors) {
			if (nodes.has(item.id)) continue;
			if (nodes.size >= limit) limited = true;
			else {
				const level = node.level + 1;
				nodes.set(item.id, { item, level, parentID: node.item.id });
				depth = Math.max(depth, level);
			}
		}
	}
	return { nodes, limited, depth };
}

function shortestVisibleConnectionPath(edges, rootID, targetID) {
	const path = new Map();
	if (targetID === rootID) return path;
	const neighbors = new Map();
	for (const { from, to } of edges) {
		if (!neighbors.has(from)) neighbors.set(from, []);
		if (!neighbors.has(to)) neighbors.set(to, []);
		neighbors.get(from).push(to);
		neighbors.get(to).push(from);
	}
	const queue = [rootID];
	const predecessors = new Map([[rootID, null]]);
	for (const id of queue) {
		if (id === targetID) {
			for (let node = id; node !== rootID; node = predecessors.get(node)) {
				path.set(node, predecessors.get(node));
			}
			break;
		}
		for (const neighbor of neighbors.get(id) || []) {
			if (predecessors.has(neighbor)) continue;
			predecessors.set(neighbor, id);
			queue.push(neighbor);
		}
	}
	return path;
}

function connectionPositions(nodes, previous, aspect, branchID, manualLayout) {
	const widths = [];
	for (const { element } of nodes.values()) {
		const label = element.querySelector(".gnv-connection-label-text");
		if (!label?.firstChild) continue;
		const range = element.ownerDocument.createRange();
		range.selectNodeContents(label);
		const lines = [...range.getClientRects()];
		if (lines.length < 2) continue;
		const textWidth = Math.ceil(Math.max(...lines.map(line => line.width))) + 1;
		const reduction = label.clientWidth - textWidth;
		if (reduction > 2) widths.push({ element, width: element.offsetWidth - reduction, height: element.offsetHeight });
	}
	for (const { element, width } of widths) element.style.width = `${width}px`;
	const rewrapped = widths.filter(({ element, height }) => element.offsetHeight > height);
	for (const { element } of rewrapped) element.style.removeProperty("width");
	const rings = new Map();
	for (const node of nodes.values()) {
		node.width = node.element.offsetWidth || (node.item.isNote() ? 184 : 210);
		node.height = node.element.offsetHeight || 48;
		if (!rings.has(node.level)) rings.set(node.level, []);
		rings.get(node.level).push(node);
	}
	const root = nodes.values().next().value;
	if (previous?.has(root.item.id)) {
		placeMetroExpansion(nodes, previous, aspect, branchID, manualLayout);
	}
	else {
		placeConnectionBands(nodes, rings, aspect);
		refineMetroPositions(nodes, rings, aspect);
		for (const node of nodes.values()) {
			node.x *= 1.10;
			node.y *= 1.10;
		}
	}
	if (!manualLayout && rings.size > 2) refineConnectionSectors(nodes, root, previous, aspect);
	const coordinates = [...nodes.values()];
	const left = Math.min(...coordinates.map(node => node.x - node.width / 2)) - 20;
	const right = Math.max(...coordinates.map(node => node.x + node.width / 2)) + 20;
	const top = Math.min(...coordinates.map(node => node.y - node.height / 2)) - 24;
	const bottom = Math.max(...coordinates.map(node => node.y + node.height / 2)) + 48;
	if (manualLayout) {
		const halfWidth = Math.max(root.x - left, right - root.x);
		const halfHeight = Math.max(root.y - top, bottom - root.y);
		return { left: root.x - halfWidth, top: root.y - halfHeight, width: 2 * halfWidth, height: 2 * halfHeight };
	}
	return { left, top, width: right - left, height: bottom - top };
}

function refineConnectionSectors(nodes, root, previous, aspect) {
	if (nodes.size > 16) return;
	const stations = [...nodes.values()];
	const links = stations.flatMap(node => node.neighbors.map(item => nodes.get(item.id))
		.filter(other => other && (node.item.id < other.item.id
			|| !other.neighbors.some(item => item.id === node.item.id)))
		.map(other => [node, other]));
	if (links.length > 26) return;
	const sector = ({ x, y }) => {
		const horizontal = Math.abs(x - root.x) / (root.width + 54);
		const vertical = Math.abs(y - root.y) / (root.height + 54);
		return horizontal > vertical ? (x < root.x ? 0 : 1) : (y < root.y ? 2 : 3);
	};
	const branchFor = new Map();
	for (const node of stations) {
		if (node !== root) branchFor.set(node, node.level === 1 ? node : branchFor.get(nodes.get(node.parentID)));
	}
	const branches = [...new Set(branchFor.values())].filter(Boolean);
	const score = () => {
		const [obstructions, overlap, crossings, directBends, bends, length, extent] = metroTrackScore(nodes, links, root, aspect);
		const sides = [0, 0, 0, 0];
		for (const branch of branches) sides[sector(branch)]++;
		const crowding = sides.reduce((sum, count) => sum + count * (count - 1) / 2, 0);
		const dispersed = stations.filter(node => {
			const branch = branchFor.get(node);
			return branch && sector(node) !== sector(branch);
		}).length;
		return [obstructions, length + extent / 2 + 28 * (directBends + bends)
			+ 30 * crossings + overlap / 2 + 50 * crowding + 70 * dispersed];
	};
	const fits = group => group.every(node => stations.every(other => other === node
		|| Math.abs(node.x - other.x) >= (node.width + other.width) / 2 + 12
		|| Math.abs(node.y - other.y) >= (node.height + other.height) / 2 + 12));
	for (const branch of branches) {
		const group = stations.filter(node => branchFor.get(node) === branch && !previous?.has(node.item.id));
		if (!group.length) continue;
		const lead = group[0];
		const anchor = nodes.get(lead.parentID) || root;
		const dx = (anchor.width + lead.width) / 2 + 42;
		const dy = (anchor.height + lead.height) / 2 + 42;
		const original = group.map(({ x, y }) => ({ x, y }));
		let best = original;
		let bestScore = score();
		for (const [x, y] of [[-dx, 0], [dx, 0], [0, -dy], [0, dy]]) {
			const offsetX = anchor.x + x - original[0].x;
			const offsetY = anchor.y + y - original[0].y;
			group.forEach((node, index) => {
				node.x = original[index].x + offsetX;
				node.y = original[index].y + offsetY;
			});
			if (!fits(group)) continue;
			const candidate = score();
			if (betterMetroScore(candidate, bestScore)) {
				best = group.map(({ x, y }) => ({ x, y }));
				bestScore = candidate;
			}
		}
		group.forEach((node, index) => Object.assign(node, best[index]));
	}
}

function placeMetroExpansion(nodes, previous, aspect, branchID, manualLayout) {
	const placed = new Set();
	const root = nodes.values().next().value;
	const branch = nodes.get(branchID);
	const branchNeighbors = new Set(branch?.neighbors.map(item => item.id));
	for (const node of nodes.values()) {
		const point = previous.get(node.item.id);
		if (!point || (!manualLayout && [...placed].some(other =>
			Math.abs(point.x - other.x) < (node.width + other.width) / 2 + 8
			&& Math.abs(point.y - other.y) < (node.height + other.height) / 2 + 8))) continue;
		node.x = point.x;
		node.y = point.y;
		placed.add(node);
	}
	for (const node of nodes.values()) {
		if (placed.has(node)) continue;
		const neighbors = node.neighbors.map(item => nodes.get(item.id)).filter(neighbor => placed.has(neighbor));
		const parent = nodes.get(node.parentID);
		const addedByBranch = !previous.has(node.item.id) && placed.has(branch) && branchNeighbors.has(node.item.id);
		const anchor = addedByBranch ? branch : placed.has(parent) ? parent : neighbors[0] || root;
		placeMetroBranch(node, anchor, neighbors, placed, aspect, { prioritizeAnchor: true });
		placed.add(node);
	}
}

function isStandaloneConnectionNote(node) {
	return node?.item.isNote() && !node.item.parentID;
}

function hasMetroPaperThemes(root, directNeighbors) {
	return root.item.isRegularItem() && directNeighbors.some(isStandaloneConnectionNote);
}

function placeConnectionBands(nodes, rings, aspect) {
	const bands = [...rings.values()];
	const position = new Map();
	const updateRanks = band => band.forEach((node, index) => position.set(node.item.id, index - (band.length - 1) / 2));
	bands.forEach(updateRanks);
	const crossingCount = () => {
		let total = 0;
		for (const [level, band] of bands.entries()) {
			const next = bands[level + 1];
			if (!next) break;
			const counts = Array(next.length).fill(0);
			for (const node of band) {
				const targets = node.neighbors.filter(item => nodes.get(item.id)?.level === level + 1)
					.map(item => position.get(item.id) + (next.length - 1) / 2);
				for (const target of targets) {
					for (let rank = target + 1; rank < counts.length; rank++) total += counts[rank];
				}
				for (const target of targets) counts[target]++;
			}
		}
		return total;
	};
	// Try both sweep directions and retain the ordering with the fewest adjacent-band crossings.
	let best = bands.map(band => [...band]);
	let bestCount = crossingCount();
	for (let pass = 0; pass < 6; pass++) {
		const direction = pass % 2 === 0 ? 1 : -1;
		for (let level = direction > 0 ? 1 : bands.length - 1; level > 0 && level < bands.length; level += direction) {
			const scores = new Map(bands[level].map(node => {
				let sum = 0;
				let weight = 0;
				for (const item of node.neighbors) {
					const other = nodes.get(item.id);
					if (!other) continue;
					const linkWeight = other.level === level - direction ? 3
						: other.level === level && (node.item.isNote() || other.item.isNote()) ? 2 : 0;
					sum += position.get(item.id) * linkWeight;
					weight += linkWeight;
				}
				return [node, weight ? sum / weight : position.get(node.item.id)];
			}));
			bands[level].sort((a, b) => scores.get(a) - scores.get(b));
			updateRanks(bands[level]);
		}
		const count = crossingCount();
		if (count <= bestCount) {
			best = bands.map(band => [...band]);
			bestCount = count;
		}
	}
	const [[root], ...outerBands] = best;
	root.x = root.y = 0;
	const direct = outerBands[0] || [];
	const paperThemes = hasMetroPaperThemes(root, direct);
	const themes = (paperThemes ? direct : outerBands.flat()).filter(isStandaloneConnectionNote);
	const themeSet = new Set(themes);
	const extent = node => Math.hypot(node.width, node.height) / 2;
	const themeExtent = Math.max(0, ...themes.map(extent));
	const radius = Math.max(extent(root) + themeExtent + 38,
		themes.length > 1 ? (themeExtent + 22) / Math.sin(Math.PI / themes.length) : 0);
	for (const [index, note] of themes.entries()) {
		const angle = -Math.PI / 2 + 2 * Math.PI * index / themes.length;
		note.x = radius * Math.cos(angle);
		note.y = radius * Math.sin(angle);
	}
	const gap = 22;
	const left = Math.min(-root.width / 2, ...themes.map(note => note.x - note.width / 2)) - 100;
	const right = Math.max(root.width / 2, ...themes.map(note => note.x + note.width / 2)) + 100;
	const placeBand = (band, side, edge) => {
		if (!band.length) return;
		const width = Math.max(...band.map(node => node.width));
		band.sort((a, b) => a.targetY - b.targetY);
		const center = band.reduce((sum, { targetY }) => sum + targetY, 0) / band.length;
		let top = center - (band.reduce((height, node) => height + node.height, 0) + gap * (band.length - 1)) / 2;
		for (const node of band) {
			node.x = edge + side * width / 2;
			node.y = top + node.height / 2;
			top += node.height + gap;
		}
	};
	const west = [], east = [], free = [];
	for (const node of direct) {
		if (isStandaloneConnectionNote(node)) continue;
		const anchors = node.neighbors.map(item => nodes.get(item.id))
			.filter(other => other !== root && themeSet.has(other));
		if (!anchors.length) {
			free.push(node);
			continue;
		}
		node.targetY = anchors.reduce((sum, anchor) => sum + anchor.y, 0) / anchors.length;
		const affinity = anchors.reduce((sum, anchor) => sum + anchor.x, 0);
		const side = Math.abs(affinity) < 1 ? west.length < east.length : affinity < 0;
		(side ? west : east).push(node);
	}
	placeBand(west, -1, left);
	placeBand(east, 1, right);
	const placed = new Set([root, ...themes, ...west, ...east]);
	for (const node of free) {
		placeMetroBranch(node, root, [root], placed, aspect, {
			preferVertical: true, minRadius: paperThemes ? radius + 24 : 0,
		});
		placed.add(node);
	}
	for (const band of outerBands.slice(1)) {
		for (const node of band) {
			if (placed.has(node)) continue;
			const neighbors = node.neighbors.map(item => nodes.get(item.id)).filter(other => placed.has(other));
			const parent = nodes.get(node.parentID);
			const noteAnchors = paperThemes ? neighbors.filter(other => themeSet.has(other)) : [];
			let anchor = placed.has(parent) ? parent : neighbors[0] || root;
			if (noteAnchors.length) {
				anchor = {
					x: noteAnchors.reduce((sum, note) => sum + note.x, 0) / noteAnchors.length,
					y: noteAnchors.reduce((sum, note) => sum + note.y, 0) / noteAnchors.length,
					width: Math.max(...noteAnchors.map(note => note.width)),
					height: Math.max(...noteAnchors.map(note => note.height)),
				};
			}
			placeMetroBranch(node, anchor, noteAnchors.length ? noteAnchors : neighbors, placed, aspect,
				{ minRadius: paperThemes ? radius + 24 : 0, prioritizeAnchor: noteAnchors.length > 0 });
			placed.add(node);
		}
	}
}

function placeMetroBranch(node, anchor, neighbors, placed, aspect,
	{ preferVertical = false, minRadius = 0, prioritizeAnchor = false } = {}) {
	const others = [...placed];
	const minX = Math.min(...others.map(other => other.x - other.width / 2));
	const maxX = Math.max(...others.map(other => other.x + other.width / 2));
	const minY = Math.min(...others.map(other => other.y - other.height / 2));
	const maxY = Math.max(...others.map(other => other.y + other.height / 2));
	const stepX = (node.width + anchor.width) / 2 + 38;
	const stepY = (node.height + anchor.height) / 2 + 38;
	let best = null;
	let score = Infinity;
	for (let ring = 1; ring <= 2 || !best; ring++) {
		for (let row = -ring; row <= ring; row++) {
			for (let column = -ring; column <= ring; column++) {
				if (Math.max(Math.abs(row), Math.abs(column)) !== ring) continue;
				const x = anchor.x + column * stepX;
				const y = anchor.y + row * stepY;
				if (Math.hypot(x, y) < minRadius) continue;
				if (others.some(other => Math.abs(x - other.x) < (node.width + other.width) / 2 + 22
					&& Math.abs(y - other.y) < (node.height + other.height) / 2 + 22)) continue;
				const width = Math.max(maxX, x + node.width / 2) - Math.min(minX, x - node.width / 2);
				const height = Math.max(maxY, y + node.height / 2) - Math.min(minY, y - node.height / 2);
				const links = neighbors.reduce((sum, other) => sum + Math.hypot(x - other.x, y - other.y), 0);
				const lateralCost = preferVertical ? Math.abs(x - anchor.x) / 2 + (row === 0 ? 70 : 0) : 0;
				const cost = Math.max(width / aspect, height)
					+ Math.hypot(x - anchor.x, y - anchor.y) * (prioritizeAnchor ? 1 : 1 / 3) + lateralCost
					+ links / Math.max(1, neighbors.length) * (prioritizeAnchor ? 1 / 2 : 1 / 6);
				if (cost < score) {
					score = cost;
					best = { x, y };
				}
			}
		}
	}
	Object.assign(node, best);
}

function refineMetroPositions(nodes, rings, aspect) {
	const stations = [...nodes.values()];
	const links = [];
	for (const station of stations) {
		for (const neighbor of station.neighbors) {
			const other = nodes.get(neighbor.id);
			// Incoming and outgoing Related entries describe the same map edge.
			if (!other || (station.item.id > neighbor.id && other.neighbors.some(item => item.id === station.item.id))) continue;
			links.push([station, other]);
		}
	}
	const root = stations[0];
	const leaves = rings.get(1) || [];
	if (hasMetroPaperThemes(root, leaves)) return;
	const simpleStar = links.length === leaves.length && !leaves.some(isStandaloneConnectionNote);
	if (rings.size === 2 && leaves.length >= 3 && leaves.length <= 5 && (leaves.length === 5 || !simpleStar)) {
		chooseMetroSmallNeighborhoodLayout(nodes, root, leaves, links, aspect);
		return;
	}
	if (rings.size === 2 && leaves.length >= 6 && leaves.length <= 16 && links.length <= 40) {
		refineMetroOneLevelTracks(nodes, root, leaves, links, aspect);
		return;
	}
	const smallStar = rings.size === 2 && leaves.length <= 4 && simpleStar;
	const score = () => metroPositionScore(stations, links, root, aspect);
	if (smallStar) {
		const previous = leaves.map(({ x, y }) => ({ x, y }));
		const best = score();
		const dx = (root.width + Math.max(...leaves.map(node => node.width))) / 2 + 54;
		const dy = (root.height + Math.max(...leaves.map(node => node.height))) / 2 + 54;
		const sides = [[0, -dy], [0, dy], [-dx, 0], [dx, 0]];
		for (const [index, leaf] of leaves.entries()) {
			[leaf.x, leaf.y] = sides[index];
		}
		// Give each link its own side when a four-way station fits.
		const candidate = score();
		if (candidate[0] > best[0] || candidate[1] > best[1]
			|| (leaves.length < 4 && !betterMetroScore(candidate, best))) {
			leaves.forEach((leaf, index) => Object.assign(leaf, previous[index]));
		}
		return;
	}
	// Bound the search so large libraries can still open the map promptly.
	if (rings.size > 3 || links.length > 150) return;
	let best = score();
	for (let pass = 0; pass < 2; pass++) {
		let improved = false;
		for (const [level, ring] of rings) {
			if (!level) continue;
			const papers = ring.filter(node => node.item.isRegularItem());
			let evaluations = 0;
			// Start with nearby indices so the budget covers several small swaps across the band.
			swaps: for (let offset = 1; offset < papers.length; offset++) {
				for (let index = 0; index + offset < papers.length; index++) {
					if (evaluations >= 24) break swaps;
					const a = papers[index], b = papers[index + offset];
					[a.x, b.x] = [b.x, a.x];
					[a.y, b.y] = [b.y, a.y];
					const clear = [a, b].every(node => stations.every(other => other === node
						|| Math.abs(node.x - other.x) >= (node.width + other.width) / 2 + 12
						|| Math.abs(node.y - other.y) >= (node.height + other.height) / 2 + 12));
					evaluations++;
					const candidate = clear ? score() : null;
					if (candidate && betterMetroScore(candidate, best)) {
						best = candidate;
						improved = true;
					}
					else {
						[a.x, b.x] = [b.x, a.x];
						[a.y, b.y] = [b.y, a.y];
					}
				}
			}
		}
		if (!improved) break;
	}
}

function betterMetroScore(candidate, current) {
	const index = candidate.findIndex((value, i) => Math.abs(value - current[i]) > 1e-6);
	return index >= 0 && candidate[index] < current[index];
}

function refineMetroOneLevelTracks(nodes, root, leaves, links, aspect) {
	const stations = [...nodes.values()];
	const movable = leaves.filter(node => !isStandaloneConnectionNote(node));
	let best = metroTrackScore(nodes, links, root, aspect);
	const angularOrder = [...leaves].sort((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x));
	const points = () => angularOrder.map(({ x, y }) => ({ x, y }));
	let bestPoints = points();
	for (const slots of metroPerimeterCandidates(root, leaves, aspect)) {
		for (const offset of [0, Math.floor(slots.length / 4), Math.floor(slots.length / 2)]) {
			for (const [index, node] of angularOrder.entries()) {
				Object.assign(node, slots[(index + offset) % slots.length]);
			}
			const score = metroTrackScore(nodes, links, root, aspect);
			if (betterMetroScore(score, best)) {
				best = score;
				bestPoints = points();
			}
		}
	}
	angularOrder.forEach((node, index) => Object.assign(node, bestPoints[index]));
	const byAngle = [...movable].sort((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x));
	const fits = node => stations.every(other => other === node
		|| Math.abs(node.x - other.x) >= (node.width + other.width) / 2 + 16
		|| Math.abs(node.y - other.y) >= (node.height + other.height) / 2 + 16);
	for (const node of movable) {
		for (const axis of ["x", "y"]) {
			const previous = node[axis];
			if (Math.abs(previous) < 1e-6) continue;
			node[axis] = 0;
			const score = fits(node) ? metroTrackScore(nodes, links, root, aspect) : null;
			if (score && betterMetroScore(score, best)) best = score;
			else node[axis] = previous;
		}
	}
	// Try nearby swaps first. Keep note stations in their original positions.
	let attempts = 0;
	for (let offset = 1; offset <= 3 && offset < byAngle.length; offset++) {
		for (const [index, a] of byAngle.entries()) {
			const b = byAngle[(index + offset) % byAngle.length];
			if (attempts++ >= 36) return;
			[a.x, b.x] = [b.x, a.x];
			[a.y, b.y] = [b.y, a.y];
			const score = fits(a) && fits(b) ? metroTrackScore(nodes, links, root, aspect) : null;
			if (score && betterMetroScore(score, best)) best = score;
			else {
				[a.x, b.x] = [b.x, a.x];
				[a.y, b.y] = [b.y, a.y];
			}
		}
	}
}

function metroPerimeterCandidates(root, leaves, aspect) {
	const width = Math.max(...leaves.map(node => node.width));
	const height = Math.max(...leaves.map(node => node.height));
	const stepX = width + 28;
	const stepY = height + 28;
	const preferred = Math.round(leaves.length * aspect * stepY / (2 * (stepX + aspect * stepY)));
	const topCounts = new Set([preferred - 1, preferred, preferred + 1]
		.map(count => Math.min(Math.floor(leaves.length / 2) - 1, Math.max(1, count))));
	return [...topCounts].map(top => {
		const bottom = top;
		const right = Math.ceil((leaves.length - top - bottom) / 2);
		const left = leaves.length - top - bottom - right;
		const halfWidth = Math.max((root.width + width) / 2 + 54, (top - 1) * stepX / 2 + width + 24);
		const halfHeight = Math.max((root.height + height) / 2 + 54, (right - 1) * stepY / 2 + height + 24);
		const centered = (count, step) => Array.from({ length: count }, (_, i) => (i - (count - 1) / 2) * step);
		return [
			...centered(top, stepX).map(x => ({ x, y: -halfHeight })),
			...centered(right, stepY).map(y => ({ x: halfWidth, y })),
			...centered(bottom, -stepX).map(x => ({ x, y: halfHeight })),
			...centered(left, -stepY).map(y => ({ x: -halfWidth, y })),
		];
	});
}

function chooseMetroSmallNeighborhoodLayout(nodes, root, leaves, links, aspect) {
	const readPositions = () => leaves.map(({ x, y }) => ({ x, y }));
	let best = readPositions();
	let bestScore = metroTrackScore(nodes, links, root, aspect);
	const dx = (root.width + Math.max(...leaves.map(node => node.width))) / 2 + 54;
	const dy = (root.height + Math.max(...leaves.map(node => node.height))) / 2 + 54;
	const slots = [[0, -dy], [dx, -dy], [dx, 0], [dx, dy], [0, dy], [-dx, dy], [-dx, 0], [-dx, -dy]];
	const patterns = leaves.length === 5 ? [[0, 1, 2, 4, 6], [0, 1, 3, 5, 7]]
		: [[0, 2, 4, 6].slice(0, leaves.length)];
	const themeIndex = root.item.isNote() ? leaves.findIndex(isStandaloneConnectionNote) : -1;
	for (const pattern of patterns) {
		for (let rotation = 0; rotation < slots.length; rotation++) {
			for (const direction of [1, -1]) {
				if (leaves.length < 5 && rotation % 2 !== 0) continue;
				// Keep the thematic note on a principal side of the central note.
				if (themeIndex >= 0 && (rotation + direction * pattern[themeIndex]) % 2 !== 0) continue;
				for (const [index, leaf] of leaves.entries()) {
					const slot = (rotation + slots.length + direction * pattern[index]) % slots.length;
					[leaf.x, leaf.y] = slots[slot];
				}
				const score = metroTrackScore(nodes, links, root, aspect);
				if (betterMetroScore(score, bestScore)) {
					best = readPositions();
					bestScore = score;
				}
			}
		}
	}
	leaves.forEach((leaf, index) => Object.assign(leaf, best[index]));
}

function metroTrackScore(nodes, links, root, aspect) {
	const boxes = [...nodes.values()].map(node => ({
		node, minX: node.x - node.width / 2, maxX: node.x + node.width / 2,
		minY: node.y - node.height / 2, maxY: node.y + node.height / 2,
	}));
	let obstructions = 0, overlap = 0, crossings = 0, directBends = 0, bends = 0, length = 0;
	const earlierTracks = [];
	const side = ([ax, ay], [bx, by], [px, py]) => (bx - ax) * (py - ay) - (by - ay) * (px - ax);
	for (const [from, to] of links) {
		const route = connectionMetroRoute(from, to, { left: 0, top: 0 }, nodes, false);
		const points = route.split(" ").map(point => point.slice(1).split(",").map(Number));
		const turns = points.length - 2;
		bends += turns;
		if (from === root || to === root) directBends += turns;
		const track = [];
		for (let i = 1; i < points.length; i++) {
			const a = points[i - 1], b = points[i];
			const dx = b[0] - a[0], dy = b[1] - a[1];
			const segmentLength = Math.hypot(dx, dy);
			if (!segmentLength) continue;
			length += segmentLength;
			for (const box of boxes) {
				if (box.node !== from && box.node !== to && isStandaloneConnectionNote(box.node)
					&& metroSegmentIntersectsBox(a, b, box)) obstructions++;
			}
			for (const [c, d] of earlierTracks) {
				const cSide = side(a, b, c), dSide = side(a, b, d);
				if (Math.abs(cSide) < 1e-6 && Math.abs(dSide) < 1e-6) {
					const project = point => ((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) / segmentLength;
					const start = project(c), end = project(d);
					overlap += Math.max(0, Math.min(segmentLength, Math.max(start, end)) - Math.max(0, Math.min(start, end)));
				}
				else if (cSide * dSide < -1e-6 && side(c, d, a) * side(c, d, b) < -1e-6) crossings++;
			}
			track.push([a, b]);
		}
		earlierTracks.push(...track);
	}
	const width = Math.max(...boxes.map(box => box.maxX)) - Math.min(...boxes.map(box => box.minX));
	const height = Math.max(...boxes.map(box => box.maxY)) - Math.min(...boxes.map(box => box.minY));
	return [obstructions, overlap, crossings, directBends, bends, length, Math.max(width / aspect, height)];
}

function metroPositionScore(stations, links, root, aspect) {
	const boxes = stations.map(node => ({
		node, minX: node.x - node.width / 2 - 6, maxX: node.x + node.width / 2 + 6,
		minY: node.y - node.height / 2 - 6, maxY: node.y + node.height / 2 + 6,
	}));
	let blockedDirectLinks = 0, crossings = 0, thematicLength = 0, length = 0;
	const side = (a, b, p) => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
	for (const [index, [a, b]] of links.entries()) {
		const distance = Math.hypot(a.x - b.x, a.y - b.y);
		length += distance;
		if (isStandaloneConnectionNote(a) || isStandaloneConnectionNote(b)) thematicLength += distance;
		if ((a === root || b === root) && boxes.some(box => box.node !== a && box.node !== b && isStandaloneConnectionNote(box.node)
			&& metroSegmentIntersectsBox([a.x, a.y], [b.x, b.y], box))) blockedDirectLinks++;
		for (let j = 0; j < index; j++) {
			const [c, d] = links[j];
			if (side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0) crossings++;
		}
	}
	const width = Math.max(...boxes.map(box => box.maxX)) - Math.min(...boxes.map(box => box.minX));
	const height = Math.max(...boxes.map(box => box.maxY)) - Math.min(...boxes.map(box => box.minY));
	return [blockedDirectLinks, crossings, thematicLength, length, Math.max(width / aspect, height)];
}

function isConnectionObstacle(node, includePapers) {
	return includePapers ? node.item.isNote() || node.item.isRegularItem() : isStandaloneConnectionNote(node);
}

function connectionMetroRoute(from, to, { left, top }, nodes, smoothPorts = true, sharedDestination = null, includePapers = false, reserved = []) {
	const obstacles = [...nodes.values()].filter(node => node !== from && node !== to && isConnectionObstacle(node, includePapers));
	let best = null;
	for (const vertical of [false, true]) {
		const axis = node => vertical ? node.y : node.x;
		const cross = node => vertical ? node.x : node.y;
		const half = node => (vertical ? node.height : node.width) / 2;
		const crossHalf = node => (vertical ? node.width : node.height) / 2;
		const [a, b] = axis(from) <= axis(to) ? [from, to] : [to, from];
		const port = (node, target, side) => {
			const center = cross(node);
			if (node === sharedDestination) return center;
			const neighbors = node.neighbors.map(item => nodes.get(item.id))
				.filter(other => other && (axis(other) - axis(node)) * side >= half(node) + half(other) + 12)
				.sort((first, second) => cross(first) - cross(second) || first.item.id - second.item.id);
			const index = neighbors.indexOf(target);
			if (index < 0 || neighbors.length < 2) return center;
			let aligned = -1;
			for (const [i, other] of neighbors.entries()) {
				if (Math.abs(cross(other) - center) > 1e-6) continue;
				if (aligned < 0 || Math.abs(axis(other) - axis(node)) < Math.abs(axis(neighbors[aligned]) - axis(node))) {
					aligned = i;
				}
			}
			const offset = index - (aligned < 0 ? (neighbors.length - 1) / 2 : aligned);
			const span = offset < 0 ? aligned : neighbors.length - 1 - aligned;
			const steps = Math.max(1, aligned < 0 ? (neighbors.length - 1) / 2 : span);
			return center + offset * Math.min(7, Math.max(0, crossHalf(node) - 6) / steps);
		};
		const start = [axis(a) + half(a), port(a, b, 1)];
		const end = [axis(b) - half(b), port(b, a, -1)];
		const gap = end[0] - start[0];
		if (gap < 12) continue;
		const reservedSegments = vertical ? reserved.map(segment => segment.map(([x, y]) => [y, x])) : reserved;
		const nearbySegments = reservedSegments.filter(([p, q]) => Math.max(p[0], q[0]) >= start[0]
			&& Math.min(p[0], q[0]) <= end[0]);
		const boxes = obstacles.map(node => ({
			minX: axis(node) - half(node) - 6, maxX: axis(node) + half(node) + 6,
			minY: cross(node) - crossHalf(node) - 6, maxY: cross(node) + crossHalf(node) + 6,
		})).filter(box => box.maxX >= start[0] && box.minX <= end[0]);
		const rise = end[1] - start[1];
		const sign = Math.sign(rise);
		const lead = smoothPorts ? Math.min(8, gap / 2) : 0;
		const startLead = a === sharedDestination ? Math.min(24, gap - lead) : lead;
		const endLead = b === sharedDestination ? Math.min(24, gap - lead) : lead;
		const diagonal = Math.min(Math.abs(rise), gap - Math.max(12, startLead + endLead));
		const candidates = [];
		for (const bias of [.5, .25, .75]) {
			const x = start[0] + startLead + (gap - diagonal - startLead - endLead) * bias;
			candidates.push([start, [x, start[1]], [x + diagonal, start[1] + sign * diagonal],
				[x + diagonal, end[1]], end]);
		}
		if (smoothPorts) {
			// Keep the first and last segments perpendicular to the station border.
			for (const x of [start[0] + startLead, end[0] - diagonal - endLead]) {
				candidates.push([start, [x, start[1]], [x + diagonal, start[1] + sign * diagonal],
					[x + diagonal, end[1]], end]);
				candidates.push([start, [x, start[1]], [x, end[1] - sign * diagonal],
					[x + diagonal, end[1]], end]);
			}
		}
		for (const box of boxes) {
			for (const lane of [box.minY - 5, box.maxY + 5]) {
				const entry = Math.max(start[0] + Math.max(8, startLead), box.minX - 5);
				const exit = Math.min(end[0] - Math.max(8, endLead), box.maxX + 5);
				if (entry >= exit) continue;
				const lanes = new Set([lane]);
				if (smoothPorts) {
					for (const port of [start[1], end[1]]) {
						if (Math.abs(port - lane) <= 12 && (port < box.minY || port > box.maxY)) lanes.add(port);
					}
				}
				for (const track of lanes) {
					candidates.push([start, [entry, start[1]], [entry, track], [exit, track], [exit, end[1]], end]);
				}
			}
		}
		if (includePapers && (boxes.length > 1 || nearbySegments.length)) {
			// A shared detour can go around several consecutive cards in one pass.
			const entry = start[0] + Math.max(8, startLead);
			const exit = end[0] - Math.max(8, endLead);
			if (entry < exit) {
				const lanes = new Set(boxes.flatMap(box => [box.minY - 5, box.maxY + 5]));
				// Interior gaps can be much shorter than going around the outermost station.
				const ordered = [...boxes].sort((a, b) => a.minY - b.minY);
				let endOfBlock = ordered[0]?.maxY ?? 0;
				for (const box of ordered.slice(1)) {
					if (box.minY > endOfBlock) lanes.add((endOfBlock + box.minY) / 2);
					endOfBlock = Math.max(endOfBlock, box.maxY);
				}
				for (const [p, q] of nearbySegments) {
					if (Math.abs(p[1] - q[1]) < 1e-6) {
						lanes.add(p[1] - 7);
						lanes.add(p[1] + 7);
					}
				}
				const offsets = nearbySegments.length ? [[0, 0], [7, 0], [0, 7], [7, 7]] : [[0, 0]];
				for (const lane of lanes) {
					for (const [advance, retreat] of offsets) {
						const laneStart = entry + advance, laneEnd = exit - retreat;
						if (laneStart < laneEnd) candidates.push([start, [laneStart, start[1]], [laneStart, lane],
							[laneEnd, lane], [laneEnd, end[1]], end]);
					}
				}
			}
		}
		for (const candidate of candidates) {
			const points = [];
			for (const point of candidate) {
				const last = points.at(-1);
				if (last && last[0] === point[0] && last[1] === point[1]) continue;
				const prior = points.at(-2);
				if (prior && (last[0] - prior[0]) * (point[1] - last[1])
					=== (last[1] - prior[1]) * (point[0] - last[0])) points.pop();
				points.push(point);
			}
			let cost = (smoothPorts ? 38 : 14) * (points.length - 2);
			let overlapCost = 0;
			for (let i = 1; i < points.length; i++) {
				const p = points[i - 1], q = points[i];
				const length = Math.hypot(q[0] - p[0], q[1] - p[1]);
				cost += length + (i > 1 && i < points.length - 1 && length < 14 ? (smoothPorts ? 32 : 20) : 0);
				for (const box of boxes) if (metroSegmentIntersectsBox(p, q, box)) cost += 100000;
				for (const [a, b] of nearbySegments) overlapCost += metroSharedSegmentLength(p, q, a, b);
			}
			cost += Math.min(50000, 25 * overlapCost);
			if (!best || cost < best.cost) {
				best = { cost, points: vertical ? points.map(([x, y]) => [y, x]) : points };
			}
		}
	}
	const points = best?.points || [[from.x, from.y], [to.x, to.y]];
	return points.map(([x, y], i) => `${i ? "L" : "M"}${x - left},${y - top}`).join(" ");
}

function metroSharedSegmentLength([ax, ay], [bx, by], [cx, cy], [dx, dy]) {
	const x = bx - ax, y = by - ay;
	const length = Math.hypot(x, y);
	if (!length || Math.abs((cx - ax) * y - (cy - ay) * x) > 1e-6
		|| Math.abs((dx - ax) * y - (dy - ay) * x) > 1e-6) return 0;
	const first = ((cx - ax) * x + (cy - ay) * y) / length;
	const last = ((dx - ax) * x + (dy - ay) * y) / length;
	return Math.max(0, Math.min(length, Math.max(first, last)) - Math.max(0, Math.min(first, last)));
}

function mergeMetroTrack(route, destination, bounds, incomingTracks, snapDistance = 0, obstacles = [], junctions = null) {
	const points = route.split(" ").map(point => point.slice(1).split(",").map(Number));
	const distance = ([x, y]) => Math.hypot(x + bounds.left - destination.x, y + bounds.top - destination.y);
	if (distance(points[0]) < distance(points.at(-1))) points.reverse();
	const serialize = track => track.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
	const tracks = incomingTracks.get(destination.item.id) || [];
	for (let i = 1; i < points.length; i++) {
		const a = points[i - 1], b = points[i];
		let join = null;
		for (const track of tracks) {
			for (let j = 1; j < track.length; j++) {
				const c = track[j - 1], d = track[j];
				const t = metroTrackIntersection(a, b, c, d);
				let candidate = metroTrackJoin(a, b, c, d, t, i === 1, i === points.length - 1, snapDistance, obstacles);
				if (junctions && i === 1 && i < points.length - 1 && t == null) {
					const straight = metroExtendTrackToJunction(a, b, c, d, snapDistance, obstacles);
					if (straight) candidate = straight;
				}
				for (const point of junctions || []) {
					if (!metroPointOnSegment(c, d, point)) continue;
					if (candidate && Math.hypot(candidate.point[0] - point[0], candidate.point[1] - point[1]) > snapDistance) continue;
					const onward = track.slice(j).find(next => Math.hypot(next[0] - point[0], next[1] - point[1]) > 1e-6);
					if (!onward) continue;
					const anchored = metroJoinAtJunction(a, b, point, onward, i === 1, snapDistance, obstacles);
					if (anchored && (!candidate?.anchored || anchored.distance < candidate.distance)) candidate = anchored;
				}
				if (candidate && i === 1 && candidate.t * Math.hypot(b[0] - a[0], b[1] - a[1]) < 7) continue;
				if (candidate && (!join || (candidate.anchored && !join.anchored)
					|| (Boolean(candidate.anchored) === Boolean(join.anchored)
						&& (candidate.t < join.t - 1e-6
							|| (Math.abs(candidate.t - join.t) <= 1e-6 && candidate.distance < join.distance))))) {
					join = { ...candidate, suffix: track.slice(j) };
				}
			}
		}
		if (!join) continue;
		let prefix = [...points.slice(0, i)];
		for (const point of [join.entry, join.point]) {
			if (Math.hypot(point[0] - prefix.at(-1)[0], point[1] - prefix.at(-1)[1]) > 1e-6) prefix.push(point);
		}
		if (junctions) prefix = simplifyMetroJunctionPrefix(prefix, snapDistance, obstacles);
		const complete = [...prefix, ...join.suffix];
		tracks.push(complete);
		const before = prefix.at(-2);
		const after = join.suffix.find(point => Math.hypot(point[0] - join.point[0], point[1] - join.point[1]) > 1e-6);
		const branches = before && after
			&& Math.abs((join.point[0] - before[0]) * (after[1] - join.point[1])
				- (join.point[1] - before[1]) * (after[0] - join.point[0])) > 1e-6;
		return { full: serialize(complete), visible: serialize(prefix), junction: branches ? join.point : null };
	}
	tracks.push(points);
	incomingTracks.set(destination.item.id, tracks);
	return { full: route, visible: route };
}

function metroExtendTrackToJunction(a, b, c, d, snapDistance, obstacles) {
	const dx = b[0] - a[0], dy = b[1] - a[1];
	const length = Math.hypot(dx, dy);
	if (!length || (dx && dy) || !snapDistance) return null;
	const factor = 1 + 2 * snapDistance / length;
	const end = [a[0] + dx * factor, a[1] + dy * factor];
	const t = metroTrackIntersection(a, end, c, d);
	if (t == null || t * factor <= 1 + 1e-6) return null;
	const point = [a[0] + dx * t * factor, a[1] + dy * t * factor];
	if (obstacles.some(box => metroSegmentIntersectsBox(b, point, box))) return null;
	return { t: t * factor, entry: point, point, distance: 0 };
}

function simplifyMetroJunctionPrefix(points, snapDistance, obstacles) {
	if (points.length < 4) return points;
	const [previous, start, elbow, junction] = points.slice(-4);
	const dx = elbow[0] - start[0], dy = elbow[1] - start[1];
	const stub = Math.hypot(junction[0] - elbow[0], junction[1] - elbow[1]);
	if (!stub || stub > snapDistance || Math.abs(dx) < 1e-6 || Math.abs(Math.abs(dx) - Math.abs(dy)) > 1e-6) return points;
	const horizontal = Math.abs(previous[1] - start[1]) < 1e-6;
	const vertical = Math.abs(previous[0] - start[0]) < 1e-6;
	if (!horizontal && !vertical) return points;
	const slope = dy / dx;
	const next = horizontal ? [junction[0] + (start[1] - junction[1]) / slope, start[1]]
		: [start[0], junction[1] + (start[0] - junction[0]) * slope];
	const before = horizontal ? 0 : 1;
	if ((next[before] - previous[before]) * (start[before] - previous[before]) <= 0
		|| (junction[0] - next[0]) * dx <= 0 || Math.hypot(next[0] - start[0], next[1] - start[1]) > snapDistance
		|| (points.length === 4 && Math.hypot(next[0] - previous[0], next[1] - previous[1]) < 7)
		|| obstacles.some(box => metroSegmentIntersectsBox(previous, next, box)
			|| metroSegmentIntersectsBox(next, junction, box))) return points;
	return [...points.slice(0, -3), next, junction];
}

function metroJoinAtJunction(a, b, point, onward, firstSegment, snapDistance, obstacles) {
	const dx = b[0] - a[0], dy = b[1] - a[1];
	const length = Math.hypot(dx, dy);
	if (!length) return null;
	const ax = point[0] - a[0], ay = point[1] - a[1];
	const outX = onward[0] - point[0], outY = onward[1] - point[1];
	const reverses = (x, y) => Math.abs(x * outY - y * outX) < 1e-6 && x * outX + y * outY < 0;
	const cross = ax * dy - ay * dx;
	if (Math.abs(cross) > length * snapDistance) return null;
	const along = (ax * dx + ay * dy) / (length * length);
	if (Math.abs(cross) < 1e-6 && along >= 0 && along <= 1 && !reverses(dx, dy)) {
		return { t: along, entry: point, point, distance: 0, anchored: true };
	}
	let best = null;
	for (const [x, y] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
		const divisor = dx * y - dy * x;
		if (!divisor) continue;
		const t = (ax * y - ay * x) / divisor;
		if (t < 0 || t > 1 || (firstSegment && t * length < 7)) continue;
		const entry = [a[0] + t * dx, a[1] + t * dy];
		const distance = Math.hypot(point[0] - entry[0], point[1] - entry[1]);
		if (distance <= snapDistance && (!best || distance < best.distance)
			&& !reverses(point[0] - entry[0], point[1] - entry[1])
			&& !obstacles.some(box => metroSegmentIntersectsBox(entry, point, box))) {
			best = { t, entry, point, distance, anchored: true };
		}
	}
	return best;
}

function metroTrackJoin(a, b, c, d, intersection, firstSegment, lastSegment, snapDistance, obstacles) {
	const at = t => a.map((value, axis) => value + t * (b[axis] - value));
	const dx = d[0] - c[0], dy = d[1] - c[1];
	const size = dx * dx + dy * dy;
	if (size < 1e-6) return null;
	const project = t => {
		const entry = at(t);
		const progress = ((entry[0] - c[0]) * dx + (entry[1] - c[1]) * dy) / size;
		if (progress < 0 || progress > 1) return null;
		const point = [c[0] + progress * dx, c[1] + progress * dy];
		const distance = Math.hypot(point[0] - entry[0], point[1] - entry[1]);
		if (distance < 1e-6 || distance > snapDistance
			|| obstacles.some(box => metroSegmentIntersectsBox(entry, point, box))) return null;
		return { t, entry, point, distance };
	};
	if (intersection != null) {
		const diagonal = Math.abs(dx) > 1e-6 && Math.abs(dy) > 1e-6;
		const perpendicular = Math.abs((b[0] - a[0]) * dx + (b[1] - a[1]) * dy) < 1e-6;
		if (diagonal && !perpendicular) {
			const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
			const earlier = intersection - snapDistance / (2 * length);
			const rightAngle = earlier > 0 && project(earlier);
			if (rightAngle) return rightAngle;
		}
		return { t: intersection, entry: at(intersection), point: at(intersection), distance: 0 };
	}
	return (!firstSegment && project(0)) || (!lastSegment && project(1));
}

function metroTrackIntersection(a, b, c, d) {
	const rx = b[0] - a[0], ry = b[1] - a[1];
	const sx = d[0] - c[0], sy = d[1] - c[1];
	const qx = c[0] - a[0], qy = c[1] - a[1];
	const cross = rx * sy - ry * sx;
	const lengthSquared = rx * rx + ry * ry;
	const epsilon = 1e-6;
	if (lengthSquared < epsilon || sx * sx + sy * sy < epsilon) return null;
	if (Math.abs(cross) < epsilon) {
		if (Math.abs(qx * ry - qy * rx) > epsilon || rx * sx + ry * sy <= 0) return null;
		const start = (qx * rx + qy * ry) / lengthSquared;
		const end = start + (sx * rx + sy * ry) / lengthSquared;
		const entry = Math.max(0, start);
		return entry <= Math.min(1, end) + epsilon ? entry : null;
	}
	const t = (qx * sy - qy * sx) / cross;
	const u = (qx * ry - qy * rx) / cross;
	return t >= -epsilon && t <= 1 + epsilon && u >= -epsilon && u <= 1 + epsilon
		? Math.min(1, Math.max(0, t)) : null;
}

function addMetroJunction(junctions, destinationID, point, distance) {
	const points = junctions.get(destinationID) || [];
	if (points.some(([x, y]) => Math.hypot(x - point[0], y - point[1]) <= distance)) return false;
	points.push(point);
	junctions.set(destinationID, points);
	return true;
}

function metroTrackContainsPoint(track, point) {
	const points = track.split(" ").map(point => point.slice(1).split(",").map(Number));
	return points.slice(1).some((end, index) => metroPointOnSegment(points[index], end, point));
}

function metroPointOnSegment([ax, ay], [bx, by], [x, y]) {
	const dx = bx - ax, dy = by - ay;
	const projection = (x - ax) * dx + (y - ay) * dy;
	const length = dx * dx + dy * dy;
	return length > 1e-6 && projection >= -1e-6 && projection <= length + 1e-6
		&& Math.abs((x - ax) * dy - (y - ay) * dx) < 1e-5;
}

function metroSegmentIntersectsBox([x, y], [endX, endY], box) {
	let enter = 0, exit = 1;
	for (const [start, delta, min, max] of [
		[x, endX - x, box.minX, box.maxX], [y, endY - y, box.minY, box.maxY],
	]) {
		if (!delta) {
			if (start < min || start > max) return false;
			continue;
		}
		const first = (min - start) / delta, last = (max - start) / delta;
		enter = Math.max(enter, Math.min(first, last));
		exit = Math.min(exit, Math.max(first, last));
		if (enter > exit) return false;
	}
	return true;
}

function connectionFitScale(bounds, width, height, note) {
	const scale = Math.min(width / bounds.width, height / bounds.height);
	if (!note || scale >= 1) return scale;
	const axisScale = (available, length, center, halfNote) => available >= halfNote * 2
		? (available - halfNote) / Math.max(center, length - center) : Infinity;
	return Math.min(scale,
		axisScale(width, bounds.width, -bounds.left, note.width / 2 + 5),
		axisScale(height, bounds.height, -bounds.top, note.height / 2 + 5));
}

function connectionFrameLayout(bounds, scale, note) {
	const width = bounds.width * scale;
	const height = bounds.height * scale;
	if (!note || scale >= 1) return { width, height, left: 0, top: 0 };
	const x = -bounds.left * scale;
	const y = -bounds.top * scale;
	const halfWidth = note.width / 2 + 5;
	const halfHeight = note.height / 2 + 5;
	const left = Math.max(0, halfWidth - x);
	const top = Math.max(0, halfHeight - y);
	return {
		width: width + left + Math.max(0, x + halfWidth - width),
		height: height + top + Math.max(0, y + halfHeight - height),
		left, top,
	};
}

function createConnectionNavigator(rootID, sourceID) {
	return {
		sourceID, rootID, selectedID: rootID,
		expanded: new Set(), limit: CONNECTION_PAGE_SIZE, zoom: 1, history: [], forward: [],
	};
}

function switchTramaTab(win, st, name) {
	if (name !== "connections") {
		st.clearConnectionCitation?.();
		st.connectionCitationCursor = null;
		st.clearConnectionSelection = null;
	}
	st.finishAnnotationMarquee?.(true);
	st.finishItemMarquee?.(true);
	st.tab = name;
	Zotero.Prefs.set(TramaSettings.prefix + "lastTab", name);
	render(win).catch(error => Zotero.logError(error));
}

function renderTramaTabs(win, st) {
	const doc = win.document;
	st.tabsEl.replaceChildren(...TramaSettings.tabs.map(name => {
		const count = name === "connections" ? st.connectionCount : st.viewCounts?.[name];
		return h(doc, "div", {
			class: "gnv-tab" + (st.tab === name ? " gnv-selected" : ""),
			onclick: () => {
				if (name === "connections" && st.tab !== name) st.connectionNavigator = null;
				switchTramaTab(win, st, name);
			},
		}, s(name), count != null && h(doc, "span", { class: "gnv-count" }, count));
	}));
}

function bindConnectionNodeDrag(doc, button, item, hideTitle, stale) {
	const paper = item.isRegularItem() ? item : item.isPDFAttachment() ? item.parentItem : null;
	if (!paper && !item.isNote()) return;
	button.draggable = true;
	button.addEventListener("dragstart", event => {
		if (stale() || !event.dataTransfer || item.deleted || paper?.deleted) {
			event.preventDefault();
			return;
		}
		hideTitle();
		try {
			if (paper) {
				Zotero.Utilities.Internal.onDragItems(event, [paper.id], button);
			}
			else {
				const title = item.getDisplayTitle() || s("untitled");
				const link = h(doc, "a", { href: zoteroItemSelectURL(item) }, title);
				event.dataTransfer.setData("text/html", link.outerHTML);
				event.dataTransfer.setData("text/plain", title);
			}
			event.dataTransfer.effectAllowed = "copy";
		}
		catch (error) {
			event.preventDefault();
			Zotero.logError(error);
		}
	});
}

function createConnectionCollectionPicker(win, st, state, note, collection, rerender, stale) {
	const doc = win.document;
	const label = s("connectionCollectionPapers");
	const searchLabel = s("connectionCollectionSearch");
	const button = h(doc, "button", {
		type: "button", class: "gnv-connection-collection-toggle", title: label,
		"aria-label": label, "aria-expanded": "false", "aria-haspopup": "dialog",
		popovertarget: "gnv-connection-collection",
	}, icon(doc, "network"));
	const search = h(doc, "input", { type: "search", placeholder: searchLabel, "aria-label": searchLabel });
	const list = h(doc, "ul", { class: "gnv-connection-collection-list" });
	const empty = h(doc, "div", { class: "gnv-connection-collection-empty", role: "status", hidden: "" },
		s("connectionCollectionEmpty"));
	const panel = h(doc, "div", {
		id: "gnv-connection-collection", class: "gnv-connection-collection-panel", popover: "auto",
		role: "dialog", "aria-label": label,
	}, h(doc, "header", {}, h(doc, "strong", {}, label),
		h(doc, "small", {}, collection.name), search), list, empty);
	const isOpen = () => panel.matches(":popover-open");
	let papers;
	const position = () => {
		if (!isOpen()) return;
		const area = st.connections.getBoundingClientRect();
		const anchor = button.closest(".gnv-connection-node").getBoundingClientRect();
		const gap = 8;
		panel.style.maxWidth = `${Math.max(1, area.width - 2 * gap)}px`;
		panel.style.maxHeight = `${Math.max(1, area.height - 2 * gap)}px`;
		const { offsetWidth: width, offsetHeight: height } = panel;
		const right = area.right - anchor.right;
		const left = anchor.left - area.left;
		let x = right >= width + gap || right >= left ? anchor.right + gap : anchor.left - width - gap;
		let y = anchor.top;
		if (Math.max(right, left) < width + gap) {
			x = anchor.left;
			const below = area.bottom - anchor.bottom;
			const above = anchor.top - area.top;
			y = below >= height + gap || below >= above ? anchor.bottom + gap : anchor.top - height - gap;
		}
		panel.style.left = `${Math.max(area.left + gap, Math.min(x, area.right - width - gap))}px`;
		panel.style.top = `${Math.max(area.top + gap, Math.min(y, area.bottom - height - gap))}px`;
	};
	const showPapers = session => {
		const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
		const rows = papers.filter(({ index }) => terms.every(term => index.includes(term)))
			.map(({ item, title, authorYear }) => {
				const linked = hasCitationRelation(note, item);
				const actionLabel = s(linked ? "connectionLinkExisting" : "connectionCollectionAdd");
				const add = h(doc, "button", {
					type: "button", title: actionLabel, "aria-label": `${actionLabel} · ${title}`,
					disabled: linked || session.pending.has(item.id) ? "" : null,
					onclick: async () => {
						if (stale() || session.pending.has(item.id) || hasCitationRelation(note, item)) return;
						session.pending.add(item.id);
						add.disabled = true;
						try {
							await relateItems(note, item);
							await refreshRelatedSections([note.id, item.id]);
						}
						catch (error) {
							Zotero.logError(error);
							showMessage(label, s("connectionLinkError"));
						}
						finally {
							session.pending.delete(item.id);
							if (st.active && st.tab === "connections" && st.connectionNavigator === state
								&& state.rootID === note.id) rerender();
						}
					},
				}, linked ? "✓" : "+");
				return h(doc, "li", {}, h(doc, "div", {}, h(doc, "small", {}, authorYear),
					h(doc, "div", {}, title)), add);
			});
		list.replaceChildren(...rows);
		empty.hidden = rows.length > 0;
		position();
	};
	const open = session => {
		const collator = Zotero.getLocaleCollation();
		papers = collection.getChildItems()
			.filter(item => item.isRegularItem() && !item.deleted && item.isEditable())
			.map(item => {
				const title = item.getDisplayTitle() || s("untitled");
				const year = itemYear(item);
				const authorYear = [item.firstCreator, year].filter(Boolean).join(" · ");
				const index = [title, year, ...item.getCreators().flatMap(creator => [creator.firstName, creator.lastName])]
					.filter(Boolean).join(" ").toLowerCase();
				return { item, title, authorYear, index };
			})
			.sort((a, b) => collator.compareString(1, a.authorYear, b.authorYear) || collator.compareString(1, a.title, b.title));
		search.value = session.query;
		showPapers(session);
		panel.showPopover();
		position();
		list.scrollTop = session.scroll;
		search.focus({ preventScroll: true });
	};
	const restore = () => {
		const session = state.collectionPicker;
		if (session?.collectionID === collection.id) open(session);
	};
	button.addEventListener("click", event => {
		event.preventDefault();
		event.stopPropagation();
		if (stale()) return;
		if (isOpen()) {
			state.collectionPicker = null;
			panel.hidePopover();
			return;
		}
		const session = { collectionID: collection.id, query: "", scroll: 0, pending: new Set() };
		state.collectionPicker = session;
		open(session);
	});
	button.addEventListener("dblclick", event => event.stopPropagation());
	panel.addEventListener("toggle", () => {
		button.setAttribute("aria-expanded", String(isOpen()));
		if (!isOpen() && !stale() && state.collectionPicker?.collectionID === collection.id) {
			state.collectionPicker = null;
		}
	});
	search.addEventListener("input", () => {
		const session = state.collectionPicker;
		if (stale() || !session) return;
		session.query = search.value;
		list.scrollTop = 0;
		showPapers(session);
	});
	list.addEventListener("scroll", () => {
		if (!stale() && isOpen() && state.collectionPicker) state.collectionPicker.scroll = list.scrollTop;
	});
	return { button, panel, position, restore };
}

function connectionPassagesInNote(content, item) {
	const paper = item.isRegularItem() ? item : item.isPDFAttachment() ? item.parentItem : null;
	if (paper) return paperReferencesInNote(content, paper);
	if (!item.isNote()) return [];
	const uri = zoteroItemSelectURL(item);
	return [...new Set([...content.querySelectorAll("a[href]")]
		.filter(link => link.getAttribute("href") === uri)
		.map(link => link.closest("p, li, blockquote") || link))];
}

function makeConnectionEvidencePanel(win, st, host, openNote, onClose) {
	const doc = win.document;
	const label = s("connectionEvidence");
	const title = h(doc, "strong", {}, label);
	const contents = h(doc, "div", { class: "gnv-connection-evidence-body" });
	const close = h(doc, "button", { type: "button", title: s("citationsClose"), "aria-label": s("citationsClose"), onclick: onClose }, "×");
	const bar = h(doc, "header", {}, title, close);
	const resizeLabel = s("connectionEvidenceResize");
	const grip = h(doc, "button", {
		type: "button", class: "gnv-connection-evidence-resize",
		title: resizeLabel, "aria-label": resizeLabel,
	});
	const panel = h(doc, "section", {
		class: "gnv-connection-evidence", hidden: "", role: "dialog", "aria-label": label,
		onkeydown: event => {
			if (event.key !== "Escape") return;
			event.stopPropagation();
			onClose();
		},
	}, bar, contents, grip);
	let drag;
	const clampPosition = (x, y) => ({
		left: Math.max(8, Math.min(x, host.clientWidth - panel.offsetWidth - 8)),
		top: Math.max(8, Math.min(y, host.clientHeight - panel.offsetHeight - 8)),
	});
	const position = (x, y, avoid = null) => {
		let { left, top } = clampPosition(x, y);
		if (avoid) {
			const area = host.getBoundingClientRect();
			const x0 = avoid.left - area.left, x1 = avoid.right - area.left;
			const y0 = avoid.top - area.top, y1 = avoid.bottom - area.top;
			const overlaps = point => point.left < x1 && point.left + panel.offsetWidth > x0
				&& point.top < y1 && point.top + panel.offsetHeight > y0;
			if (overlaps({ left, top })) {
				const alternative = [
					clampPosition(x0 - panel.offsetWidth - 8, top), clampPosition(x1 + 8, top),
					clampPosition(left, y1 + 8), clampPosition(left, y0 - panel.offsetHeight - 8),
				].find(point => !overlaps(point));
				if (alternative) ({ left, top } = alternative);
			}
		}
		panel.style.left = `${left}px`;
		panel.style.top = `${top}px`;
		return { left, top };
	};
	bar.addEventListener("pointerdown", event => {
		if (event.button !== 0 || event.target.closest("button")) return;
		drag = { pointer: event.pointerId, x: event.clientX - panel.offsetLeft, y: event.clientY - panel.offsetTop };
		bar.setPointerCapture(event.pointerId);
	});
	bar.addEventListener("pointermove", event => {
		if (event.pointerId === drag?.pointer) {
			st.connectionEvidencePosition = position(event.clientX - drag.x, event.clientY - drag.y);
		}
	});
	bar.addEventListener("lostpointercapture", () => { drag = null; });
	const resize = (width, height) => {
		const maxWidth = Math.max(1, host.clientWidth - 16);
		const maxHeight = Math.max(1, host.clientHeight - 16);
		const size = {
			width: Math.min(maxWidth, Math.max(Math.min(260, maxWidth), width)),
			height: Math.min(maxHeight, Math.max(Math.min(160, maxHeight), height)),
		};
		panel.style.width = `${size.width}px`;
		panel.style.height = `${size.height}px`;
		return size;
	};
	const resizeFromGrip = (width, height, right, top) => {
		st.connectionEvidenceSize = resize(
			Math.min(width, right - 8),
			Math.min(height, host.clientHeight - top - 8));
		st.connectionEvidencePosition = position(right - panel.offsetWidth, top);
	};
	let sizing;
	grip.addEventListener("pointerdown", event => {
		if (event.button !== 0) return;
		sizing = {
			x: event.clientX, y: event.clientY,
			width: panel.offsetWidth, height: panel.offsetHeight,
			right: panel.offsetLeft + panel.offsetWidth, top: panel.offsetTop,
		};
		grip.setPointerCapture(event.pointerId);
	});
	grip.addEventListener("pointermove", event => {
		if (!sizing || !grip.hasPointerCapture(event.pointerId)) return;
		resizeFromGrip(sizing.width + sizing.x - event.clientX, sizing.height + event.clientY - sizing.y,
			sizing.right, sizing.top);
	});
	grip.addEventListener("lostpointercapture", () => { sizing = null; });
	grip.addEventListener("keydown", event => {
		const delta = { ArrowLeft: [20, 0], ArrowRight: [-20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[event.key];
		if (!delta) return;
		event.preventDefault();
		resizeFromGrip(panel.offsetWidth + delta[0], panel.offsetHeight + delta[1],
			panel.offsetLeft + panel.offsetWidth, panel.offsetTop);
	});
	const reveal = async (note, item, text, occurrence, button) => {
		const pinned = !st.pinnedNotePane.hidden && st.pinnedNoteEditor?.item?.id === note.id;
		if (!pinned) await openNote(note);
		for (let attempt = 0; attempt < 20 && button.isConnected && !panel.hidden; attempt++) {
			const editor = pinned ? st.pinnedNoteEditor : libraryElement(win, "zotero-note-editor");
			const instance = editor?.getCurrentInstance?.();
			if (editor?.item?.id === note.id && instance?._item?.id === note.id) {
				const content = instance._iframeWindow?.document?.querySelector(".ProseMirror");
				const block = content && connectionPassagesInNote(content, item)
					.filter(block => cleanInlineText(block.textContent) === text)[occurrence];
				if (block) {
					highlightConnectionPassage(win, st, content, block);
					return;
				}
			}
			await Zotero.Promise.delay(100);
		}
		if (button.isConnected && !panel.hidden) showMessage(label, s("connectionPassageUnavailable"));
	};
	const renderPair = ([from, to]) => {
		const passages = [];
		const related = from.libraryID === to.libraryID
			&& (from.relatedItems.includes(to.key) || to.relatedItems.includes(from.key));
		for (const [note, item] of [[from, to], [to, from]]) {
			if (!note.isNote()) continue;
			const body = new win.DOMParser().parseFromString(note.getNote(), "text/html").body;
			const occurrences = new Map();
			for (const block of connectionPassagesInNote(body, item)) {
				const text = cleanInlineText(block.textContent);
				if (!text) continue;
				const occurrence = occurrences.get(text) || 0;
				occurrences.set(text, occurrence + 1);
				const annotation = readNoteMetadata(block.querySelector("[data-annotation]")?.getAttribute("data-annotation"));
				passages.push(h(doc, "button", {
					type: "button", class: "gnv-connection-passage",
					onclick: event => reveal(note, item, text, occurrence, event.currentTarget).catch(error => Zotero.logError(error)),
				}, text, annotation?.pageLabel && h(doc, "small", {}, `${s("page")} ${annotation.pageLabel}`)));
			}
		}
		return h(doc, "section", {}, h(doc, "div", { class: "gnv-connection-evidence-endpoints" },
			[from, to].map(item => item.getDisplayTitle() || s("untitled")).join(" ↔ "),
			related && passages.length && h(doc, "small", { class: "gnv-connection-related" }, "Related")),
			passages.length > 0 && h(doc, "strong", {}, `${s("connectionPassages")} (${passages.length})`),
			...passages,
			!passages.length && related && h(doc, "strong", {}, s("connectionRelated")),
			!passages.length && h(doc, "p", {}, s("connectionEvidenceEmpty")));
	};
	const show = (pairs, focusClose = false, avoid = null) => {
		contents.replaceChildren(...pairs.map(renderPair));
		panel.hidden = false;
		const size = st.connectionEvidenceSize;
		if (size) resize(size.width, size.height);
		const saved = st.connectionEvidencePosition;
		position(saved?.left ?? host.clientWidth - panel.offsetWidth - 16, saved?.top ?? 52, avoid);
		if (focusClose) close.focus({ preventScroll: true });
	};
	return { panel, show };
}

async function renderConnections(win, st, stale) {
	const doc = win.document;
	const host = st.connections;
	const updateCount = count => {
		if (st.connectionCount === count) return;
		st.connectionCount = count;
		renderTramaTabs(win, st);
	};
	const filterToolbar = () => h(doc, "div", { class: "gnv-annot-filters gnv-connection-toolbar" }, st.readingFilter);
	const collections = win.ZoteroPane.getSelectedCollections?.() || [];
	st.connectionCollectionID = collections[0]?.id;
	const selected = win.ZoteroPane.getSelectedItems()?.[0];
	if (!st.connectionNoteOpening && st.connectionNavigator?.sourceID !== selected?.id) {
		st.connectionNavigator = selected ? createConnectionNavigator(selected.id, selected.id) : null;
	}
	const state = st.connectionNavigator;
	const root = state && Zotero.Items.get(state.rootID);
	if (!root || root.deleted) {
		updateCount(0);
		st.clearConnectionSelection = null;
		st.connectionResizeObserver?.disconnect();
		host.replaceChildren(filterToolbar(), h(doc, "div", { class: "gnv-empty" }, s("connectionSelect")));
		return;
	}
	let graph;
	try {
		const hidden = new Set(st.hiddenReadingStates);
		const hideStandaloneNotes = st.hideStandaloneNotes;
		const isVisible = item => item.isNote()
			? Boolean(item.parentID) || !hideStandaloneNotes
			: item.isRegularItem() && !hidden.has(itemsReadingColumn(item));
		graph = await connectionGraph(root, state.expanded, state.limit, isVisible, stale);
	}
	catch (error) {
		if (!stale()) {
			Zotero.logError(error);
			updateCount(0);
			st.clearConnectionSelection = null;
			st.connectionResizeObserver?.disconnect();
			host.replaceChildren(filterToolbar(), h(doc, "div", { class: "gnv-empty", role: "status" }, s("connectionLoadError")));
		}
		return;
	}
	if (!graph || stale()) return;
	const { nodes, limited, depth } = graph;
	const collection = collections.length === 1 && collections[0].libraryID === root.libraryID
		&& root.isNote() && !root.parentID && root.isEditable() ? collections[0] : null;
	await Promise.all([...nodes.values()].filter(node => node.item.isNote()).map(async node => {
		const note = node.item;
		node.color = getNoteColorChoice(note);
		if (!node.color) node.color = getNoteColor(note, await getNoteSources(win, note.getNote(), stale));
		if (!/^#[0-9a-f]{6}$/i.test(node.color)) node.color = "#8a8f96";
	}));
	if (stale()) return;
	const rerender = () => render(win).catch(error => Zotero.logError(error));
	const collectionPicker = collection ? createConnectionCollectionPicker(win, st, state, root, collection, rerender, stale) : null;
	if (!collectionPicker) state.collectionPicker = null;
	const action = (label, run) => h(doc, "button", { type: "button", onclick: run }, s(label));
	const toggleBranch = id => {
		state.positions = new Map([...nodes].map(([key, { x, y }]) => [key, { x, y }]));
		state.branchID = id;
		if (!state.expanded.delete(id)) state.expanded.add(id);
		state.selectedID = id;
		state.mouseSelectedID = null;
		rerender();
	};
	const captureView = () => ({
		rootID: state.rootID, selectedID: state.selectedID,
		expanded: new Set(state.expanded), limit: state.limit, zoom: state.zoom,
		positions: new Map([...nodes].map(([id, { x, y }]) => [id, { x, y }])),
		manualLayout: state.manualLayout,
		pan: state.pan,
		branchID: state.branchID,
		scroll: { left: viewport.scrollLeft, top: viewport.scrollTop },
	});
	const centerOn = id => {
		if (state.rootID === id || stale()) return;
		state.history.push(captureView());
		state.forward.length = 0;
		state.rootID = id;
		state.selectedID = id;
		state.evidenceSelection = null;
		state.mouseSelectedID = null;
		state.positions = null;
		state.manualLayout = false;
		state.pan = null;
		state.branchID = null;
		state.expanded.clear();
		state.linkFromID = null;
		state.collectionPicker = null;
		rerender();
	};
	const navigateHistory = (from, to) => {
		if (stale()) return;
		while (from.length) {
			const view = from.pop();
			const item = Zotero.Items.get(view.rootID);
			if (!item || item.deleted) continue;
			to.push(captureView());
			Object.assign(state, view, { linkFromID: null, collectionPicker: null, mouseSelectedID: null, evidenceSelection: null });
			break;
		}
		rerender();
	};
	const openNote = note => {
		const request = st.connectionNoteOpening = {};
		st.noteSelection = st.noteSelection.then(async () => {
			if (!st.active || st.tab !== "connections" || st.connectionNavigator !== state
				|| st.connectionNoteOpening !== request) return;
			await showNoteInCurrentView(win, st, note);
			if (st.connectionNavigator === state) {
				state.sourceID = win.ZoteroPane.getSelectedItems()?.[0]?.id;
			}
		}).catch(error => Zotero.logError(error)).finally(() => {
			if (st.connectionNoteOpening === request) st.connectionNoteOpening = null;
		});
		return st.noteSelection;
	};
	const openConnectionItem = async item => {
		if (item.isNote()) return openNote(item);
		const central = root.isNote() && !root.deleted && root.libraryID === item.libraryID ? root : null;
		const preferred = await savePinnedReaderNote(st, item.libraryID) || central;
		if (!st.active || st.tab !== "connections" || st.connectionNavigator !== state) return;
		if (item.isRegularItem()) return openPaperWithNotes(win, item, preferred);
		if (item.isPDFAttachment()) {
			return preferred ? openNoteInReader(win, item, preferred, null, { rememberWorkNote: true }) : Zotero.Reader.open(item.id);
		}
		return showInItemPane(win, item);
	};
	const zoomButton = (text, label, zoom) => h(doc, "button", {
		type: "button", title: s(label), "aria-label": s(label),
		onclick: () => { state.zoom = zoom(); fitMap(); },
	}, text);
	const zoomOut = zoomButton("−", "connectionZoomOut", () => Math.max(CONNECTION_MIN_ZOOM, state.zoom / 1.25));
	const zoomIn = zoomButton("+", "connectionZoomIn", () => Math.min(CONNECTION_MAX_ZOOM, state.zoom * 1.25));
	const fit = zoomButton(s("connectionFit"), "connectionFit", () => {
		state.pan = null;
		viewport.scrollLeft = Math.max(0, (frame.offsetWidth - viewport.clientWidth) / 2);
		viewport.scrollTop = Math.max(0, (frame.offsetHeight - viewport.clientHeight) / 2);
		return 1;
	});
	const zoomPercent = h(doc, "output", { class: "gnv-connection-zoom-percent" }, `${Math.round(state.zoom * 100)}%`);
	const toolbar = h(doc, "div", { class: "gnv-annot-filters gnv-connection-toolbar" },
		h(doc, "div", { class: "gnv-connection-nav" },
			h(doc, "button", { type: "button", disabled: state.history.length ? null : "",
				class: "gnv-connection-history-button",
				title: s("connectionBack"), "aria-label": s("connectionBack"),
				onclick: () => navigateHistory(state.history, state.forward) }, "←"),
			h(doc, "button", { type: "button", disabled: state.forward.length ? null : "",
				class: "gnv-connection-history-button",
				title: s("connectionForward"), "aria-label": s("connectionForward"),
				onclick: () => navigateHistory(state.forward, state.history) }, "→"),
			limited && action("connectionMore", () => { state.limit += CONNECTION_PAGE_SIZE; rerender(); }),
			state.manualLayout && action("connectionResetLayout", () => {
				state.positions = null;
				state.manualLayout = false;
				state.branchID = null;
				rerender();
			}),
			nodes.size === 1 && h(doc, "span", { role: "status", title: s("connectionNone") }, s("connectionNone"))),
		h(doc, "div", { class: "gnv-connection-zoom" }, zoomOut, zoomIn, zoomPercent, fit),
		st.readingFilter);
	const stage = h(doc, "div", { class: "gnv-connection-stage" });
	const tracks = doc.createElementNS(SVG_NS, "svg");
	tracks.setAttribute("class", "gnv-connection-tracks");
	const activeTracks = doc.createElementNS(SVG_NS, "svg");
	activeTracks.setAttribute("class", "gnv-connection-tracks gnv-connection-tracks-foreground");
	activeTracks.setAttribute("aria-hidden", "true");
	const frame = h(doc, "div", { class: "gnv-connection-frame" }, stage);
	const viewport = h(doc, "div", { class: "gnv-connection-viewport" }, frame);
	const details = h(doc, "aside", { class: "gnv-connection-details", "aria-live": "polite" });
	const titlePreview = h(doc, "div", { class: "gnv-connection-title", hidden: "", "aria-hidden": "true" });
	const hideTitle = () => { titlePreview.hidden = true; };
	const applyPan = () => {
		const { x = 0, y = 0 } = state.pan || {};
		frame.style.transform = state.pan ? `translate(${x}px, ${y}px)` : "";
		const centered = Math.abs(viewport.scrollLeft - Math.max(0, (frame.offsetWidth - viewport.clientWidth) / 2)) <= 1
			&& Math.abs(viewport.scrollTop - Math.max(0, (frame.offsetHeight - viewport.clientHeight) / 2)) <= 1;
		fit.disabled = state.zoom === 1 && x === 0 && y === 0 && centered;
	};
	let panGesture;
	let suppressPanClick = false;
	viewport.addEventListener("pointerdown", event => {
		suppressPanClick = false;
		if (event.button !== 0 || !event.isPrimary
			|| event.target.closest(".gnv-connection-node, .gnv-connection-edge-hit")) return;
		panGesture = { pointer: event.pointerId, startX: event.clientX, startY: event.clientY,
			x: state.pan?.x || 0, y: state.pan?.y || 0 };
	});
	viewport.addEventListener("pointermove", event => {
		if (panGesture?.pointer !== event.pointerId) return;
		const dx = event.clientX - panGesture.startX;
		const dy = event.clientY - panGesture.startY;
		if (!suppressPanClick) {
			if (Math.hypot(dx, dy) < 4) return;
			suppressPanClick = true;
			viewport.setPointerCapture(event.pointerId);
			viewport.classList.add("gnv-connection-panning");
			hideTitle();
		}
		state.pan = { x: panGesture.x + dx, y: panGesture.y + dy };
		applyPan();
	});
	const endPan = event => {
		if (panGesture?.pointer !== event.pointerId) return;
		panGesture = null;
		viewport.classList.remove("gnv-connection-panning");
	};
	viewport.addEventListener("pointerup", endPan);
	viewport.addEventListener("pointercancel", endPan);
	viewport.addEventListener("lostpointercapture", endPan);
	viewport.addEventListener("pointerleave", event => {
		if (!viewport.hasPointerCapture(event.pointerId)) endPan(event);
	});
	viewport.addEventListener("click", event => {
		if (suppressPanClick && event.detail) {
			event.stopPropagation();
			return;
		}
		if (!event.target.closest(".gnv-connection-node, .gnv-connection-edge-hit")) {
			st.clearConnectionSelection?.();
		}
	}, true);
	const showTitle = (anchor, title) => {
		const area = host.getBoundingClientRect();
		const node = anchor.getBoundingClientRect();
		titlePreview.textContent = title;
		titlePreview.hidden = false;
		const { offsetWidth: width, offsetHeight: height } = titlePreview;
		const left = node.left - area.left;
		const below = node.bottom - area.top + 5;
		const above = node.top - area.top - height - 5;
		const top = below + height <= area.height - 8 ? below : above;
		titlePreview.style.left = `${Math.max(8, Math.min(left, area.width - width - 8))}px`;
		titlePreview.style.top = `${Math.max(8, Math.min(top, area.height - height - 8))}px`;
	};
	viewport.addEventListener("scroll", () => {
		hideTitle();
		applyPan();
		collectionPicker?.position();
	});
	const buttons = new Map();
	const edges = [];
	let selectedEdge = null;
	const evidence = makeConnectionEvidencePanel(win, st, host, openNote, () => {
		state.evidenceSelection = null;
		selectedEdge = null;
		evidence.panel.hidden = true;
		highlightEdges();
	});
	const revealEvidencePath = (id, avoid = null) => {
		const path = shortestVisibleConnectionPath(edges, root.id, id);
		const pairs = [...path].reverse().map(([target, source]) =>
			[nodes.get(source).item, nodes.get(target).item]);
		if (!pairs.length) return;
		state.evidenceSelection = { target: id };
		evidence.show(pairs, false, avoid);
	};
	const nodeItems = new WeakMap();
	const dragLine = h(doc, "div", { class: "gnv-connection-drag-line", hidden: "", "aria-hidden": "true" });
	let drag = null;
	const canLink = (source, target) => source && target && source.id !== target.id
		&& source.libraryID === target.libraryID && source.isEditable() && target.isEditable();
	const highlightEdges = () => {
		const editor = libraryElement(win, "zotero-note-editor");
		const noteDoc = (editor?.getCurrentInstance?.()?._iframeWindow || editor?._iframe?.contentWindow)?.document;
		const noteLink = noteDoc?.querySelector('.ProseMirror a[href^="zotero://select/"]')
			|| noteDoc?.querySelector(".ProseMirror a[href]");
		if (noteLink) stage.style.setProperty("--gnv-connection-link-color", noteDoc.defaultView.getComputedStyle(noteLink).color);
		else stage.style.removeProperty("--gnv-connection-link-color");
		const mouseSelected = state.mouseSelectedID === state.selectedID;
		const focusRoute = state.selectedID !== root.id;
		const focusDirectLinks = mouseSelected && depth === 1 && state.selectedID === root.id;
		const path = shortestVisibleConnectionPath(edges, root.id, state.selectedID);
		const selected = nodes.get(state.selectedID);
		const selectedNote = selected?.item.isNote();
		if (selectedNote && selected.color) stage.style.setProperty("--gnv-edge-focus-color", selected.color);
		else stage.style.removeProperty("--gnv-edge-focus-color");
		for (const { element, from, to, geometry, junctionDots } of edges) {
			const edgeSelected = selectedEdge === element;
			const onPath = edgeSelected || (!selectedEdge && (path.get(from) === to || path.get(to) === from));
			const incident = !selectedEdge && !focusRoute && (from === state.selectedID || to === state.selectedID);
			element.classList.toggle("gnv-connection-edge-active", incident);
			element.classList.toggle("gnv-connection-edge-note-focus", Boolean(selectedNote && incident));
			element.classList.toggle("gnv-connection-edge-path", onPath);
			const lit = edgeSelected || (!selectedEdge && mouseSelected && ((focusRoute && onPath) || (focusDirectLinks && incident)));
			element.classList.toggle("gnv-connection-edge-route-focus", lit);
			element.setAttribute("d", lit || onPath ? geometry.full : geometry.visible);
			const layer = lit ? activeTracks : tracks;
			if (element.parentNode !== layer) layer.append(element);
			for (const dot of junctionDots) dot.setAttribute("class", `gnv-connection-junction ${element.getAttribute("class")}`);
		}
		for (const [id, node] of nodes) {
			node.element?.classList.toggle("gnv-connection-path-node", id !== state.selectedID && path.has(id));
			node.element?.classList.toggle("gnv-connection-link-source", id === state.linkFromID);
		}
	};
	const link = async (source, target) => {
		if (stale() || state.linking || !canLink(source, target) || hasCitationRelation(source, target)) return;
		state.linking = true;
		updateDetails(target.id);
		try {
			await relateItems(source, target);
			await refreshRelatedSections([source.id, target.id]);
			state.linkFromID = null;
			if (st.active && st.tab === "connections" && st.connectionNavigator === state) rerender();
		}
		catch (error) {
			Zotero.logError(error);
			showMessage(s("connections"), s("connectionLinkError"));
		}
		finally {
			state.linking = false;
			if (!stale()) updateDetails(state.selectedID);
		}
	};
	const moveLink = event => {
		if (drag?.pointer !== event.pointerId) return;
		const { clientX, clientY } = event;
		const area = host.getBoundingClientRect();
		const origin = drag.handle.getBoundingClientRect();
		const x = origin.left + origin.width / 2;
		const y = origin.top + origin.height / 2;
		dragLine.hidden = false;
		dragLine.style.left = `${x - area.left}px`;
		dragLine.style.top = `${y - area.top}px`;
		dragLine.style.width = `${Math.hypot(clientX - x, clientY - y)}px`;
		dragLine.style.transform = `rotate(${Math.atan2(clientY - y, clientX - x)}rad)`;

		const hovered = doc.elementFromPoint(clientX, clientY)?.closest(".gnv-connection-node");
		const item = nodeItems.get(hovered);
		const target = canLink(drag.source, item) ? hovered : null;
		if (drag.target === target) return;
		clearLinkTarget();
		drag.target = target;
		hideTitle();
		if (!target) return;
		if (hasCitationRelation(drag.source, item)) showTitle(target, s("connectionLinkExisting"));
		else {
			target.style.setProperty("--gnv-connection-drag-color", drag.color);
			target.classList.add("gnv-connection-drop-target");
		}
	};
	const clearLinkTarget = () => {
		drag.target?.classList.remove("gnv-connection-drop-target");
		drag.target?.style.removeProperty("--gnv-connection-drag-color");
	};
	const finishLink = () => {
		if (!drag) return;
		const { handle, pointer } = drag;
		clearLinkTarget();
		drag = null;
		handle.classList.remove("gnv-connection-link-handle-active");
		handle.blur();
		dragLine.hidden = true;
		hideTitle();
		if (handle.hasPointerCapture(pointer)) handle.releasePointerCapture(pointer);
	};
	const linkHandle = (item, color = "var(--accent-blue, Highlight)") => h(doc, "span", {
		class: "gnv-connection-link-handle", tabindex: "-1", title: s("connectionLinkDrag"),
		"aria-label": s("connectionLinkDrag"),
		onpointerdown: event => {
			if (event.button !== 0 || drag || state.linking || stale()) return;
			event.preventDefault();
			const handle = event.currentTarget;
			handle.focus({ preventScroll: true });
			handle.setPointerCapture(event.pointerId);
			drag = { handle, pointer: event.pointerId, source: item, target: null, color };
			dragLine.style.setProperty("--gnv-connection-drag-color", color);
			handle.classList.add("gnv-connection-link-handle-active");
			hideTitle();
		},
		onpointermove: moveLink,
		onpointerup: event => {
			if (drag?.pointer !== event.pointerId) return;
			moveLink(event);
			const target = nodeItems.get(drag.target);
			finishLink();
			if (target) void link(item, target);
		},
		onlostpointercapture: event => {
			if (drag?.pointer === event.pointerId) finishLink();
		},
		onkeydown: event => {
			if (event.key !== "Escape" || !drag) return;
			event.preventDefault();
			event.stopPropagation();
			finishLink();
		},
	});
	const updateDetails = id => {
		const item = id == null ? null : nodes.get(id)?.item || root;
		state.selectedID = item?.id ?? null;
		for (const [id, button] of buttons) button.setAttribute("aria-pressed", String(id === state.selectedID));
		highlightEdges();
		if (!item) {
			details.replaceChildren();
			return;
		}
		const title = item.getDisplayTitle() || s("untitled");
		const note = item.isNote();
		const info = note && item.parentItem ? item.parentItem.getDisplayTitle()
			: item.isRegularItem() ? [item.getField("publicationTitle"),
				TramaSettings.readingLabel(itemsReadingColumn(item), G.settings.reading.states)].filter(Boolean).join(" · ") : "";
		const noteText = note ? cleanInlineText(htmlToText(win, item.getNote())) : "";
		const excerpt = noteText.startsWith(title) ? noteText.slice(title.length).trim() : noteText;
		const source = nodes.get(state.linkFromID)?.item;
		const eligible = canLink(source, item);
		const existing = eligible && hasCitationRelation(source, item);
		const linkControl = source
			? h(doc, "button", { type: "button", disabled: !eligible || existing || state.linking ? "" : null,
				onclick: () => link(source, item) }, s("connectionLink"))
			: item.isEditable() && action("connectionLinkStart", () => {
				state.linkFromID = item.id;
				updateDetails(item.id);
			});
		const linkStatus = source
			? existing ? s("connectionLinkExisting") : !eligible ? s("connectionLinkPick") : source.getDisplayTitle()
			: "";
		details.replaceChildren(h(doc, "div", { class: "gnv-connection-details-text" },
			h(doc, "div", { class: "gnv-connection-detail-line", title: [title, info].filter(Boolean).join(" · ") },
				h(doc, "strong", {}, title), info && ` · ${info}`),
			h(doc, "div", { class: "gnv-connection-detail-line", title: linkStatus || excerpt },
				linkStatus ? h(doc, "span", { role: "status" }, linkStatus) : excerpt)),
			h(doc, "div", { class: "gnv-connection-actions" },
				linkControl,
				source && action("connectionLinkCancel", () => {
					if (state.linking) return;
					state.linkFromID = null;
					updateDetails(item.id);
				}),
				action("connectionOpen", () => {
					openConnectionItem(item).catch(error => Zotero.logError(error));
				}),
				item.id !== root.id && action("connectionCenter", () => centerOn(item.id))));
	};
	st.clearConnectionSelection = () => {
		if (st.connectionNavigator !== state) return;
		if (state.selectedID == null && !state.evidenceSelection && state.linkFromID == null) return;
		state.mouseSelectedID = null;
		state.evidenceSelection = null;
		state.linkFromID = null;
		selectedEdge = null;
		evidence.panel.hidden = true;
		st.clearConnectionCitation?.();
		st.connectionCitationCursor = null;
		hideTitle();
		updateDetails(null);
	};
	let bounds;
	const fitMap = () => {
		const { clientWidth, clientHeight } = viewport;
		if (!bounds || !clientWidth || !clientHeight) return;
		hideTitle();
		const centralNote = root.isNote() ? nodes.get(root.id) : null;
		const fitScale = connectionFitScale(bounds, clientWidth, clientHeight, centralNote);
		const oldWidth = frame.offsetWidth;
		const oldHeight = frame.offsetHeight;
		const centerX = oldWidth > clientWidth ? (viewport.scrollLeft + clientWidth / 2) / oldWidth : .5;
		const centerY = oldHeight > clientHeight ? (viewport.scrollTop + clientHeight / 2) / oldHeight : .5;
		const scale = fitScale * state.zoom;
		const layout = connectionFrameLayout(bounds, scale, centralNote);
		stage.style.transform = `scale(${scale})`;
		stage.style.left = `${layout.left}px`;
		stage.style.top = `${layout.top}px`;
		centralNote?.element.style.setProperty("--gnv-central-note-scale", Math.max(1, 1 / scale));
		frame.style.width = `${layout.width}px`;
		frame.style.height = `${layout.height}px`;
		viewport.style.overflow = state.zoom > 1 || layout.width > clientWidth + 1 || layout.height > clientHeight + 1
			? "auto" : "hidden";
		viewport.scrollLeft = centerX * frame.offsetWidth - viewport.clientWidth / 2;
		viewport.scrollTop = centerY * frame.offsetHeight - viewport.clientHeight / 2;
		zoomOut.disabled = state.zoom <= CONNECTION_MIN_ZOOM;
		applyPan();
		zoomIn.disabled = state.zoom >= CONNECTION_MAX_ZOOM;
		zoomPercent.value = `${Math.round(state.zoom * 100)}%`;
		collectionPicker?.position();
	};

	const enableNodeRepositioning = (button, node) => {
		let movement;
		let suppressClick = false;
		const positionAt = event => ({
			x: node.x + (event.clientX - movement.x) / movement.scale,
			y: node.y + (event.clientY - movement.y) / movement.scale,
		});
		button.addEventListener("pointerdown", event => {
			suppressClick = false;
			if (!event.altKey || event.button !== 0 || stale() || !bounds) return;
			const scale = stage.getBoundingClientRect().width / bounds.width;
			if (!(scale > 0)) return;
			event.preventDefault();
			movement = { pointer: event.pointerId, x: event.clientX, y: event.clientY, scale };
			button.setPointerCapture(event.pointerId);
			node.element.classList.add("gnv-connection-repositioning");
			hideTitle();
		});
		button.addEventListener("dragstart", event => {
			if (movement) event.preventDefault();
		}, true);
		button.addEventListener("pointermove", event => {
			if (movement?.pointer !== event.pointerId) return;
			const { x, y } = positionAt(event);
			node.element.style.left = `${x - bounds.left}px`;
			node.element.style.top = `${y - bounds.top}px`;
		});
		button.addEventListener("pointerup", event => {
			if (movement?.pointer !== event.pointerId) return;
			suppressClick = true;
			const { x, y } = positionAt(event);
			if (Math.hypot(event.clientX - movement.x, event.clientY - movement.y) < 4 || stale()) return;
			const overlaps = [...nodes.values()].some(other => other !== node
				&& Math.abs(x - other.x) < (node.width + other.width) / 2 + 8
				&& Math.abs(y - other.y) < (node.height + other.height) / 2 + 8);
			if (overlaps) return;
			state.positions = new Map([...nodes].map(([id, point]) => [id, { x: point.x, y: point.y }]));
			state.positions.set(node.item.id, { x, y });
			state.manualLayout = true;
			rerender();
		});
		button.addEventListener("lostpointercapture", () => {
			movement = null;
			node.element.classList.remove("gnv-connection-repositioning");
			node.element.style.left = `${node.x - bounds.left}px`;
			node.element.style.top = `${node.y - bounds.top}px`;
		});
		button.addEventListener("click", event => {
			if (!suppressClick || !event.detail) return;
			event.stopImmediatePropagation();
		}, true);
	};

	for (const [id, node] of nodes) {
		const { item } = node;
		const title = item.getDisplayTitle() || s("untitled");
		const regular = item.isRegularItem();
		const brief = regular ? [item.firstCreator, itemYear(item)].filter(Boolean).join(" · ") : "";
		const readingColor = regular ? itemReadingColor(item) : null;
		const centerNode = id === root.id;
		const interchange = regular
			&& node.neighbors.filter(neighbor => isStandaloneConnectionNote(nodes.get(neighbor.id))).length > 1;
		const button = h(doc, "button", {
			type: "button", class: "gnv-connection-node-label", title: brief ? null : title,
			"aria-label": brief ? `${brief}, ${title}` : title, "aria-pressed": "false",
			onclick: event => {
				state.evidenceSelection = null;
				selectedEdge = null;
				evidence.panel.hidden = true;
				state.mouseSelectedID = event.detail > 0 ? id : null;
				updateDetails(id);
				if (state.linkFromID == null && event.detail <= 1) {
					revealConnectionCitation(win, st, item);
					if (item.isNote() && st.pinnedNotePane.hidden) openNote(item);
					if (event.detail === 1 && id !== root.id) {
						revealEvidencePath(id, event.currentTarget.getBoundingClientRect());
					}
				}
			},
			ondblclick: () => {
				if (item.isNote() || state.linkFromID != null) return;
				openConnectionItem(item).catch(error => Zotero.logError(error));
			},
		}, h(doc, "span", {
			class: "gnv-connection-icon",
			style: readingColor ? `color:${readingColor}` : null,
		}, icon(doc, item.isNote() ? "note" : "journal")),
		interchange && h(doc, "span", { class: "gnv-connection-interchange", role: "img",
			title: s("connectionInterchange"), "aria-label": s("connectionInterchange") }),
		h(doc, "span", { class: "gnv-connection-label-text" }, brief || title));
		if (!centerNode) enableNodeRepositioning(button, node);
		bindConnectionNodeDrag(doc, button, item, hideTitle, stale);
		buttons.set(id, button);
		const hiddenNeighbors = centerNode ? 0 : node.neighbors.filter(item => !nodes.has(item.id)).length;
		const expanded = !centerNode && state.expanded.has(id);
		const toggleLabel = s(expanded ? "connectionCollapse" : "connectionExpand");
		node.element = h(doc, "div", {
			class: "gnv-connection-node" + (centerNode ? " gnv-connection-root" : "")
				+ (item.isNote() ? " gnv-connection-note" : ""),
			style: node.color ? `--gnv-connection-note-color:${node.color}`
				: readingColor ? `--gnv-connection-reading-color:${readingColor}` : null,
			oncontextmenu: event => {
				event.preventDefault();
				event.stopPropagation();
				centerOn(id);
				if (regular) {
					const note = mostRecentlyModifiedNote(item);
					if (note) openNote(note);
				}
			},
		}, button, (hiddenNeighbors || expanded) > 0 && h(doc, "button", {
			type: "button", class: "gnv-connection-expand", title: toggleLabel,
			"aria-label": `${toggleLabel} · ${title}`, onclick: () => toggleBranch(id),
		}, expanded ? "−" : `+${hiddenNeighbors}`), centerNode && collectionPicker && collectionPicker.button,
		item.isEditable() && linkHandle(item, node.color || readingColor || undefined));
		nodeItems.set(node.element, item);
		if (brief) {
			const revealTitle = () => { if (!drag) showTitle(node.element, title); };
			node.element.addEventListener("pointerenter", revealTitle);
			node.element.addEventListener("pointerleave", () => {
				if (!button.matches(":focus-visible")) hideTitle();
			});
			button.addEventListener("focus", () => { if (button.matches(":focus-visible")) revealTitle(); });
			button.addEventListener("blur", hideTitle);
		}
		stage.append(node.element);
	}
	updateDetails(state.selectedID);
	st.connectionResizeObserver?.disconnect();
	const previous = st.connectionViewport;
	const scroll = state.scroll ?? (previous?.state === state && previous.rootID === root.id
		&& previous.element.parentNode === host ? {
			left: previous.element.scrollLeft,
			top: previous.element.scrollTop,
		} : null);
	delete state.scroll;
	host.replaceChildren(toolbar, viewport, details, dragLine, titlePreview, evidence.panel);
	st.connectionViewport = { state, rootID: root.id, element: viewport };
	updateCount(nodes.size);
	if (collectionPicker) host.append(collectionPicker.panel);
	const aspect = viewport.clientHeight ? Math.max(1, viewport.clientWidth / viewport.clientHeight) : 1.6;
	bounds = connectionPositions(nodes, state.positions, aspect, state.branchID, state.manualLayout);
	if (state.positions) {
		state.positions = new Map([...nodes].map(([id, { x, y }]) => [id, { x, y }]));
	}
	stage.style.width = `${bounds.width}px`;
	stage.style.height = `${bounds.height}px`;
	for (const node of nodes.values()) {
		node.element.style.left = `${node.x - bounds.left}px`;
		node.element.style.top = `${node.y - bounds.top}px`;
	}
	const incomingTracks = new Map();
	const reservedTracks = [];
	const junctions = new Map();
	const dots = [];
	const centralNote = root.isNote() ? nodes.get(root.id) : null;
	const routeScale = connectionFitScale(bounds, viewport.clientWidth, viewport.clientHeight, centralNote) * state.zoom;
	const snapDistance = routeScale > 0 ? Math.min(20, 9 / routeScale) : 9;
	const stationBoxes = [...nodes.values()].filter(node => isConnectionObstacle(node, true)).map(station => ({
		station,
		minX: station.x - station.width / 2 - bounds.left - 3,
		maxX: station.x + station.width / 2 - bounds.left + 3,
		minY: station.y - station.height / 2 - bounds.top - 3,
		maxY: station.y + station.height / 2 - bounds.top + 3,
	}));
	for (const [id, node] of nodes) {
		for (const neighbor of node.neighbors) {
			const other = nodes.get(neighbor.id);
			if (!other) continue;
			if (id > neighbor.id && other.neighbors.some(item => item.id === id)) continue;
			const color = node.color || other.color;
			const edge = doc.createElementNS(SVG_NS, "path");
			edge.setAttribute("class", "gnv-connection-edge");
			edge.classList.toggle("gnv-connection-edge-deep", Math.max(node.level, other.level) > 1);
			const destination = other.level < node.level || (other.level === node.level && other.item.isNote() && !node.item.isNote())
				? other : node;
			const sharedDestination = destination.neighbors.filter(neighbor => nodes.has(neighbor.id)).length > 1
				? destination : null;
			const obstacles = stationBoxes.filter(({ station }) => station !== node && station !== other);
			const reserved = reservedTracks.filter(track =>
				track.color !== color && track.destinationID !== destination.item.id).flatMap(track => track.segments);
			const geometry = mergeMetroTrack(connectionMetroRoute(node, other, bounds, nodes, true, sharedDestination, true, reserved), destination, bounds,
				incomingTracks, snapDistance, obstacles, junctions.get(destination.item.id) || []);
			const points = geometry.visible.split(" ").map(point => {
				const [x, y] = point.slice(1).split(",").map(Number);
				return [x + bounds.left, y + bounds.top];
			});
			reservedTracks.push({ color, destinationID: destination.item.id,
				segments: points.slice(1).map((point, index) => [points[index], point]) });
			const junctionOwner = geometry.junction && edges.find(candidate =>
				candidate.destinationID === destination.item.id && metroTrackContainsPoint(candidate.geometry.visible, geometry.junction));
			if (junctionOwner
				&& addMetroJunction(junctions, destination.item.id, geometry.junction, snapDistance)) {
				const [x, y] = geometry.junction;
				const dot = doc.createElementNS(SVG_NS, "circle");
				dot.setAttribute("class", "gnv-connection-junction");
				dot.setAttribute("cx", x);
				dot.setAttribute("cy", y);
				dot.setAttribute("r", "1.9");
				dot.setAttribute("aria-hidden", "true");
				const trackColor = junctionOwner.element.style.getPropertyValue("--gnv-edge-start");
				if (trackColor) dot.style.setProperty("--gnv-edge-start", trackColor);
				junctionOwner.junctionDots.push(dot);
				dots.push(dot);
			}
			edge.setAttribute("d", geometry.visible);
			edge.setAttribute("aria-hidden", "true");
			if (color) edge.style.setProperty("--gnv-edge-start", color);
			const hit = doc.createElementNS(SVG_NS, "path");
			hit.setAttribute("class", "gnv-connection-edge-hit");
			hit.setAttribute("d", geometry.visible);
			hit.setAttribute("role", "button");
			hit.setAttribute("tabindex", "0");
			hit.setAttribute("aria-label", `${s("connectionEvidence")} · ${node.item.getDisplayTitle()} ↔ ${other.item.getDisplayTitle()}`);
			const revealEvidence = () => {
				if (stale()) return;
				state.evidenceSelection = { from: id, to: neighbor.id };
				selectedEdge = edge;
				highlightEdges();
				evidence.show([[node.item, other.item]], true);
			};
			hit.addEventListener("click", revealEvidence);
			hit.addEventListener("keydown", event => {
				if (event.key !== "Enter" && event.key !== " ") return;
				event.preventDefault();
				revealEvidence();
			});
			tracks.append(edge, hit);
			edges.push({ element: edge, from: id, to: neighbor.id, destinationID: destination.item.id, geometry, junctionDots: [] });
		}
	}
	highlightEdges();
	tracks.append(...dots);
	stage.prepend(tracks);
	stage.append(activeTracks);
	st.connectionResizeObserver = new win.ResizeObserver(fitMap);
	st.connectionResizeObserver.observe(viewport);
	fitMap();
	if (scroll) {
		viewport.scrollLeft = scroll.left;
		viewport.scrollTop = scroll.top;
		applyPan();
	}
	collectionPicker?.restore();
	if (state.evidenceSelection?.target != null) {
		revealEvidencePath(state.evidenceSelection.target);
	}
	else if (state.evidenceSelection) {
		const { from, to } = state.evidenceSelection;
		const edge = edges.find(edge => edge.from === from && edge.to === to || edge.from === to && edge.to === from);
		if (edge) {
			selectedEdge = edge.element;
			highlightEdges();
			evidence.show([[nodes.get(from).item, nodes.get(to).item]]);
		}
	}
}

async function render(win) {
	const st = G && G.windows.get(win);
	if (!st || !st.active) return;
	const token = ++st.token;
	const stale = () => !st.active || token !== st.token || G?.windows.get(win) !== st;
	const doc = win.document;

	syncOverlayOffset(win, st);
	const showConnections = st.tab === "connections";
	if (!showConnections) st.connectionResizeObserver?.disconnect();
	st.connections.classList.toggle("gnv-grid-hidden", !showConnections);
	if (showConnections) {
		stopBackgroundPreviews(st);
		st.itemsFiltersEl.classList.add("gnv-grid-hidden");
		st.filtersEl.classList.add("gnv-grid-hidden");
		st.itemsGrid.classList.add("gnv-grid-hidden");
		st.otherGrid.classList.add("gnv-grid-hidden");
		renderPinnedNote(win, st);
		renderTramaTabs(win, st);
		if (!st.overlay.classList.contains("gnv-visible")) fadeOverlay(win, st, true);
		return renderConnections(win, st, stale);
	}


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
	const itemsLayoutKey = st.tab === "items" ? collectionReadingSessionKey(win) || "other" : null;
	const kanban = itemsLayoutKey !== null && G.itemsLayouts[itemsLayoutKey] === "kanban";
	const visibleColumns = kanban ? G.itemsColumnOrder.filter(state =>
		state === "standalone" ? !st.hideStandaloneNotes : !st.hiddenReadingStates.includes(state)) : [];
	const visibleStates = new Set(visibleColumns);
	const query = st.tab === "items" ? cleanInlineText(st.textQueries.items).toLowerCase() : "";
	const terms = query ? query.split(/\s+/) : [];
	const filtered = filterGalleryItems(candidates, st.hiddenReadingStates, G.settings.reading.states, st.hideStandaloneNotes)
		.filter(item => (!kanban || visibleStates.has(itemsReadingColumn(item))) && matchesItemsSearch(item, terms));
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
			&& (!kanban || visibleStates.has(itemsReadingColumn(item))) && matchesItemsSearch(item, terms));
		if (related) {
			top.unshift(related);
			leadingIndex = 0;
		}
	}
	const itemsCollectionChanged = st.tab === "items" && st.itemsGridCollection !== collection;
	const itemsLayoutChanged = st.tab === "items" && st.itemsKanban !== kanban;
	if ((itemsCollectionChanged || itemsLayoutChanged) && st.itemsGridCollection !== null) {
		st.resetScroll = true;
		st.limits.items = CARD_STEP;
	}
	const { entries, counts } = getViewData(st, top);
	const itemGroups = kanban ? new Map(visibleColumns.map(state => [state, []]))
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

	st.viewCounts = counts;
	renderTramaTabs(win, st);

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
			st.finishItemMarquee?.(true);
			cancelItemEntrance(st);
			st.itemsFooterKeys.clear();
			st.itemsGrid.scrollLeft = 0;
		}
		if (itemsCollectionChanged) {
			st.itemSelectionAnchor = null;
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
	st.finishItemMarquee?.(true);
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
		updateDecorativeIcon(st);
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

	// Load the stylesheet from the current XPI so Zotero cannot reuse CSS from an earlier version.
	G.galleryStyles ??= Zotero.File.getContentsFromURL(G.rootURI + "style.css");
	const galleryStyle = h(doc, "style", { id: "gnv-style" }, G.galleryStyles);
	doc.documentElement.appendChild(galleryStyle);

	host.classList.add("gnv-host");
	const tabsEl = h(doc, "div", { id: "gnv-tabs" });
	const itemsGrid = h(doc, "div", { id: "gnv-grid-items", class: "gnv-grid" });
	const itemsFiltersEl = h(doc, "div", { id: "gnv-items-filters", class: "gnv-annot-filters gnv-grid-hidden" });
	const filtersEl = h(doc, "div", { id: "gnv-annot-filters", class: "gnv-annot-filters gnv-grid-hidden" });
	const otherGrid = h(doc, "div", { id: "gnv-grid-other", class: "gnv-grid gnv-grid-hidden" });
	const connections = h(doc, "div", { class: "gnv-connections gnv-grid-hidden" });
	const selInfoEl = h(doc, "span", { class: "gnv-sel-info" });
	const dragStyle = h(doc, "style", { id: "gnv-drag-style" }, WINDOW_CSS);
	doc.documentElement.appendChild(dragStyle);
	const pinnedNotePane = h(doc, "aside", { id: "gnv-pinned-note", class: "gnv-pinned-note", hidden: "", "aria-label": s("pinnedNote") });
	const pinnedNoteDivider = makePinnedNoteDivider(win, pinnedNotePane);
	const stack = h(doc, "div", { id: "gnv-stack" }, itemsGrid, itemsFiltersEl, filtersEl, otherGrid, connections, pinnedNotePane, pinnedNoteDivider);
	const previewOverlay = h(doc, "div", { id: "gnv-preview-overlay", class: "gnv-preview-hidden" });
	previewOverlay.style.setProperty("--gnv-preview-text-scale", G.settings.notes.previewTextSize / 100);
	const tabBar = h(doc, "div", { id: "gnv-tab-bar" }, tabsEl);
	const decorativeIcon = h(doc, "span", { class: "gnv-decorative-icon", hidden: "", "aria-hidden": "true" });
	const overlay = h(doc, "div", { id: "gnv-overlay" }, tabBar, stack, decorativeIcon, previewOverlay);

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
		decorativeIcon,
		previewOverlay,
		pinnedNotePane,
		pinnedNoteDivider,
		pinnedNoteID: savedView?.pinnedNoteID ?? null,
		pinnedNoteEditor: null,
		tabsEl,
		itemsGrid,
		filtersEl,
		itemsFiltersEl,
		connections,
		connectionNavigator: null,
		otherGrid,
		textQueries: { items: "", notes: "", annotations: "", ...savedView?.textQueries },
		noteSearchText: new WeakMap(),
		openNoteAnnotationsHTML: "",
		openNoteAnnotations: new Set(),

		button,
		galleryStyle,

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
		selectedCollectionNotes: new Set(),
		collectionNoteAnchor: null,
		noteSelection: Promise.resolve(),

		selItem: null,
		selItems: new Set(),
		itemSelectionAnchor: null,
		itemSelectionRequest: null,
		itemSelectionQueue: Promise.resolve(),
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
	st.finishAnnotationMarquee = bindCardMarquee(win, st, "annotations");
	st.finishItemMarquee = bindCardMarquee(win, st, "items");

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
		if (st.finishItemMarquee(true) || st.finishAnnotationMarquee(true)) {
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
		if (ev.button === 0 && st.active && st.tab === "connections" && isLibraryTabSelected(win)
			&& !ev.target.closest?.(".gnv-connection-viewport, .gnv-connection-evidence, .gnv-connection-collection-panel, .gnv-connection-toolbar button, .gnv-connection-toolbar select, .gnv-connection-toolbar .gnv-reading-filter, .gnv-connection-actions button")) {
			st.clearConnectionSelection?.();
		}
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
	st.connectionResizeObserver?.disconnect();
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
	st.galleryStyle.remove();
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
	const readingChanged = JSON.stringify(previous.reading) !== JSON.stringify(settings.reading);
	if (readingChanged) G.itemsColumnOrder = readItemsColumnOrder(settings.reading.states);
	if (previous.items.previewCacheMB !== settings.items.previewCacheMB) {
		queuePreviewWrite(trimDiskPreviewCache);
	}
	for (const { update } of G.readerColorLabels.values()) update();
	if (previous.navigation.filters && !settings.navigation.filters) {
		Zotero.Prefs.clear(TramaSettings.prefix + "filters");
	}
	for (const [win, st] of G.windows) {
		if (readingChanged) st.refreshReadingFilter();
		updateDecorativeIcon(st);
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
	const settings = TramaSettings.read();
	G = {
		id,
		version,
		rootURI,
		settings,
		windows: new Map(),
		galleryViewStates: new WeakMap(),
		christmasSnowWindows: new WeakSet(),
		itemsLayouts: TramaSettings.readJSON(TramaSettings.prefix + "itemsLayouts", {}),
		itemsSort: readItemSortOrder(),
		itemsColumnOrder: readItemsColumnOrder(settings.reading.states),
		readingMoves: new Set(),
		readerColorLabels: new Map(),
		readerCitations: new Map(),
		readerNoteSwitches: new WeakMap(),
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
