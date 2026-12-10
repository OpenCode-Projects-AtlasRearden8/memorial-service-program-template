const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

function read(file) {
  return fs.readFileSync(path.join(root, file), "utf8");
}

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function section(html, id) {
  const pattern = new RegExp(
    `<section[^>]*id="${id}"[^>]*>[\\s\\S]*?<\\/section>`,
    "i"
  );
  const match = html.match(pattern);
  return match ? match[0] : "";
}

function ids(html) {
  return Array.from(html.matchAll(/\bid="([^"]+)"/g), (match) => match[1]);
}

function attributeValues(html, attribute) {
  const pattern = new RegExp(`\\b${attribute}="([^"]*)"`, "gi");
  return Array.from(html.matchAll(pattern), (match) => match[1]);
}

function localHtmlReferences(html) {
  return [...attributeValues(html, "href"), ...attributeValues(html, "src")]
    .filter((value) => value && !value.startsWith("#"))
    .filter((value) => !/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(value))
    .map((value) => value.split(/[?#]/)[0])
    .filter(Boolean);
}

function walk(directory) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules") {
      continue;
    }

    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...walk(fullPath));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

const requiredSections = [
  "order-of-service",
  "readings",
  "music",
  "photos",
  "acknowledgments"
];

test("required project files exist", () => {
  const files = [
    "index.html",
    "sample.html",
    "styles.css",
    "program.js",
    "README.md",
    "LICENSE",
    "package.json",
    "idea.md",
    "assets/garden-memory.svg",
    "assets/lake-memory.svg",
    "assets/books-memory.svg",
    "assets/workshop-memory.svg",
    "assets/favicon.svg",
    "test/program.test.js"
  ];

  for (const file of files) {
    assert.ok(exists(file), `${file} should exist`);
  }
});

test("idea gate records a concrete build decision", () => {
  const idea = read("idea.md");
  assert.match(idea, /^Problem: .{40,}/m);
  assert.match(idea, /^Who: .{15,}/m);
  assert.match(idea, /^Today: .{30,}/m);
  assert.match(idea, /^Alternatives: .{30,}/m);
  assert.match(idea, /^Why this wins: .{30,}/m);
  assert.match(idea, /^VERDICT: BUILD$/m);
});

test("index is an editable program with all required sections", () => {
  const html = read("index.html");
  assert.match(html, /<html lang="en">/i);
  assert.match(html, /<meta name="viewport"/i);
  assert.match(html, /<link rel="icon" href="assets\/favicon\.svg" type="image\/svg\+xml">/i);
  assert.match(html, /<link rel="stylesheet" href="styles\.css">/i);
  assert.match(html, /<script src="program\.js"><\/script>/i);
  assert.match(html, /href="sample\.html"/i);
  assert.match(html, /id="person-name"[^>]*contenteditable="true"/i);
  assert.match(html, /id="order-content"[^>]*data-editable[^>]*contenteditable="true"[^>]*role="textbox"/i);
  assert.match(html, /id="readings-content"[^>]*data-editable[^>]*contenteditable="true"[^>]*role="textbox"/i);
  assert.match(html, /id="music-content"[^>]*data-editable[^>]*contenteditable="true"[^>]*role="textbox"/i);
  assert.match(html, /id="acknowledgments-content"[^>]*data-editable[^>]*contenteditable="true"[^>]*role="textbox"/i);
  assert.match(html, /id="service-details"[^>]*role="textbox"/i);
  assert.match(html, /id="photo-input"[^>]*type="file"[^>]*aria-describedby="photo-hint"/i);
  assert.match(html, /id="photo-hint"[^>]*class="hint"/i);
  assert.match(html, /id="print-button"[^>]*type="button"/i);
  assert.match(html, /id="reset-button"[^>]*type="button"/i);
  assert.match(html, /id="order-heading"[^>]*data-editable[^>]*contenteditable="true"/i);
  assert.match(html, /id="readings-heading"[^>]*data-editable[^>]*contenteditable="true"/i);
  assert.match(html, /id="music-heading"[^>]*data-editable[^>]*contenteditable="true"/i);
  assert.match(html, /id="photos-heading"[^>]*data-editable[^>]*contenteditable="true"/i);
  assert.match(html, /id="acknowledgments-heading"[^>]*data-editable[^>]*contenteditable="true"/i);

  for (const id of requiredSections) {
    assert.notEqual(section(html, id), "", `section #${id} should exist`);
  }

  const photoSection = section(html, "photos");
  assert.match(photoSection, /id="photo-caption-1"[^>]*contenteditable="true"/i);
  assert.match(photoSection, /id="photo-caption-2"[^>]*contenteditable="true"/i);
  assert.match(photoSection, /id="photo-caption-3"[^>]*contenteditable="true"/i);
  assert.match(photoSection, /data-photo/);
});

test("sample program is complete and print-only", () => {
  const html = read("sample.html");
  assert.match(html, /Samuel R\. Ortiz/);
  assert.match(html, /id="program"/);
  assert.match(html, /href="index\.html"/);
  assert.match(html, /<link rel="icon" href="assets\/favicon\.svg" type="image\/svg\+xml">/i);
  assert.doesNotMatch(html, /contenteditable="true"/i);
  assert.doesNotMatch(html, /program\.js/);
  assert.match(html, /class="sample-banner no-print"/);

  for (const id of requiredSections) {
    assert.notEqual(section(html, id), "", `sample section #${id} should exist`);
  }
});

test("pages include accessible landmarks and image text alternatives", () => {
  for (const file of ["index.html", "sample.html"]) {
    const html = read(file);
    assert.match(html, /<html lang="en">/i, `${file} should declare a language`);
    assert.match(html, /<main id="program">/i, `${file} should have a main landmark`);
    assert.match(html, /class="skip-link" href="#program"/i, `${file} should have a skip link`);
    assert.equal((html.match(/<h1[\s>]/gi) || []).length, 1, `${file} should have one h1`);
    assert.match(html, /<meta name="description"/i, `${file} should have a description`);

    for (const image of html.match(/<img\b[^>]*>/gi) || []) {
      assert.match(image, /\balt="[^"]+"/i, `${file} image needs alt text: ${image}`);
      assert.match(image, /\bwidth="\d+"/i, `${file} image needs width: ${image}`);
      assert.match(image, /\bheight="\d+"/i, `${file} image needs height: ${image}`);
    }
  }
});

test("pages have unique ids and valid ARIA references", () => {
  for (const file of ["index.html", "sample.html"]) {
    const html = read(file);
    const documentIds = ids(html);
    assert.equal(
      new Set(documentIds).size,
      documentIds.length,
      `${file} should not repeat an id`
    );

    for (const attribute of ["aria-labelledby", "aria-describedby"]) {
      for (const value of attributeValues(html, attribute)) {
        for (const reference of value.split(/\s+/).filter(Boolean)) {
          assert.ok(documentIds.includes(reference), `${file} ${attribute} references missing id ${reference}`);
        }
      }
    }
  }
});

test("all local HTML links and assets resolve", () => {
  for (const file of ["index.html", "sample.html"]) {
    const html = read(file);
    const anchors = attributeValues(html, "href").filter((value) => value.startsWith("#") && value.length > 1);
    const documentIds = ids(html);

    for (const anchor of anchors) {
      assert.ok(documentIds.includes(anchor.slice(1)), `${file} anchor ${anchor} should resolve`);
    }

    for (const reference of localHtmlReferences(html)) {
      assert.ok(
        fs.existsSync(path.resolve(path.dirname(path.join(root, file)), reference)),
        `${file} references missing local file: ${reference}`
      );
    }
  }
});

test("pages have no remote scripts, styles, or assets", () => {
  for (const file of ["index.html", "sample.html"]) {
    const html = read(file);
    assert.doesNotMatch(html, /(?:src|href)="(?:https?:)?\/\//i, `${file} should not load a CDN asset`);
    assert.doesNotMatch(html, /@import/i, `${file} should not import remote CSS`);
  }

  const css = read("styles.css");
  assert.doesNotMatch(css, /@import/i);
  assert.doesNotMatch(css, /url\(\s*['"]?https?:/i);
});

test("print stylesheet provides letter paper and print-specific rules", () => {
  const css = read("styles.css");
  assert.match(css, /@page\s*\{[^}]*size:\s*letter;/i);
  assert.match(css, /@media print\s*\{/i);
  assert.match(css, /\.no-print[\s\S]*?display:\s*none\s*!important/i);
  assert.match(css, /break-inside:\s*avoid/i);
  assert.match(css, /break-after:\s*page/i);
  assert.match(css, /orphans:\s*3/i);
  assert.match(css, /widows:\s*3/i);
  assert.match(css, /@media print[\s\S]*\[data-editable\][\s\S]*?outline:\s*none\s*!important/i);
  assert.match(css, /@media print[\s\S]*\.toolbar[\s\S]*?display:\s*none\s*!important/i);
  assert.match(css, /@media print[\s\S]*\.noscript-note[\s\S]*?display:\s*none\s*!important/i);
});

test("editing script saves drafts locally and never posts data", () => {
  const script = read("program.js");
  assert.match(script, /localStorage\.getItem/);
  assert.match(script, /localStorage\.setItem/);
  assert.match(script, /localStorage\.removeItem/);
  assert.match(script, /window\.print\(\)/);
  assert.match(script, /URL\.createObjectURL/);
  assert.match(script, /beforeprint/);
  assert.match(script, /visibilitychange/);
  assert.match(script, /pagehide/);
  assert.doesNotMatch(script, /\bfetch\s*\(/);
  assert.doesNotMatch(script, /XMLHttpRequest/);
  assert.doesNotMatch(script, /navigator\.sendBeacon/);
});

test("README documents usage, tests, credit, and license", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Quick start$/m);
  assert.match(readme, /^## Usage$/m);
  assert.match(readme, /^### Before you print$/m);
  assert.match(readme, /^### For funeral-home volunteers$/m);
  assert.match(readme, /^## Troubleshooting$/m);
  assert.match(readme, /python3 -m http\.server 8000/);
  assert.match(readme, /python -m http\.server 8000/);
  assert.match(readme, /npm test/);
  assert.match(readme, /node --test/);
  assert.match(readme, /shared computer/i);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /MIT License/);
  assert.match(readme, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);

  const localLinks = Array.from(readme.matchAll(/\]\(([^)]+)\)/g), (match) => match[1])
    .filter((value) => !/^(?:https?:|mailto:|#)/i.test(value))
    .map((value) => value.split("#")[0]);

  for (const link of localLinks) {
    assert.ok(exists(link), `README local link should resolve: ${link}`);
  }
});

test("LICENSE has the exact required copyright line", () => {
  const license = read("LICENSE");
  assert.match(license, /^MIT License$/m);
  assert.match(license, /^Copyright \(c\) 2026 Asdale Dynamics, LLC$/m);
  assert.doesNotMatch(license, /Copyright \(c\) 2026 Asdale Dynamics, LLC\./);
});

test("source files contain no stubs, TODOs, or placeholder content", () => {
  const files = walk(root).filter((file) => {
    const relative = path.relative(root, file);
    return !relative.startsWith(`test${path.sep}`) && !relative.startsWith(`.git${path.sep}`);
  });

  for (const file of files) {
    const extension = path.extname(file).toLowerCase();

    if (![".html", ".css", ".js", ".md", ".json", ".svg", ".txt"].includes(extension) && path.basename(file) !== "LICENSE") {
      continue;
    }

    const text = fs.readFileSync(file, "utf8");
    const relative = path.relative(root, file);
    assert.doesNotMatch(text, /\bTODO\b|\bFIXME\b|Lorem ipsum|example\.com|your@email|placeholder/i, `${relative} contains unfinished or placeholder content`);
  }
});
