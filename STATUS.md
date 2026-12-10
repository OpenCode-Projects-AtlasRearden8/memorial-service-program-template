# Status

## What was built

A complete, offline memorial-service program template for grieving families, church volunteers, and small funeral homes. It includes:

- `index.html`: an editable, pre-filled sample program with large type, calm defaults, and editable sections for the order of service, readings, music, photos, and acknowledgments. Cover details and section headings are editable too.
- `sample.html`: a second, print-only sample program showing a finished layout for a different service.
- `styles.css`: screen styles, responsive layout, accessible focus states, and print CSS with US Letter page rules, page-break controls, and orphan/widow protection.
- `program.js`: browser-local draft saving on edits, print, tab hide, and navigation; print and reset controls; and session-only local photo selection. Replacing one photo does not break the other selected photos.
- `assets/`: four original SVG memory illustrations, a matching favicon, and descriptive alt text.
- `README.md`: quick start, usage, editing, print checklist, funeral-home workflow, accessibility, privacy, customization, troubleshooting, and browser notes.
- `LICENSE`, `package.json`, and `test/program.test.js`.

The review pass added editable section headings, explicit editing roles and labels, a local favicon, a **View sample** link, a photo-input description, a shared-computer warning, stronger print spacing rules, broader test assertions, and a substantially expanded README.

All names, churches, addresses, and memorial funds in the samples are fictional. No network requests, analytics, API keys, or personal data are included.

## How to run it

From this folder:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/index.html` in a browser. If port 8000 is busy, use another port:

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765/index.html`. You can also open `index.html` directly, though browser draft saving may be limited on `file://` pages.

Edit by clicking the program text. Use **Add photos from this device** for up to three local images, then click **Print program**. Recommended print settings: US Letter, portrait, 100% scale, headers and footers off, background graphics on. Use **Restore sample** to clear the browser-saved draft, especially on shared computers.

## Verification results

- `npm test` passes offline: 13 tests passed, 0 failed, 0 skipped.
- `node --check program.js` passes.
- The local server returned HTTP 200 for `index.html`, `sample.html`, `styles.css`, `program.js`, `assets/favicon.svg`, and the SVG illustrations.
- Headless Chrome rendered both pages and produced US Letter PDFs. The editable program produced 4 pages and the sample program produced 4 pages.
- Headless Chrome loaded `index.html` and updated the live edit status, confirming `program.js` executed without breaking page load.
- The printed PDFs were checked for page count, page size, text order, and the final acknowledgment/footer page.
- Desktop and 390-pixel mobile screenshots were reviewed for toolbar wrapping, button labels, type scale, and cover layout.
- Tests cover required structure, editable sections and headings, editing roles and labels, unique ids and ARIA references, local link resolution, asset presence, accessible markup, absence of CDN references, print stylesheet rules, the license copyright line, and unfinished content markers.
- The README tests cover quick start, usage, print checklist, funeral-home workflow, troubleshooting, tests, credit, and license documentation.

## Known gaps

- Drafts stay in one browser profile; they do not sync between devices or browsers. Shared computers should use a private window or **Restore sample** after printing.
- Selected photos are session-only by design and are not saved after a reload.
- Uploaded photo descriptions come from the filename. Rename files descriptively for screen readers.
- There are three photo slots in the template; more photos require adding HTML blocks or replacing the sample images with a collage.
- The print layout is tuned for US Letter. A4 printing will scale or reflow.
- There is no in-browser photo cropping or image compression; very large photos may slow printing.
- Editing is plain `contenteditable`, not a word-processor toolbar.
- Visual print verification was done with headless Chrome. Other browsers may paginate slightly differently.
