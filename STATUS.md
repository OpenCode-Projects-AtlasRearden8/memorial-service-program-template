# Status

## What was built

A complete, offline memorial-service program template for grieving families, church volunteers, and small funeral homes. It includes:

- `index.html`: an editable, pre-filled sample program with large type, calm defaults, and sections for the order of service, readings, music, photos, and acknowledgments.
- `sample.html`: a second, print-only sample program showing a finished layout for a different service.
- `styles.css`: screen styles, responsive layout, accessible focus states, and print CSS with US Letter page rules and page-break controls.
- `program.js`: browser-local draft saving, print and reset controls, and session-only local photo selection.
- `assets/`: four original SVG memory illustrations with descriptive alt text.
- `README.md`, `LICENSE`, `package.json`, and `test/program.test.js`.

All names, churches, addresses, and memorial funds in the samples are fictional. No network requests, analytics, API keys, or personal data are included.

## How to run it

From this folder:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/index.html` in a browser. You can also open `index.html` directly, though browser draft saving may be limited on `file://` pages.

Edit by clicking any text. Use **Add photos from this device** for up to three local images, then click **Print program**. Recommended print settings: US Letter, portrait, 100% scale, headers and footers off, background graphics on.

## Verification results

- `npm test` passes offline: 12 tests passed, 0 failed, 0 skipped.
- `node --check program.js` passes.
- The local server returned HTTP 200 for `index.html`, `sample.html`, `styles.css`, `program.js`, and the SVG assets.
- Headless Chrome rendered both pages and produced US Letter PDFs. The editable program produced 4 pages and the sample program produced 4 pages.
- The printed PDFs were checked page by page; the cover, order of service, readings, music, photos, acknowledgments, and footer all render in the intended order.
- Tests cover required structure, editable sections, local link resolution, asset presence, accessible markup, absence of CDN references, print stylesheet rules, the license copyright line, and unfinished content markers.

## Known gaps

- Drafts stay in one browser profile; they do not sync between devices or browsers.
- Selected photos are session-only by design and are not saved after a reload.
- The print layout is tuned for US Letter. A4 printing will scale or reflow.
- There is no in-browser photo cropping or image compression; very large photos may slow printing.
- Editing is plain `contenteditable`, not a word-processor toolbar.
- Visual print verification was done with headless Chrome. Other browsers may paginate slightly differently.
