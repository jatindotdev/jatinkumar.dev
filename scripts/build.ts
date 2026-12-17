// Copies public/ to dist/ and adds a version to each CSS and script link, such as /css/site.css?v=3fa9c1d2.
// Browsers can then keep those files: a changed file has a new link.
// The version is a query and not a new file name on purpose. For a moment after a deploy some of Cloudflare's
// servers still have the old site, and they can answer a query they don't know but not a file they don't have.
import { cp, rm } from "node:fs/promises";

const ROOT = `${import.meta.dir}/..`;
const FROM = `${ROOT}/public`;
const TO = `${ROOT}/dist`;
const VERSION_LENGTH = 8;
const LINK = /\b(href|src)="(\/[^"?#]+)"/g;
const PAGES = ["index.html", "cv.html", "404.html"];
const ROUTES = new Set(["/", "/cv"]);

const version = async (path: string) =>
  new Bun.CryptoHasher("sha256").update(await Bun.file(`${FROM}${path}`).arrayBuffer()).digest("hex").slice(0, VERSION_LENGTH);

await rm(TO, { recursive: true, force: true });
await cp(FROM, TO, { recursive: true, filter: (path) => !path.endsWith(".DS_Store") });

for (const page of PAGES) {
  let html = await Bun.file(`${FROM}/${page}`).text();
  for (const [whole, attribute, path] of html.matchAll(LINK)) {
    if (ROUTES.has(path)) continue;
    if (!(await Bun.file(`${FROM}${path}`).exists())) throw new Error(`${page} links ${path}, which isn't in public/`);
    if (/\.(css|js)$/.test(path)) html = html.replaceAll(whole, `${attribute}="${path}?v=${await version(path)}"`);
  }
  await Bun.write(`${TO}/${page}`, html);
}
// A font never changes under its name, so browsers may keep it for a year.
const fonts = [...new Bun.Glob("fonts/*.woff2").scanSync(FROM)].sort();
const fontRules = fonts.map((font) => `/${font}\n  Cache-Control: public, max-age=31536000, immutable\n`);
await Bun.write(`${TO}/_headers`, `${await Bun.file(`${FROM}/_headers`).text()}\n# Added by scripts/build.ts\n${fontRules.join("")}`);

console.log("Built dist/");
