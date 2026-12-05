#!/usr/bin/env node
// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
/**
 * Checks the static export in out/ for dead internal links and a short list of
 * accessibility basics. Standard library only, no network, nothing written.
 *
 *   BASE_PATH= SITE_URL=https://multiverse-enterprises.com npm run build
 *   node scripts/check-pages.mjs [out-dir]
 *
 * Exit 0 when nothing is wrong, 1 when something is, 2 when out/ is missing.
 * External links are listed, never fetched.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, posix, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "out");
if (!existsSync(join(root, "index.html"))) {
  console.error(`no index.html in ${root}: build first`);
  process.exit(2);
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

const files = [...walk(root)];
const pages = files.filter((f) => f.endsWith(".html"));
const known = new Set(files.map((f) => "/" + posix.normalize(f.slice(root.length + 1).split("\\").join("/"))));

function exists(urlPath) {
  const clean = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  if (known.has(clean)) return true;
  if (clean.endsWith("/") && known.has(clean + "index.html")) return true;
  if (known.has(clean + "/index.html")) return true;
  return false;
}

const problems = [];
const external = new Set();
const attr = (tag, name) => {
  const m = new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i").exec(tag);
  return m ? (m[2] ?? m[3]) : null;
};

for (const file of pages) {
  const route = "/" + file.slice(root.length + 1).replace(/index\.html$/, "");
  const html = readFileSync(file, "utf8");
  const fail = (msg) => problems.push(`${route}  ${msg}`);
  if (file.endsWith("404.html") || file.endsWith("_not-found/index.html")) continue;

  if (!/<html[^>]*\slang="[a-z]/i.test(html)) fail("html element has no lang");
  if (!/<meta[^>]*name="viewport"/i.test(html)) fail("no viewport meta");
  const title = /<title>([^<]*)<\/title>/i.exec(html);
  if (!title || !title[1].trim()) fail("empty or missing title");
  const h1 = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1 !== 1) fail(`${h1} h1 elements, expected 1`);
  if (!/<main[\s>]/i.test(html)) fail("no main landmark");

  let last = 0;
  for (const m of html.matchAll(/<h([1-6])[\s>]/gi)) {
    const level = Number(m[1]);
    if (last && level > last + 1) fail(`heading jumps from h${last} to h${level}`);
    last = level;
  }
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (attr(m[0], "alt") === null) fail(`img without alt: ${(attr(m[0], "src") ?? "").slice(0, 60)}`);
  }
  const ids = new Map();
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) ids.set(m[1], (ids.get(m[1]) ?? 0) + 1);
  for (const [id, n] of ids) if (n > 1) fail(`duplicate id ${id}`);

  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const href = attr(m[0], "href");
    const text = m[2].replace(/<[^>]*>/g, "").trim();
    const labelled = attr(m[0], "aria-label") || /<img[^>]*alt="[^"]+"/i.test(m[2]);
    if (href === null) continue;
    if (!text && !labelled) fail(`link with no text: ${href}`);
    if (/^(https?:)?\/\//i.test(href)) {
      external.add(href);
      if (/target="_blank"/i.test(m[0]) && !/rel="[^"]*noopener/i.test(m[0])) fail(`target=_blank without noopener: ${href}`);
      continue;
    }
    if (/^(mailto:|tel:|javascript:)/i.test(href)) continue;
    if (href.startsWith("#")) {
      if (href.length > 1 && !ids.has(href.slice(1))) fail(`dead anchor ${href}`);
      continue;
    }
    const target = href.startsWith("/") ? href : posix.join(route, href);
    if (!exists(target)) fail(`dead link ${href}`);
  }
  for (const m of html.matchAll(/<(?:link|script|img)\b[^>]*\s(?:href|src)="(\/[^"]*)"/gi)) {
    if (!exists(m[1])) fail(`missing asset ${m[1]}`);
  }
}

console.log(`checked ${pages.length} html files in ${root}`);
console.log(`external links (not fetched): ${external.size}`);
for (const url of [...external].sort()) console.log(`  ${url}`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const p of problems) console.log(`  ${p}`);
  process.exit(1);
}
console.log("no dead internal links, no accessibility basics missing");
