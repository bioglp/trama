var TramaSettingsPane = (() => {
	const strings = {
		colors: ["Annotation colors", "Colori delle annotazioni"],
		items: ["Item cards", "Schede Items"],
		navigation: ["Navigation", "Navigazione"],
		reading: ["Reading status", "Stati di lettura"],
		readingHint: ["Separate equivalent Zotero tags with semicolons. Include # when present.", "Separa i tag equivalenti con un punto e virgola. Includi # quando presente."],
		reset: ["Restore defaults", "Ripristina predefiniti"],
		columns: ["Custom Kanban column order", "Ordine personalizzato delle colonne Kanban"],
		display: ["Kanban color labels", "Etichette dei colori nel Kanban"],
		exportLabels: ["Export color labels…", "Esporta etichette dei colori…"],
		importLabels: ["Import color labels…", "Importa etichette dei colori…"],
		exportedLabels: ["Color labels exported.", "Etichette dei colori esportate."],
		importedLabels: ["Color labels imported.", "Etichette dei colori importate."],
		replaceLabels: ["Replace your current color labels with those in this file?", "Sostituire le etichette attuali con quelle del file?"],
		invalidLabels: ["This file is not a valid Trama color label export.", "Il file non è un’esportazione valida delle etichette di Trama."],
		exportFailed: ["Could not save the color labels file.", "Impossibile salvare il file delle etichette."],
		importFailed: ["Could not open the color labels file.", "Impossibile aprire il file delle etichette."],
		both: ["Swatch and name", "Campione e nome"],
		swatch: ["Swatch only", "Solo campione"],
		name: ["Name only", "Solo nome"],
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
		quickTags: ["Quick tags and rating", "Tag rapidi e valutazione"],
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

	function drawQuickTags(doc, controls, buttons, save, redraw) {
		const rows = html(doc, "div");
		rows.className = "trama-settings-controls";
		const validate = (input, index) => {
			const tag = input.value.trim();
			const valid = tag && !buttons.some((entry, i) => i !== index && entry.tag.toLowerCase() === tag.toLowerCase());
			input.setCustomValidity(valid ? "" : tr("duplicate"));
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
				controls.append(setting(doc, tr("columns"), prefs.customOrder, null, value => {
					save("customOrder", value);
					draw();
				}));
				add("display", prefs.display, choices("both", "swatch", "name"));
				const colors = TramaSettings.orderedColors(
					TramaSettings.baseColors(), prefs.order
				);
				for (const [index, color] of colors.entries()) {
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
					if (prefs.customOrder) {
						for (const [direction, offset] of [["up", -1], ["down", 1]]) {
							const next = index + offset;
							const move = button(doc, tr(direction), () => {
								[colors[index], colors[next]] = [colors[next], colors[index]];
								save("order", colors);
								draw();
								const movedRow = controls.querySelectorAll(".trama-setting-color")[next];
								(movedRow.querySelector(`button[data-direction="${direction}"]:not(:disabled)`)
									|| movedRow.querySelector("button:not(:disabled)"))?.focus();
							});
							move.dataset.direction = direction;
							move.disabled = next < 0 || next >= colors.length;
							move.setAttribute("aria-label", `${tr(direction)} · ${original}`);
							row.append(move);
						}
					}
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
				const hint = html(doc, "div");
				hint.textContent = tr("readingHint");
				controls.append(hint);
				const fields = html(doc, "div");
				fields.className = "trama-reading-fields";
				for (const [state, tags] of Object.entries(prefs)) {
					const label = html(doc, "label");
					const input = html(doc, "input");
					input.type = "text";
					input.value = tags.join("; ");
					input.addEventListener("change", () => {
						const tags = [...new Set(input.value.split(";").map(tag => tag.trim()).filter(Boolean))];
						input.value = tags.join("; ");
						save(state, tags);
					});
					label.append(TramaSettings.readingLabel(state), input);
					fields.append(label);
				}
				controls.append(fields);
			}
			else if (section === "notes") {
				add("length", prefs.length, choices("auto", "short", "medium", "long"));
				add("previewTextSize", prefs.previewTextSize,
					TramaSettings.previewTextSizes.map(size => [size, `${size}%`]));
				add("sources", prefs.sources);
				add("updateOnHighlight", prefs.updateOnHighlight);
			}
			else if (section === "quickTags") {
				add("rating", prefs.rating);
				drawQuickTags(doc, controls, prefs.buttons.map(entry => ({ ...entry })), buttons => save("buttons", buttons), draw);
			}
			else if (section === "copy") {
				for (const key of ["text", "comment", "citation", "page", "color"]) add(key, prefs[key]);
			}
			const reset = button(doc, tr("reset"), () => {
				TramaSettings.update(section, TramaSettings.defaults[section]);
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
