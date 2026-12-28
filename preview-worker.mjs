import { getDocument, PDFWorker } from "resource://zotero/reader/pdf/build/pdf.mjs";

const assets = "resource://zotero/reader/pdf/web/";
const port = new Worker("resource://zotero/reader/pdf/build/pdf.worker.mjs", { type: "module" });
const worker = new PDFWorker({ port, verbosity: 0 });
let cancelCurrent;

document.defaultView.tramaPreviewWorker = {
	async render(bytes) {
		const task = getDocument({
			data: bytes,
			worker,
			isEvalSupported: false,
			verbosity: 0,
			cMapUrl: assets + "cmaps/",
			cMapPacked: true,
			standardFontDataUrl: assets + "standard_fonts/",
			wasmUrl: assets + "wasm/",
		});
		let disposal;
		const cancel = () => { disposal ??= task.destroy().catch(() => {}); };
		cancelCurrent = cancel;
		try {
			const pdf = await task.promise;
			const page = await pdf.getPage(1);
			const natural = page.getViewport({ scale: 1 });
			const viewport = page.getViewport({ scale: 480 / Math.max(natural.width, natural.height) });
			const canvas = document.createElement("canvas");
			canvas.width = Math.max(1, Math.round(viewport.width));
			canvas.height = Math.max(1, Math.round(viewport.height));
			await page.render({ canvas, canvasContext: canvas.getContext("2d"), viewport, background: "white" }).promise;
			return { src: canvas.toDataURL("image/jpeg", 0.82), ratio: natural.width / natural.height, pageCount: pdf.numPages };
		}
		finally {
			if (cancelCurrent === cancel) cancelCurrent = null;
			cancel();
			await disposal;
		}
	},
	cancel() {
		cancelCurrent?.();
	},
	close() {
		cancelCurrent?.();
		worker.destroy();
		port.terminate();
	},
};
