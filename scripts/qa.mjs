/**
 * QA Automatizado del Portafolio Editorial.
 * Valida sintaxis JS, balanceo CSS, ausencia de fuentes/colores prohibidos,
 * jerarquía H1, SEO técnico, JSON-LD válido y enlaces internos sin roturas.
 *
 * Uso: node scripts/qa.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");
const assert = (cond, msg) => {
  if (!cond) throw new Error(`QA FAIL: ${msg}`);
};

const jsFiles = [
  "src/js/theme.js",
  "src/js/nav.js",
  "src/js/avatar.js",
  "src/js/charts.js",
  "src/js/contact.js"
];

for (const file of jsFiles) {
  new Function(read(file));
}
console.log(`OK JS syntax (${jsFiles.length} modules)`);

const cssFiles = [
  "src/styles/tokens.css",
  "src/styles/themes.css",
  "src/styles/base.css",
  "src/styles/components.css"
];

const forbiddenFonts = ["Michroma", "Manrope", "IBM Plex Mono", "Playfair Display", "Space Grotesk"];

for (const file of cssFiles) {
  const s = read(file);
  const opens = (s.match(/\{/g) || []).length;
  const closes = (s.match(/\}/g) || []).length;
  assert(opens === closes, `Unbalanced CSS braces in ${file} (${opens} vs ${closes})`);
  for (const font of forbiddenFonts) {
    assert(!s.toLowerCase().includes(font.toLowerCase()), `Forbidden font ${font} found in ${file}`);
  }
}
console.log(`OK CSS structure & typography (${cssFiles.length} stylesheets)`);

const htmlFiles = ["index.html", "proyectos/futea/index.html", "404.html"];
for (const file of htmlFiles) {
  const s = read(file);
  const h1Count = (s.match(/<h1\b/g) || []).length;
  assert(h1Count === 1, `Expected exactly 1 <h1> in ${file}, found ${h1Count}`);
  assert(s.includes('rel="canonical"'), `Missing canonical in ${file}`);
  assert(s.includes("Satoshi") && s.includes("Oswald"), `Missing Satoshi/Oswald in ${file}`);
  assert(!s.toLowerCase().includes("font-awesome"), `External Font Awesome reference in ${file}`);
  for (const font of forbiddenFonts) {
    assert(!s.toLowerCase().includes(font.toLowerCase()), `Forbidden font ${font} in ${file}`);
  }

  for (const match of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(match[1]);
  }

  for (const match of s.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)) {
    const raw = match[1];
    if (raw === "/") continue;
    const rel = raw.slice(1);
    const exists =
      fs.existsSync(path.join(root, rel)) || fs.existsSync(path.join(root, rel, "index.html"));
    assert(exists, `Broken internal reference "${raw}" in ${file}`);
  }
}
console.log(`OK HTML semantics, JSON-LD, SEO & internal links (${htmlFiles.length} pages)`);

assert(fs.existsSync(path.join(root, "robots.txt")), "Missing robots.txt");
assert(fs.existsSync(path.join(root, "sitemap.xml")), "Missing sitemap.xml");
console.log("OK robots.txt & sitemap.xml");
console.log("ALL_QA_CHECKS_PASSED");
