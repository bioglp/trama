var TramaSettingsPane = (() => {
	const strings = {
		colors: ["Annotation colors", "Colori delle annotazioni"],
		items: ["Item cards", "Schede Items"],
		navigation: ["Navigation", "Navigazione"],
		reading: ["Reading and cards", "Lettura e schede"],
		readingStates: ["Reading states", "Stati di lettura"],
		otherQuickTags: ["Other quick tags", "Altri tag rapidi"],
		readingName: ["State name", "Nome dello stato"],
		readingTag: ["Primary Zotero tag", "Tag Zotero principale"],
		readingAliases: ["Equivalent tags (separate with semicolons)", "Tag equivalenti (separati da punto e virgola)"],
		readingColor: ["State color", "Colore dello stato"],
		readingQuick: ["Show quick reading button", "Mostra il pulsante rapido di lettura"],
		readingAdd: ["Add reading state", "Aggiungi stato di lettura"],
		readingRemove: ["Remove reading state", "Rimuovi stato di lettura"],
		readingRequired: ["Enter a name and a primary tag.", "Inserisci un nome e un tag principale."],
		readingTagUsed: ["Each tag can belong to only one reading state.", "Ogni tag può appartenere a un solo stato di lettura."],
		reset: ["Restore defaults", "Ripristina predefiniti"],
		showKanbanLabels: ["Show Kanban column headers", "Mostra le intestazioni delle colonne Kanban"],
		exportLabels: ["Export color labels…", "Esporta etichette dei colori…"],
		importLabels: ["Import color labels…", "Importa etichette dei colori…"],
		exportedLabels: ["Color labels exported.", "Etichette dei colori esportate."],
		importedLabels: ["Color labels imported.", "Etichette dei colori importate."],
		replaceLabels: ["Replace your current color labels with those in this file?", "Sostituire le etichette attuali con quelle del file?"],
		invalidLabels: ["This file is not a valid Trama color label export.", "Il file non è un’esportazione valida delle etichette di Trama."],
		exportFailed: ["Could not save the color labels file.", "Impossibile salvare il file delle etichette."],
		importFailed: ["Could not open the color labels file.", "Impossibile aprire il file delle etichette."],
		up: ["Move up", "Sposta su"],
		down: ["Move down", "Sposta giù"],
		density: ["Card density", "Densità delle schede"],
		compact: ["Compact", "Compatta"],
		standard: ["Standard", "Standard"],
		spacious: ["Spacious", "Ampia"],
		covers: ["Show PDF covers", "Mostra le copertine PDF"],
		previewCacheMB: ["PDF preview disk cache (MB)", "Cache su disco delle anteprime PDF (MB)"],
		previewCacheHint: ["0 disables disk caching.", "0 disattiva la cache su disco."],
		journal: ["Show journal", "Mostra la rivista"],
		year: ["Show year", "Mostra l’anno"],
		tags: ["Show tags", "Mostra i tag"],
		notes: ["Show note counts", "Mostra il numero di note"],
		indicators: ["Show annotation colors", "Mostra i colori delle annotazioni"],
		startTab: ["Start tab", "Scheda iniziale"],
		itemsTab: ["Items", "Elementi"],
		notesTab: ["Notes", "Note"],
		annotationsTab: ["Annotations", "Annotazioni"],
		connectionsTab: ["Connections", "Connessioni"],
		noteView: ["Initial Notes view", "Vista iniziale delle note"],
		annotationView: ["Initial Annotations view", "Vista iniziale delle annotazioni"],
		last: ["Last used", "Ultima usata"],
		grid: ["Grid", "Griglia"],
		kanban: ["Kanban", "Kanban"],
		filters: ["Remember reading, note and annotation filters", "Ricorda i filtri di lettura, note e annotazioni"],
		collectionReadingSessions: ["Remember open PDFs for each collection", "Ricorda i PDF aperti per ogni collezione"],
		noteSettings: ["Notes", "Note"],
		length: ["Excerpt length", "Lunghezza dell’estratto"],
		previewTextSize: ["Preview text size (notes and annotations)", "Dimensione del testo nelle anteprime di note e annotazioni"],
		auto: ["Automatic", "Automatica"],
		short: ["Short", "Breve"],
		medium: ["Medium", "Media"],
		long: ["Long", "Lunga"],
		sources: ["Show sources on standalone notes", "Mostra le fonti nelle note autonome"],
		updateOnHighlight: ["Update the open Trama note when highlighting a PDF", "Aggiorna la nota Trama aperta quando evidenzi nel PDF"],
		typingSound: ["Play a sound while typing notes", "Suono durante la digitazione delle note"],
		typingSoundChoose: ["Choose sound folder…", "Scegli cartella dei suoni…"],
		typingSoundMissing: ["No sound folder selected", "Nessuna cartella dei suoni selezionata"],
		typingSoundInvalid: ["No WAV or MP3 sounds found in this folder.", "Nessun suono WAV o MP3 trovato nella cartella."],
		typingSoundKey: ["Regular keys", "Tasti normali"],
		typingSoundSpace: ["Space", "Spazio"],
		typingSoundEnter: ["Return", "Invio"],
		typingSoundSame: ["Same as regular keys", "Come i tasti normali"],
		typingSoundVariants: ["Taptix variations", "Varianti Taptix"],
		rating: ["Show quality rating (#Q1–#Q3)", "Mostra la valutazione di qualità (#Q1–#Q3)"],
		tagName: ["Tag name", "Nome del tag"],
		tagColor: ["Button color", "Colore del pulsante"],
		addTag: ["Add tag", "Aggiungi tag"],
		removeTag: ["Remove", "Rimuovi"],
		duplicate: ["Enter a distinct tag name.", "Inserisci un nome di tag diverso."],
		copy: ["Copy annotations as text", "Copia delle annotazioni come testo"],
		text: ["Include annotation text", "Includi il testo dell’annotazione"],
		comment: ["Include comment", "Includi il commento"],
		citation: ["Include author and year", "Includi autore e anno"],
		page: ["Include page number", "Includi il numero di pagina"],
		color: ["Include color label", "Includi l’etichetta del colore"],
		appearance: ["Appearance", "Aspetto"],
		decorativeIcons: ["Show decorative icons", "Mostra icone decorative"],
		companion: ["Companion icons", "Icone di compagnia"],
		companionNone: ["None", "Nessuna"],
		damselfly: ["Damselfly", "Damigella"],
		cat: ["Cat", "Gatto"],
		dog: ["Dog", "Cagnolino"],
		frog: ["Frog", "Rana"],
	};
	const tr = key => strings[key][TramaSettings.italian() ? 1 : 0];
	const html = (doc, tag) => doc.createElementNS("http://www.w3.org/1999/xhtml", tag);

	function button(doc, text, action) {
		const node = html(doc, "button");
		node.type = "button";
		node.textContent = text;
		node.addEventListener("click", action);
		return node;
	}

	function setting(doc, text, value, options, change) {
		if (options) {
			const row = doc.createXULElement("hbox");
			row.setAttribute("class", "trama-setting");
			row.setAttribute("align", "center");
			const label = doc.createXULElement("label");
			label.setAttribute("value", text);
			const menu = doc.createXULElement("menulist");
			menu.setAttribute("native", "true");
			menu.setAttribute("aria-label", text);
			const popup = doc.createXULElement("menupopup");
			for (const [id, title] of options) {
				const item = doc.createXULElement("menuitem");
				item.setAttribute("label", title);
				item.setAttribute("value", id);
				item.addEventListener("command", () => change(id));
				popup.append(item);
			}
			menu.append(popup);
			menu.value = value;
			row.append(label, menu);
			return row;
		}

		const label = html(doc, "label");
		label.className = "trama-setting";
		const control = html(doc, "input");
		control.type = "checkbox";
		control.checked = value;
		label.append(control, text);
		control.addEventListener("change", () => change(control.checked));
		return label;
	}

	function colorLabelTransfer(doc, redraw, message) {
		const row = html(doc, "div");
		row.className = "trama-setting-tag";
		const status = html(doc, "span");
		status.setAttribute("role", "status");
		status.textContent = message;

		async function transfer(exporting) {
			const win = doc.defaultView;
			exportButton.disabled = importButton.disabled = true;
			status.textContent = "";
			try {
				const { FilePicker } = ChromeUtils.importESModule("chrome://zotero/content/modules/filePicker.mjs");
				const picker = new FilePicker();
				const title = tr(exporting ? "exportLabels" : "importLabels");
				picker.init(win, title, exporting ? picker.modeSave : picker.modeOpen);
				picker.appendFilter("JSON", "*.json");
				if (exporting) {
					picker.defaultString = "trama-color-labels.json";
					picker.defaultExtension = "json";
				}
				const result = await picker.show();
				if (result !== picker.returnOK && !(exporting && result === picker.returnReplace)) return;

				if (exporting) {
					await IOUtils.writeUTF8(picker.file, TramaSettings.exportColorLabels());
					status.textContent = tr("exportedLabels");
					return;
				}

				const info = await IOUtils.stat(picker.file);
				if (info.size > 1024 * 1024) {
					status.textContent = tr("invalidLabels");
					return;
				}
				const text = await IOUtils.readUTF8(picker.file);
				let labels;
				try {
					labels = TramaSettings.parseColorLabels(text);
				}
				catch {
					status.textContent = tr("invalidLabels");
					return;
				}
				const current = TramaSettings.read().colors.labels;
				const wouldReplace = TramaSettings.baseColors().some(color => current[color] && current[color] !== labels[color]);
				if (wouldReplace && !Services.prompt.confirm(win, title, tr("replaceLabels"))) return;
				TramaSettings.importColorLabels(labels);
				redraw(tr("importedLabels"));
			}
			catch (error) {
				Zotero.logError(error);
				status.textContent = tr(exporting ? "exportFailed" : "importFailed");
			}
			finally {
				exportButton.disabled = importButton.disabled = false;
			}
		}

		const exportButton = button(doc, tr("exportLabels"), () => transfer(true));
		const importButton = button(doc, tr("importLabels"), () => transfer(false));
		row.append(exportButton, importButton, status);
		return row;
	}

	function drawQuickTags(doc, controls, buttons, save, redraw, readingTags) {
		const rows = html(doc, "div");
		rows.className = "trama-settings-controls";
		const validate = (input, index) => {
			const tag = input.value.trim();
			const reserved = readingTags.has(tag.toLowerCase());
			const valid = tag && !reserved && !buttons.some((entry, i) => i !== index && entry.tag.toLowerCase() === tag.toLowerCase());
			input.setCustomValidity(valid ? "" : tr(reserved ? "readingTagUsed" : "duplicate"));
			if (!valid) input.reportValidity();
			return valid ? tag : "";
		};

		for (const [index, entry] of buttons.entries()) {
			const row = html(doc, "div");
			row.className = "trama-setting-tag";
			const input = html(doc, "input");
			input.type = "text";
			input.value = entry.tag;
			input.setAttribute("aria-label", `${tr("tagName")} · ${entry.tag}`);
			input.addEventListener("input", () => input.setCustomValidity(""));
			input.addEventListener("change", () => {
				const tag = validate(input, index);
				if (!tag) {
					input.value = entry.tag;
					input.setCustomValidity("");
					return;
				}
				entry.tag = input.value = tag;
				input.setAttribute("aria-label", `${tr("tagName")} · ${tag}`);
				color.setAttribute("aria-label", `${tr("tagColor")} · ${tag}`);
				save(buttons);
			});
			const color = html(doc, "input");
			color.type = "color";
			color.value = entry.color;
			color.setAttribute("aria-label", `${tr("tagColor")} · ${entry.tag}`);
			color.addEventListener("change", () => {
				entry.color = color.value;
				save(buttons);
			});
			row.append(input, color);
			for (const [direction, offset] of [["up", -1], ["down", 1]]) {
				const next = index + offset;
				const move = button(doc, tr(direction), () => {
					[buttons[index], buttons[next]] = [buttons[next], buttons[index]];
					save(buttons);
					redraw();
					controls.querySelectorAll(".trama-setting-tag")[next]?.querySelector("input").focus();
				});
				move.disabled = next < 0 || next >= buttons.length;
				row.append(move);
			}
			row.append(button(doc, tr("removeTag"), () => {
				buttons.splice(index, 1);
				save(buttons);
				redraw();
				controls.querySelector(".trama-setting-add-tag input")?.focus();
			}));
			rows.append(row);
		}
		const addRow = html(doc, "div");
		addRow.className = "trama-setting-tag trama-setting-add-tag";
		const input = html(doc, "input");
		input.type = "text";
		input.placeholder = tr("tagName");
		input.setAttribute("aria-label", tr("tagName"));
		input.addEventListener("input", () => input.setCustomValidity(""));
		const add = button(doc, tr("addTag"), () => {
			const tag = validate(input, -1);
			if (!tag) return;
			buttons.push({ tag, color: "#5b7cba" });
			save(buttons);
			redraw();
			controls.querySelector(".trama-setting-add-tag input")?.focus();
		});
		input.addEventListener("keydown", event => {
			if (event.key !== "Enter") return;
			event.preventDefault();
			add.click();
		});
		addRow.append(input, add);
		controls.append(rows, addRow);
	}

	function drawReadingStates(doc, controls, states, save, redraw) {
		const field = (row, label, value, type = "text") => {
			const wrapper = html(doc, "label");
			const input = html(doc, "input");
			input.type = type;
			if (type === "checkbox") input.checked = value;
			else input.value = value;
			input.addEventListener("input", () => input.setCustomValidity(""));
			wrapper.append(tr(label), input);
			row.append(wrapper);
			return input;
		};
		const checkTags = (input, tags, id) => {
			const otherTags = new Set(states.filter(state => state.id !== id).flatMap(state => state.tags)
				.map(tag => tag.toLowerCase()));
			const valid = !tags.some(tag => otherTags.has(tag.toLowerCase()));
			input.setCustomValidity(valid ? "" : tr("readingTagUsed"));
			if (!valid) input.reportValidity();
			return valid;
		};
		const rows = html(doc, "div");
		rows.className = "trama-reading-states";
		for (const state of states) {
			const details = html(doc, "details");
			const summary = html(doc, "summary");
			const swatch = html(doc, "span");
			swatch.className = "trama-setting-swatch";
			swatch.setAttribute("aria-hidden", "true");
			const title = html(doc, "span");
			const tagLabel = html(doc, "code");
			const refreshSummary = () => {
				swatch.style.backgroundColor = state.color;
				title.textContent = TramaSettings.readingLabel(state.id, states);
				tagLabel.textContent = state.tags[0] || "";
				tagLabel.hidden = !state.tags[0];
			};
			summary.append(swatch, title, tagLabel);
			refreshSummary();
			const row = html(doc, "div");
			row.className = "trama-reading-fields";
			const name = field(row, "readingName", TramaSettings.readingLabel(state.id, states));
			const primary = field(row, "readingTag", state.tags[0] || "");
			const aliases = field(row, "readingAliases", state.tags.slice(1).join("; "));
			const color = field(row, "readingColor", state.color, "color");
			const quick = field(row, "readingQuick", state.quick, "checkbox");
			const commit = event => {
				const label = name.value.trim();
				const tag = primary.value.trim();
				const equivalents = [...new Set(aliases.value.split(";").map(tag => tag.trim()).filter(Boolean))]
					.filter(alias => alias !== tag);
				if (!label || (!tag && equivalents.length)) {
					const invalid = label ? primary : name;
					invalid.setCustomValidity(tr("readingRequired"));
					invalid.reportValidity();
					return;
				}
				const tags = tag ? [tag, ...equivalents] : [];
				if (!checkTags(event.target, tags, state.id)) return;
				primary.value = tag;
				aliases.value = equivalents.join("; ");
				const updated = { id: state.id, label, tags, color: color.value, quick: quick.checked };
				Object.assign(state, updated);
				refreshSummary();
				save(states);
			};
			for (const input of [name, primary, aliases, color, quick]) input.addEventListener("change", commit);
			row.append(button(doc, tr("readingRemove"), () => {
				save(states.filter(entry => entry.id !== state.id));
				redraw();
			}));
			details.append(summary, row);
			rows.append(details);
		}
		const addState = html(doc, "details");
		const addSummary = html(doc, "summary");
		addSummary.textContent = tr("readingAdd");
		const addRow = html(doc, "div");
		addRow.className = "trama-reading-fields";
		const name = field(addRow, "readingName", "");
		const primary = field(addRow, "readingTag", "");
		const add = button(doc, tr("readingAdd"), () => {
			const label = name.value.trim();
			const tag = primary.value.trim();
			if (!label || !tag) {
				const invalid = label ? primary : name;
				invalid.setCustomValidity(tr("readingRequired"));
				invalid.reportValidity();
				return;
			}
			if (!checkTags(primary, [tag])) return;
			save([...states, { id: "state-" + Zotero.Utilities.randomString(12), label, tags: [tag], color: "#5b7cba", quick: true }]);
			redraw();
		});
		addRow.append(add);
		addState.append(addSummary, addRow);
		controls.append(rows, addState);
	}

	function drawReadingAndCards(doc, controls, states, saveStates, redraw) {
		const statesHeading = html(doc, "h3");
		statesHeading.textContent = tr("readingStates");
		const quickHeading = html(doc, "h3");
		quickHeading.textContent = tr("otherQuickTags");
		const quickControls = html(doc, "div");
		quickControls.className = "trama-settings-controls";
		const drawGenericTags = () => {
			quickControls.replaceChildren();
			const readingTags = new Set(TramaSettings.read().reading.states.flatMap(state => state.tags)
				.map(tag => tag.toLowerCase()));
			const prefs = TramaSettings.read().quickTags;
			const isReading = entry => readingTags.has(entry.tag.toLowerCase());
			drawQuickTags(doc, quickControls, prefs.buttons.filter(entry => !isReading(entry)).map(entry => ({ ...entry })),
				buttons => {
					const current = TramaSettings.read().quickTags;
					TramaSettings.update("quickTags", { ...current, buttons: [...current.buttons.filter(isReading), ...buttons] });
				}, drawGenericTags, readingTags);
		};
		controls.append(statesHeading);
		drawReadingStates(doc, controls, states, entries => {
			saveStates(entries);
			drawGenericTags();
		}, redraw);
		drawGenericTags();
		controls.append(quickHeading, quickControls, setting(doc, tr("rating"),
			TramaSettings.read().quickTags.rating, null, value => {
				TramaSettings.update("quickTags", { ...TramaSettings.read().quickTags, rating: value });
			}));
	}

	function typingSoundControls(doc, prefs) {
		const controls = html(doc, "div");
		controls.className = "trama-settings-controls";
		const row = html(doc, "div");
		row.className = "trama-setting-tag";
		const status = html(doc, "span");
		status.setAttribute("role", "status");
		const menus = html(doc, "div");
		menus.className = "trama-settings-controls";
		const listSounds = async folder => (await IOUtils.getChildren(folder))
			.map(path => PathUtils.filename(path)).filter(TramaSettings.isTypingSoundFile)
			.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
		const show = (folder, names, files) => {
			status.textContent = PathUtils.filename(folder);
			const labels = { key: "typingSoundKey", space: "typingSoundSpace", enter: "typingSoundEnter" };
			const choices = names.map(name => [name, name]);
			menus.replaceChildren(...TramaSettings.typingSoundKinds.map(kind => {
				const options = kind === "key"
					? (TramaSettings.typingSoundVariants(names).length > 1
						? [["variants", tr("typingSoundVariants")], ...choices] : choices)
					: [["", tr("typingSoundSame")], ...choices];
				return setting(doc, tr(labels[kind]), files[kind], options, value => {
					const notes = TramaSettings.read().notes;
					if (notes.typingSoundFolder !== folder) return;
					TramaSettings.update("notes", { ...notes, typingSoundFiles: { ...notes.typingSoundFiles, [kind]: value } });
				});
			}));
		};
		status.textContent = prefs.typingSoundFolder ? PathUtils.filename(prefs.typingSoundFolder)
			: prefs.typingSoundPath ? PathUtils.filename(prefs.typingSoundPath) : tr("typingSoundMissing");
		const choose = button(doc, tr("typingSoundChoose"), async () => {
			choose.disabled = true;
			try {
				const { FilePicker } = ChromeUtils.importESModule("chrome://zotero/content/modules/filePicker.mjs");
				const picker = new FilePicker();
				picker.init(doc.defaultView, tr("typingSoundChoose"), picker.modeGetFolder);
				const notes = TramaSettings.read().notes;
				const directory = notes.typingSoundFolder || (notes.typingSoundPath && PathUtils.parent(notes.typingSoundPath));
				if (directory && await IOUtils.exists(directory)) picker.displayDirectory = directory;
				if (await picker.show() !== picker.returnOK) return;
				const folder = picker.file;
				const names = await listSounds(folder);
				if (!names.length) {
					status.textContent = tr("typingSoundInvalid");
					return;
				}
				const current = TramaSettings.read().notes;
				const files = {
					key: names.find(name => /^down1\.(wav|mp3)$/i.test(name)) ?? names[0],
					space: names.find(name => /^down_space\.(wav|mp3)$/i.test(name)) ?? "",
					enter: names.find(name => /^down_enter\.(wav|mp3)$/i.test(name)) ?? "",
				};
				if (current.typingSoundFolder === folder) {
					for (const kind of TramaSettings.typingSoundKinds) {
						const previous = current.typingSoundFiles[kind];
						if (names.includes(previous) || (!previous && kind !== "key")
							|| (previous === "variants" && TramaSettings.typingSoundVariants(names).length > 1)) files[kind] = previous;
					}
				}
				else if (current.typingSoundPath && PathUtils.parent(current.typingSoundPath) === folder) {
					const previous = PathUtils.filename(current.typingSoundPath);
					if (names.includes(previous)) files.key = previous;
				}
				TramaSettings.update("notes", { ...current, typingSoundFolder: folder, typingSoundFiles: files });
				show(folder, names, files);
			}
			catch (error) {
				Zotero.logError(error);
				status.textContent = tr("typingSoundInvalid");
			}
			finally { choose.disabled = false; }
		});
		row.append(choose, status);
		controls.append(row, menus);
		if (prefs.typingSoundFolder) {
			listSounds(prefs.typingSoundFolder).then(names => {
				if (TramaSettings.read().notes.typingSoundFolder !== prefs.typingSoundFolder) return;
				if (names.length) show(prefs.typingSoundFolder, names, TramaSettings.read().notes.typingSoundFiles);
				else status.textContent = tr("typingSoundInvalid");
			}).catch(() => { status.textContent = tr("typingSoundInvalid"); });
		}
		return controls;
	}

	function init(group, section) {
		const doc = group.ownerDocument;
		const title = section === "notes" ? "noteSettings" : section;
		group.querySelector("h2").textContent = tr(title);
		const controls = group.querySelector(".trama-settings-controls");
		const save = (key, value) => {
			TramaSettings.update(section, { ...TramaSettings.read()[section], [key]: value });
		};
		const choices = (...keys) => keys.map(key => [key, tr(key)]);
		const add = (name, value, options = null, title = name) => controls.append(
			setting(doc, tr(title), value, options, change => save(name, change))
		);
		const draw = (message = "") => {
			controls.replaceChildren();
			const prefs = TramaSettings.read()[section];
			if (section === "colors") {
				add("showKanbanLabels", prefs.showKanbanLabels);
				const colors = TramaSettings.orderedColors(
					TramaSettings.baseColors(), prefs.order
				);
				for (const color of colors) {
					const row = html(doc, "div");
					row.className = "trama-setting-color";
					const label = html(doc, "label");
					const swatch = html(doc, "span");
					swatch.className = "trama-setting-swatch";
					swatch.style.backgroundColor = color;
					const original = TramaSettings.originalLabel(color);
					const input = html(doc, "input");
					input.type = "text";
					input.value = prefs.labels[color] || "";
					input.placeholder = original;
					input.addEventListener("change", () => {
						const labels = { ...TramaSettings.read().colors.labels };
						const value = input.value.trim();
						if (value) labels[color] = value;
						else delete labels[color];
						input.value = value;
						save("labels", labels);
					});
					label.append(swatch, original, input);
					row.append(label);
					controls.append(row);
				}
				controls.append(colorLabelTransfer(doc, draw, message));
			}
			else if (section === "items") {
				add("density", prefs.density, choices("compact", "standard", "spacious"));
				for (const key of ["covers", "journal", "year", "tags", "notes", "indicators"]) add(key, prefs[key]);
				const label = html(doc, "label");
				label.className = "trama-setting";
				const input = html(doc, "input");
				input.type = "number";
				input.className = "trama-preview-cache-size";
				input.min = "0";
				input.max = String(TramaSettings.maxPreviewCacheMB);
				input.step = "1";
				input.required = true;
				input.value = prefs.previewCacheMB;
				input.setAttribute("aria-label", tr("previewCacheMB"));
				input.addEventListener("change", () => {
					if (input.validity.valid && Number.isSafeInteger(input.valueAsNumber)) {
						save("previewCacheMB", input.valueAsNumber);
					}
					else input.value = TramaSettings.read().items.previewCacheMB;
				});
				label.append(tr("previewCacheMB"), input, tr("previewCacheHint"));
				controls.append(label);
			}
			else if (section === "navigation") {
				add("tab", prefs.tab, [...TramaSettings.tabs.map(tab => [tab, tr(tab + "Tab")]), ["last", tr("last")]], "startTab");
				add("notes", prefs.notes, choices("grid", "kanban", "last"), "noteView");
				add("annotations", prefs.annotations, choices("grid", "kanban", "last"), "annotationView");
				add("filters", prefs.filters);
				add("collectionReadingSessions", prefs.collectionReadingSessions);
			}
			else if (section === "reading") {
				drawReadingAndCards(doc, controls, prefs.states, states => save("states", states), draw);
			}
			else if (section === "notes") {
				add("length", prefs.length, choices("auto", "short", "medium", "long"));
				add("previewTextSize", prefs.previewTextSize,
					TramaSettings.previewTextSizes.map(size => [size, `${size}%`]));
				add("sources", prefs.sources);
				add("updateOnHighlight", prefs.updateOnHighlight);
				add("typingSound", prefs.typingSound);
				controls.append(typingSoundControls(doc, prefs));
			}
			else if (section === "copy") {
				for (const key of ["text", "comment", "citation", "page", "color"]) add(key, prefs[key]);
			}
			else if (section === "appearance") {
				add("decorativeIcons", prefs.decorativeIcons);
				add("companion", prefs.companion, [
					["none", tr("companionNone")],
					...choices(...TramaSettings.companions),
				]);
				const preview = html(doc, "div");
				preview.className = "trama-companion-preview";
				for (const choice of TramaSettings.companions) {
					const sample = html(doc, "div");
					sample.dataset.choice = choice;
					sample.append(TramaSettings.companionIcon(doc, choice), tr(choice));
					preview.append(sample);
				}
				controls.append(preview);
				return;
			}
			const reset = button(doc, tr("reset"), () => {
				TramaSettings.update(section, TramaSettings.defaults[section]);
				if (section === "reading") TramaSettings.update("quickTags", TramaSettings.defaults.quickTags);
				draw();
				controls.lastElementChild.focus();
			});
			reset.setAttribute("aria-label", `${tr("reset")} · ${tr(title)}`);
			controls.append(reset);
		};
		draw();
		if (section === "colors") group.addEventListener("showing", () => draw());
	}

	return { init };
})();
