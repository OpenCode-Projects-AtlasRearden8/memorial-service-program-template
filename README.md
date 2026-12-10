# Memorial Service Program Template

A calm, offline, print-ready memorial service program for families and funeral-home volunteers who are assembling details while grieving. No account, no build step, no CDN, and no data leaves the device.

The editable page is a complete sample program for a fictional family. Click the text, replace it with your own, and print. A second finished sample shows how the same layout looks for a different service.

Built and maintained by **[Asdale Dynamics, LLC](https://dylanasdale.github.io)**.

## Quick start

1. Keep this whole folder together. The HTML, CSS, JavaScript, and local illustrations all work as a unit.
2. Start a small local server from this folder:

   ```bash
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000/index.html` in a modern browser.
4. Click the cover, section headings, lists, readings, captions, and acknowledgments to edit them.
5. Click **Print program** and check the print preview before making copies.

There is nothing to install for the template itself. Node.js is only needed if you want to run the automated tests.

## Why this exists

Word documents shift margins and page breaks as text is edited. Canva templates require an account, an internet connection, and an image export before printing. This template keeps the program in plain HTML and CSS, with large type, semantic headings, and dedicated print rules. It is meant for the late-night, low-energy work of assembling a service when clarity matters more than decoration.

## What is included

| File | Purpose |
| --- | --- |
| `index.html` | The editable program, pre-filled with a complete sample for Eleanor M. Hart. |
| `sample.html` | A finished, print-only sample for Samuel R. Ortiz. |
| `styles.css` | The calm screen design, large type, responsive layout, and US Letter print stylesheet. |
| `program.js` | Local editing, browser-only draft saving, photo selection, and print controls. |
| `assets/` | Four original SVG memory illustrations, a favicon, and descriptive alt text. |
| `test/` | Offline automated checks for structure, links, assets, accessibility basics, and print CSS. |
| `README.md` | Setup, editing, printing, accessibility, privacy, and troubleshooting notes. |
| `LICENSE` | The MIT license. |

## Usage

Open a terminal in this folder and start a tiny local server:

```bash
python3 -m http.server 8000
```

Then open the editable program:

```text
http://localhost:8000/index.html
```

If Python is installed as `python` instead of `python3`, use:

```bash
python -m http.server 8000
```

You can also open `index.html` directly in a browser, though some browsers limit saved drafts on `file://` pages:

```bash
# Linux
xdg-open index.html

# macOS
open index.html

# Windows
start index.html
```

Use the local server when you want draft saving and photo selection to behave consistently. The program still prints if JavaScript is unavailable.

### Edit the program

1. Click the cover, section headings, the content inside each program section, and photo captions to edit them.
2. Replace the sample names, dates, readings, music, and acknowledgments. Use **View sample** in the toolbar to compare against the finished print-only example.
3. Use **Add photos from this device** in the Photos & Memories section to place up to three local images for this session.
4. Click **Print program**, or press `Ctrl+P` / `Cmd+P`.
5. Choose Letter paper, default margins, and turn off browser headers and footers. Turn on background graphics if your browser offers the option.
6. Save as PDF or send the print job.

Click **Restore sample** to clear the browser-saved draft and start over. This also removes saved family text from that browser profile, which matters on shared funeral-home computers.

### Before you print

- [ ] The full name, life dates, service date, time, and location are correct.
- [ ] The order of service matches the officiant's plan and the readers and musicians know their parts.
- [ ] Reading names, translations, and text are correct.
- [ ] Music titles, composers, and performers are spelled correctly.
- [ ] Photos are added for this session, and captions are accurate.
- [ ] Acknowledgments name the people, church, funeral home, and volunteers you want to thank.
- [ ] The print preview has no stranded headings or broken reading blocks.
- [ ] Browser headers, footers, and page numbers are off.
- [ ] On a shared computer, **Restore sample** has been clicked after printing.

### Print settings

- Paper: US Letter, portrait.
- Margins: use the browser's default or "Default" setting; the print stylesheet already sets a 0.6-inch top/bottom and 0.7-inch side margin.
- Scale: 100%.
- Headers and footers: off.
- Background graphics: on, so the soft cover rule and ornaments print.

The cover intentionally starts a new printed page. The order of service, readings, music, photos, and acknowledgments follow on subsequent pages. If you need a shorter program, edit or remove sections in `index.html`; the print rules keep individual readings, figures, and list items from splitting across pages.

### For funeral-home volunteers

- Keep a clean master copy of the folder. Copy it per family so one service's edits do not become the next service's starting point.
- Use a private browser window if the computer is shared, then close it when finished.
- Print one proof before running multiple copies. Check the cover, page order, photo crop, and the final acknowledgment page.
- Collect only the details the program needs. A memorial program does not need a cause of death, a home address, or other sensitive family information.
- Store completed PDFs according to your funeral home's privacy policy and retention schedule.

## Run the tests

Tests use only the Node.js standard library and run offline. Node.js 20 or newer is required. There are no dependencies to install.

```bash
npm test
```

The same checks can be run without npm:

```bash
node --test
```

The tests verify required files, editable sections, accessible structure, local links and assets, the absence of remote CDN references, the presence of `@page` and `@media print` rules, and the exact license copyright line.

## Accessibility

- Large, high-contrast serif type with a readable measure.
- Semantic landmarks, headings, lists, figures, and blockquotes.
- A skip link, visible focus styles, and labeled editing regions.
- Descriptive alt text on every sample image.
- Screen-reader status messages for saving, restoring, and photo changes.
- Printing works even when JavaScript is disabled; only the convenience tools need it.
- Reduced-motion preferences are respected.
- Editable section headings keep their heading structure.

When you add your own photos, the filename becomes the image description for screen readers. Rename files descriptively before choosing them, such as `grandpa-fishing-at-lake.jpg` instead of `IMG_2043.jpg`.

## Privacy

There is no analytics, no tracking, no network request, and no server-side storage. Text drafts are saved in this browser's `localStorage`. Selected photos are shown with temporary in-browser object URLs and are never uploaded. Use **Restore sample** to remove the saved draft from the browser. Because this is a local tool, you control the final file and the printout.

On a shared computer, clear the draft before stepping away. A private browser window, or the **Restore sample** button followed by closing the tab, is the safest simple workflow.

## Customize

- Change the color palette in the `:root` block at the top of `styles.css`.
- Adjust the base type size in the `html` rule and the print sizes inside `@media print`.
- Replace the sample SVGs in `assets/` with your own images, keeping the same filenames, or update the `src` values in the HTML. Update the `alt` text at the same time.
- Add sections by copying an existing `<section class="program-section">` block and giving it a unique `id` and heading.
- To remove the editing toolbar for a final copy, use `sample.html` as a model or remove the toolbar and script from your copy.
- To print a one-page program, remove `break-after: page` from the `.cover` rule inside `@media print`.

The sample names, services, churches, and memorial funds are fictional. Replace all sample content before printing a real program.

## Troubleshooting

**The local server says the port is already in use.** Choose another port:

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765/index.html`.

**My edits do not come back after a refresh.** Some browsers restrict storage on `file://` pages. Use the local server command above. If storage is still blocked, the page displays a status message, and your edits will still print.

**My photos disappeared after a refresh.** Photos are session-only by design and are never uploaded. Add them again before printing. For a permanent copy, replace the images in the HTML or `assets/` folder.

**A photo is cropped awkwardly.** The print layout crops photos to a consistent frame. Choose a different image, or adjust the print `object-fit` and `max-height` rules in `styles.css`.

**There is an extra blank or cover page.** The cover is designed to start a new page. To make a shorter program, remove `break-after: page` from the `.cover` rule inside `@media print`.

**A heading is stranded at the bottom of a page.** Browsers paginate differently. Open the print preview, shorten nearby text, or add a small amount of content to move the heading. The stylesheet already avoids breaking inside readings, figures, and list items.

**The printed colors look washed out.** Turn on background graphics in the print dialog. The gold ornament and soft rules rely on print color settings.

**The type looks different on another computer.** The template uses common local serif fonts rather than downloading a web font. That keeps it offline, but the exact letter shapes can vary by operating system.

**I need more than three photos.** Add another `<figure>` block in `index.html` and another local image, or replace the three sample SVGs with a collage. Keep the `alt` text accurate.

**I need A4 paper.** The layout is tuned for US Letter. Choose A4 and "Fit to page" in the print dialog, then check every page in the preview before printing.

## Browser support

The template is designed for current versions of Chrome, Edge, Firefox, and Safari. Printing and `contenteditable` behavior can vary slightly between browsers, so always check the print preview. Internet Explorer is not supported.

The print output has been verified with headless Chrome. The automated tests do not depend on a browser.

## License and credit

Copyright (c) 2026 Asdale Dynamics, LLC.

Released under the [MIT License](LICENSE). Please keep the copyright notice and this credit with copies or substantial portions of the work.

Template design and code by **Asdale Dynamics, LLC** — plain-English AI education, books, guides, and practical local-first tools. More at [dylanasdale.github.io](https://dylanasdale.github.io).
