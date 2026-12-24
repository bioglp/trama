var TramaSettings = (() => {
	const prefix = "extensions.gallerynotes.";
	const key = prefix + "settings";
	const palette = {
		"#ffd400": ["Yellow", "Giallo"], "#ff6666": ["Red", "Rosso"],
		"#5fb236": ["Green", "Verde"], "#2ea8e5": ["Blue", "Blu"],
		"#a28ae5": ["Purple", "Viola"], "#e56eee": ["Magenta", "Magenta"],
		"#f19837": ["Orange", "Arancione"], "#aaaaaa": ["Gray", "Grigio"],
	};
	const tabs = ["items", "notes", "annotations"];
	const defaults = {
		colors: { labels: {}, order: [], customOrder: false, showKanbanLabels: true },
		items: { density: "standard", covers: true, journal: true, year: true, tags: true, notes: true, indicators: true, previewCacheMB: 256 },
		navigation: { tab: "items", notes: "last", annotations: "last", filters: false, collectionReadingSessions: false },
		reading: {
			toRead: ["#toRead", "#to-read"], unread: ["#unread"], reading: ["#reading"], read: ["#read"],
		},
		notes: { length: "auto", sources: true, previewTextSize: "100", updateOnHighlight: false },
		quickTags: {
			rating: true,
			buttons: [
				{ tag: "#toRead", color: "#e5484d" },
				{ tag: "#reading", color: "#f59e0b" },
				{ tag: "#read", color: "#22a06b" },
			],
		},
		copy: { text: true, comment: true, citation: true, page: true, color: false },
		appearance: { decorativeIcons: true },
	};
	const italian = () => String(Zotero.locale || "en").toLowerCase().startsWith("it");
	const originalLabel = color => palette[color]?.[italian() ? 1 : 0] || color;
	const readingStates = {
		toRead: ["To read", "Da leggere"], unread: ["Unread", "Non letto"],
		reading: ["Reading", "In lettura"], read: ["Read", "Letto"],
		unassigned: ["No reading status", "Senza stato di lettura"],
	};
	const readingLabel = state => readingStates[state][italian() ? 1 : 0];
	const previewTextSizes = ["80", "90", "100", "115", "130", "150"];
	const maxPreviewCacheMB = Math.floor(Number.MAX_SAFE_INTEGER / 1000000);


	function readJSON(name, fallback) {
		try {
			return JSON.parse(Zotero.Prefs.get(name)) ?? fallback;
		}
		catch (e) {
			return fallback;
		}
	}

	function read() {
		const stored = readJSON(key, {});
		const cacheMB = stored.items?.previewCacheMB;
		return {
			colors: {
				...defaults.colors, ...stored.colors,
				showKanbanLabels: stored.colors?.showKanbanLabels ?? (stored.colors?.display !== "swatch"),
			},
			items: {
				...defaults.items, ...stored.items,
				previewCacheMB: Number.isSafeInteger(cacheMB) && cacheMB >= 0 && cacheMB <= maxPreviewCacheMB
					? cacheMB : defaults.items.previewCacheMB,
			},
			navigation: { ...defaults.navigation, ...stored.navigation },
			reading: Object.fromEntries(Object.entries(defaults.reading).map(([state, tags]) => [
				state, Array.isArray(stored.reading?.[state])
					? stored.reading[state].filter(tag => typeof tag === "string" && tag.trim()).map(tag => tag.trim())
					: tags,
			])),
			notes: {
				...defaults.notes,
				length: stored.notes?.length ?? defaults.notes.length,
				sources: stored.notes?.sources ?? defaults.notes.sources,
				updateOnHighlight: stored.notes?.updateOnHighlight === true,
				previewTextSize: previewTextSizes.includes(stored.notes?.previewTextSize)
					? stored.notes.previewTextSize : defaults.notes.previewTextSize,
			},
			quickTags: { ...defaults.quickTags, ...stored.quickTags },
			copy: { ...defaults.copy, ...stored.copy },
			appearance: {
				decorativeIcons: (stored.appearance?.decorativeIcons ?? stored.appearance?.christmasTree) !== false,
			},
		};
	}

	function update(section, values) {
		const settings = read();
		settings[section] = values;
		Zotero.Prefs.set(key, JSON.stringify(settings));
	}

	function baseColors() {
		return Object.keys(palette);
	}

	function exportColorLabels() {
		const { labels } = read().colors;
		const entries = baseColors().filter(color => typeof labels[color] === "string" && labels[color].trim())
			.map(color => [color, labels[color]]);
		return JSON.stringify({ format: "trama-color-labels", version: 1, labels: Object.fromEntries(entries) }, null, 2) + "\n";
	}

	function parseColorLabels(text) {
		const data = JSON.parse(text);
		if (data?.format !== "trama-color-labels" || data.version !== 1
			|| !data.labels || typeof data.labels !== "object" || Array.isArray(data.labels)) {
			throw new Error("Invalid Trama color labels format");
		}
		const labels = {};
		for (const [color, label] of Object.entries(data.labels)) {
			if (!Object.hasOwn(palette, color) || typeof label !== "string" || !label.trim()) {
				throw new Error("Invalid Trama color label");
			}
			labels[color] = label.trim();
		}
		return labels;
	}

	function importColorLabels(labels) {
		const colors = read().colors;
		const updated = { ...colors.labels };
		for (const color of baseColors()) delete updated[color];
		update("colors", { ...colors, labels: { ...updated, ...labels } });
	}

	function orderedColors(colors, order) {
		const available = new Set(colors);
		return [...new Set([...order, ...colors])].filter(color => available.has(color));
	}

	function initialTab(settings) {
		const tab = settings.navigation.tab === "last" ? Zotero.Prefs.get(prefix + "lastTab") : settings.navigation.tab;
		return tabs.includes(tab) ? tab : "items";
	}

	function initialView(settings, tab) {
		const mode = settings.navigation[tab];
		const saved = Zotero.Prefs.get(prefix + (tab === "notes" ? "noteView" : "annView"));
		return (mode === "last" ? saved : mode) === "kanban" ? "kanban" : "grid";
	}

	return { key, prefix, tabs, defaults, italian, originalLabel, readJSON, read, update, baseColors,
		readingStates, readingLabel, previewTextSizes, maxPreviewCacheMB,
		exportColorLabels, parseColorLabels, importColorLabels, orderedColors, initialTab, initialView };
})();
