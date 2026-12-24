#!/usr/bin/env node
// Render the 540×720 poster pages to 1080×1440 PNGs with headless Chrome.
//
//   node posters/src/render.mjs            # all pages
//   node posters/src/render.mjs p02 p04    # only these page numbers
//   CHROME_BIN=/path/to/chrome node posters/src/render.mjs
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..", "..");
const PAGES = path.join(HERE, "pages");
const OUT = path.join(ROOT, "posters");
const CHROME =
  process.env.CHROME_BIN ??
  (existsSync("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "google-chrome");

const only = new Set(process.argv.slice(2).map((arg) => arg.slice(0, 3)));
const pages = readdirSync(PAGES)
  .filter((name) => /^p\d\d-.*\.html$/.test(name))
  .filter((name) => only.size === 0 || only.has(name.slice(0, 3)))
  .sort();

if (pages.length === 0) {
  console.error("no poster pages matched");
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });
for (const page of pages) {
  const src = path.join(PAGES, page);
  const out = path.join(OUT, page.replace(/^p/, "").replace(/\.html$/, ".png"));
  const result = spawnSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=2",
      "--window-size=540,720",
      "--virtual-time-budget=3000",
      `--screenshot=${out}`,
      pathToFileURL(src).href,
    ],
    { timeout: 90_000, stdio: ["ignore", "ignore", "pipe"] },
  );
  if (result.error) throw result.error;
  if (result.status !== 0 || !existsSync(out)) {
    console.error(result.stderr?.toString().slice(-800));
    throw new Error(`failed to render ${page} (exit ${result.status})`);
  }
  console.log(`${path.relative(ROOT, out)}  ${(statSync(out).size / 1024).toFixed(0)} KiB`);
}
