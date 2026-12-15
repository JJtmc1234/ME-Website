// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { Metadata } from "next";
import Link from "next/link";

import { pageMeta } from "@/lib/metadata";
import { getBook, outline } from "@/lib/lemfs";
import { BookMarkdown } from "@/components/book-markdown";
import { PageHeader, Section } from "@/components/primitives";

export const metadata: Metadata = pageMeta({
  title: "LEMFS: Linux Even More From Scratch",
  description:
    "A hands-on book that builds a Linux system from typed bytes. Published from its own repository and rebuilt from it.",
  path: "/lemfs",
});

export default function LemfsIndex() {
  const book = getBook();
  const { front, parts, back } = outline(book);

  return (
    <>
      <PageHeader
        eyebrow="Book"
        title="Linux Even More From Scratch"
        lead="A workshop book that starts from a blank disk and climbs from hand typed bytes toward a compiler, a kernel and a boot loader. It is unfinished, and the roadmap below says which parts exist."
      />

      <Section>
        <div className="max-w-3xl space-y-8">
          <p className="panel p-4 text-sm leading-relaxed text-muted">
            LEMFS is written in its own repository,{" "}
            <a className="underline" href={book.sourceUrl} rel="noopener noreferrer">
              JJtmc1234/LEMFS
            </a>
            , and this site rebuilds from that repository about once an hour. This build used
            commit <span className="font-mono text-text">{book.commit}</span>. It is a book and a
            set of scripts. It is not an ME product and it makes no claim about ME status.
          </p>

          {book.preamble ? <BookMarkdown>{book.preamble}</BookMarkdown> : null}

          <nav aria-label="Book contents" className="space-y-8">
            {front.length > 0 ? (
              <ul className="space-y-2 text-sm">
                {front.map((section) => (
                  <li key={section.slug}>
                    <Link className="underline" href={`/lemfs/${section.slug}`}>
                      {section.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}

            {parts.map(({ part, chapters }) => (
              <div key={part.slug} className="panel p-5">
                <h2 className="text-lg font-medium">
                  <Link className="underline" href={`/lemfs/${part.slug}`}>
                    {part.title}
                  </Link>
                </h2>
                {chapters.length > 0 ? (
                  <ol className="mt-3 space-y-1.5 text-sm">
                    {chapters.map((chapter) => (
                      <li key={chapter.slug}>
                        <Link className="underline" href={`/lemfs/${chapter.slug}`}>
                          {chapter.title}
                        </Link>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="mt-2 text-sm text-muted">No chapters written yet.</p>
                )}
              </div>
            ))}

            {back.length > 0 ? (
              <ul className="space-y-2 text-sm">
                {back.map((section) => (
                  <li key={section.slug}>
                    <Link className="underline" href={`/lemfs/${section.slug}`}>
                      {section.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </nav>
        </div>
      </Section>
    </>
  );
}
