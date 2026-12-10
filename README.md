# Memorial Service Program Template

A calm, offline, print-ready memorial service program for families and funeral-home volunteers who are assembling details while grieving. No account, no build step, no CDN, and no data leaves the device.

The editable page is a complete sample program for a fictional family. Click the text, replace it with your own, and print. A second finished sample shows how the same layout looks for a different service.

Built and maintained by **[Asdale Dynamics, LLC](https://dylanasdale.github.io)**.

## Why this exists

Word documents shift margins and page breaks as text is edited. Canva templates require an account, an internet connection, and an image export before printing. This template keeps the program in plain HTML and CSS, with large type, semantic headings, and dedicated print rules. It is meant for the late-night, low-energy work of assembling a service when clarity matters more than decoration.

## What is included

- `index.html` — the editable program, pre-filled with a complete sample for Eleanor M. Hart.
- `sample.html` — a finished, print-only sample for Samuel R. Ortiz.
- `styles.css` — the calm screen design, large type, responsive layout, and print stylesheet.
- `program.js` — local editing, browser-only draft saving, photo selection, and print controls.
- `assets/` — four original SVG memory illustrations with descriptive alt text.
- `test/` — offline automated checks for structure, links, assets, and print CSS.
- `LICENSE` — MIT license.

## Usage

Open a terminal in this folder and start a tiny local server:

```bash
python3 -m http.server 8000
```

Then open the editable program:

```text
http://localhost:8000/index.html
```

You can also open `index.html` directly in a browser, though some browsers limit saved drafts on `file://` pages. On Linux, macOS, or Windows:

```bash
xdg-open index.html
open index.html
start index.html
```

### Edit the program

1. Click any paragraph, heading, list, or caption to edit it.
2. Replace the sample names, dates, readings, music, and acknowledgments.
3. Use **Add photos from this device** in the Photos & Memories section to place up to three local images for this session.
4. Click **Print program**, or press `Ctrl+P` / `Cmd+P`.
5. Choose Letter paper, default margins, and turn off browser headers and footers. Turn on background graphics if your browser offers the option.
6. Save as PDF or send the print job.

Click **Restore sample** to clear the browser-saved draft and start over.

### Print settings

- Paper: US Letter, portrait.
- Margins: use the browser's default or "Default" setting; the print stylesheet already sets a 0.6-inch top/bottom and 0.7-inch side margin.
- Scale: 100%.
- Headers and footers: off.
- Background graphics: on, so the soft cover rule and ornaments print.

The cover intentionally starts a new printed page. The order of service, readings, music, photos, and acknowledgments follow on subsequent pages. If you need a shorter program, edit or remove sections in `index.html`; the print rules keep individual readings, figures, and list items from splitting across pages.

## Run the tests

Tests use only the Node.js standard library and run offline. Node.js 20 or newer is required. There are no dependencies to install.

```bash
npm test
```

The same checks can be run without npm:

```bash
node --test
```

The tests verify required files, editable sections, accessible structure, local links and assets, the absence of remote CDN references, and the presence of `@page` and `@media print` rules.

## Accessibility

- Large, high-contrast serif type with a readable measure.
- Semantic landmarks, headings, lists, figures, and blockquotes.
- A skip link, visible focus styles, and labeled editing regions.
- Descriptive alt text on every sample image.
- Screen-reader status messages for saving, restoring, and photo changes.
- Printing works even when JavaScript is disabled; only the convenience tools need it.
- Reduced-motion preferences are respected.

## Privacy

There is no analytics, no tracking, no network request, and no server-side storage. Text drafts are saved in this browser's `localStorage`. Selected photos are shown with temporary in-browser object URLs and are never uploaded. Use **Restore sample** to remove the saved draft from the browser. Because this is a local tool, you control the final file and the printout.

## Customize

- Change the color palette in the `:root` block at the top of `styles.css`.
- Adjust the base type size in the `html` rule and the print sizes inside `@media print`.
- Replace the sample SVGs in `assets/` with your own images, keeping the same filenames, or update the `src` values in the HTML.
- Add sections by copying an existing `<section class="program-section">` block and giving it a unique `id` and heading.
- To remove the editing toolbar for a final copy, use `sample.html` as a model or remove the toolbar and script from your copy.

The sample names, services, churches, and memorial funds are fictional. Replace all sample content before printing a real program.

## License and credit

Copyright (c) 2026 Asdale Dynamics, LLC.

Released under the [MIT License](LICENSE). Please keep the copyright notice and this credit with copies or substantial portions of the work.

Template design and code by **Asdale Dynamics, LLC** — plain-English AI education, books, guides, and practical local-first tools. More at [dylanasdale.github.io](https://dylanasdale.github.io).
