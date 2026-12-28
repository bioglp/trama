var TramaSettings = (() => {
	const prefix = "extensions.gallerynotes.";
	const key = prefix + "settings";
	const palette = {
		"#ffd400": ["Yellow", "Giallo"], "#ff6666": ["Red", "Rosso"],
		"#5fb236": ["Green", "Verde"], "#2ea8e5": ["Blue", "Blu"],
		"#a28ae5": ["Purple", "Viola"], "#e56eee": ["Magenta", "Magenta"],
		"#f19837": ["Orange", "Arancione"], "#aaaaaa": ["Gray", "Grigio"],
	};
	const tabs = ["items", "notes", "annotations", "connections"];
	const defaults = {
		colors: { labels: {}, order: [], customOrder: false, showKanbanLabels: true },
		items: { density: "standard", covers: true, journal: true, year: true, tags: true, notes: true, indicators: true, previewCacheMB: 256 },
		navigation: { tab: "items", notes: "last", annotations: "last", filters: false, collectionReadingSessions: false },
		reading: { states: [
			{ id: "unread", tags: ["#unread"], color: "#888888", quick: false },
			{ id: "toRead", tags: ["#toRead", "#to-read"], color: "#e5484d", quick: true },
			{ id: "reading", tags: ["#reading"], color: "#f59e0b", quick: true },
			{ id: "read", tags: ["#read"], color: "#22a06b", quick: true },
		] },
		notes: { length: "auto", sources: true, previewTextSize: "100", updateOnHighlight: false,
			typingSound: false, typingSoundPath: "", typingSoundFolder: "", typingSoundFiles: { key: "", space: "", enter: "" } },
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
	const readingLabel = (id, states = []) => states.find(state => state.id === id)?.label
		|| readingStates[id]?.[italian() ? 1 : 0] || id;

	function cleanReadingTags(tags) {
		return Array.isArray(tags)
			? [...new Set(tags.filter(tag => typeof tag === "string").map(tag => tag.trim()).filter(Boolean))]
			: [];
	}

	function readReading(stored, buttons) {
		if (Array.isArray(stored?.states)) {
			const seen = new Set(["unassigned", "standalone"]);
			const states = [];
			for (const state of stored.states) {
				if (typeof state?.id !== "string" || !/^[a-zA-Z0-9-]+$/.test(state.id) || seen.has(state.id)) continue;
				seen.add(state.id);
				states.push({
					id: state.id,
					label: typeof state.label === "string" ? state.label.trim() : "",
					tags: cleanReadingTags(state.tags),
					color: /^#[0-9a-f]{6}$/i.test(state.color) ? state.color : "#888888",
					quick: state.quick === true,
				});
			}
			return { states };
		}
		return { states: defaults.reading.states.map(state => {
			const tags = Array.isArray(stored?.[state.id]) ? cleanReadingTags(stored[state.id]) : [...state.tags];
			const button = buttons.find(button => tags.includes(button?.tag));
			return { ...state, tags, quick: Boolean(button), color: /^#[0-9a-f]{6}$/i.test(button?.color) ? button.color : state.color };
		}) };
	}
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

	const typingSoundKinds = ["key", "space", "enter"];
	const typingSoundVariants = names => names.filter(name => /^down\d+\.(wav|mp3)$/i.test(name));
	const isTypingSoundFile = name => typeof name === "string" && /^[^/\\]+\.(wav|mp3)$/i.test(name);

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
			reading: readReading(stored.reading, Array.isArray(stored.quickTags?.buttons)
				? stored.quickTags.buttons : defaults.quickTags.buttons),
			notes: {
				...defaults.notes,
				length: stored.notes?.length ?? defaults.notes.length,
				sources: stored.notes?.sources ?? defaults.notes.sources,
				updateOnHighlight: stored.notes?.updateOnHighlight === true,
				typingSound: stored.notes?.typingSound === true,
				typingSoundPath: typeof stored.notes?.typingSoundPath === "string" ? stored.notes.typingSoundPath : "",
				typingSoundFolder: typeof stored.notes?.typingSoundFolder === "string" ? stored.notes.typingSoundFolder : "",
				typingSoundFiles: Object.fromEntries(typingSoundKinds.map(kind => {
					const value = stored.notes?.typingSoundFiles?.[kind];
					return [kind, isTypingSoundFile(value) || (kind === "key" && value === "variants") ? value : ""];
				})),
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
		readingLabel, previewTextSizes, maxPreviewCacheMB,
		typingSoundKinds, typingSoundVariants, isTypingSoundFile,
		exportColorLabels, parseColorLabels, importColorLabels, orderedColors, initialTab, initialView };
})();
