// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises

/**
 * Loads the LEMFS book at build time and cuts it into pages.
 *
 * The book is not stored in this repository. It lives in JJtmc1234/LEMFS as one
 * Markdown file, and the deploy workflow checks that repository out next to
 * this one on every build. LEMFS_BOOK_PATH points at the file. Locally, with no
 * variable set, the loader looks for a sibling checkout at ../LEMFS.
 *
 * A missing or empty book fails the build. Shipping an empty /lemfs page would
 * be worse than shipping nothing, because it would look like it worked.
 */

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export type BookSection = {
  slug: string;
  title: string;
  /** "part" for a `# Part N` heading, "chapter" for every `##` heading. */
  kind: "part" | "chapter";
  /** Markdown under the heading, up to the next part or chapter. */
  body: string;
  /** Slug of the part this section sits under. Parts point at themselves. */
  partSlug: string | null;
};

export type Book = {
  title: string;
  /** Markdown between the book title and the first chapter. */
  preamble: string;
  sections: BookSection[];
  /** Short commit hash of the LEMFS checkout this build used. */
  commit: string;
  sourceUrl: string;
};

export const lemfsRepoUrl = "https://github.com/JJtmc1234/LEMFS";

const FENCE = /^ {0,3}(`{3,}|~{3,})/;

function bookPath(): string {
  const fromEnv = process.env.LEMFS_BOOK_PATH;
  if (fromEnv) return path.resolve(fromEnv);
  return path.resolve(process.cwd(), "../LEMFS/LEMFS-book.md");
}

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "section"
  );
}

function commitOf(file: string): string {
  const fromEnv = process.env.LEMFS_COMMIT;
  if (fromEnv) return fromEnv.slice(0, 7);
  try {
    return execFileSync("git", ["rev-parse", "--short=7", "HEAD"], {
      cwd: path.dirname(file),
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
  } catch {
    return "unknown";
  }
}

/** Plain text of a heading: drops emphasis marks, code ticks and escapes. */
function headingText(raw: string): string {
  return raw
    .replace(/\\([\\`*_{}[\]()#+\-.!|<>])/g, "$1")
    .replace(/[`*]/g, "")
    .trim();
}

export function parseBook(markdown: string, commit: string): Book {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");

  type Draft = { kind: "part" | "chapter"; title: string; lines: string[] };
  const drafts: Draft[] = [];
  const preamble: string[] = [];
  let title = "";
  let fence: string | null = null;
  let current: Draft | null = null;

  for (const line of lines) {
    // A `#` inside a fenced block is a shell or assembly comment, not a heading.
    const fenceMatch = FENCE.exec(line);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (fence === null) fence = marker;
      else if (marker[0] === fence[0] && marker.length >= fence.length) fence = null;
    }

    if (fence === null && !fenceMatch) {
      const h1 = /^# +(.+?)\s*#*\s*$/.exec(line);
      const h2 = /^## +(.+?)\s*#*\s*$/.exec(line);
      if (h1 && !title) {
        title = headingText(h1[1]);
        continue;
      }
      if (h1 || h2) {
        current = {
          kind: h1 ? "part" : "chapter",
          title: headingText((h1 ?? h2)![1]),
          lines: [],
        };
        drafts.push(current);
        continue;
      }
    }

    (current ? current.lines : preamble).push(line);
  }

  if (!title) throw new Error("LEMFS book has no top level title");
  if (drafts.length === 0) throw new Error("LEMFS book has no parts or chapters");

  const seen = new Set<string>();
  let partSlug: string | null = null;
  const sections: BookSection[] = drafts.map((draft) => {
    let slug = slugify(draft.title);
    for (let n = 2; seen.has(slug); n += 1) slug = `${slugify(draft.title)}-${n}`;
    seen.add(slug);
    if (draft.kind === "part") partSlug = slug;
    // Only "Chapter N" and "Part N" headings belong to a part. Anything else at
    // the same level, such as "Read Me First" or "Roadmap and Status", is front
    // or back matter and is listed on its own.
    const belongs = draft.kind === "part" || /^(chapter|part)\s/i.test(draft.title);
    return {
      slug,
      title: draft.title,
      kind: draft.kind,
      body: draft.lines.join("\n").trim(),
      partSlug: belongs ? partSlug : null,
    };
  });

  return {
    title,
    preamble: preamble.join("\n").trim(),
    sections,
    commit,
    sourceUrl: lemfsRepoUrl,
  };
}

let cached: Book | undefined;

export function getBook(): Book {
  if (cached) return cached;
  const file = bookPath();
  if (!existsSync(file)) {
    throw new Error(
      `LEMFS book not found at ${file}. Set LEMFS_BOOK_PATH, or clone ${lemfsRepoUrl} next to this repository.`,
    );
  }
  const markdown = readFileSync(file, "utf8");
  if (markdown.trim().length < 1000) {
    throw new Error(`LEMFS book at ${file} is empty or truncated (${markdown.length} bytes)`);
  }
  cached = parseBook(markdown, commitOf(file));
  return cached;
}

export const sectionBySlug = (book: Book, slug: string) =>
  book.sections.find((section) => section.slug === slug);

/** Front matter, then each part with its chapters, then back matter. */
export function outline(book: Book) {
  const firstPart = book.sections.findIndex((section) => section.kind === "part");
  const loose = (from: number, to: number) =>
    book.sections
      .slice(from, to)
      .filter((section) => section.kind === "chapter" && section.partSlug === null);
  return {
    front: loose(0, firstPart),
    parts: book.sections
      .filter((section) => section.kind === "part")
      .map((part) => ({
        part,
        chapters: book.sections.filter(
          (section) => section.kind === "chapter" && section.partSlug === part.slug,
        ),
      })),
    back: loose(firstPart, book.sections.length),
  };
}
