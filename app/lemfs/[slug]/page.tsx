// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { pageMeta } from "@/lib/metadata";
import { getBook, sectionBySlug } from "@/lib/lemfs";
import { BookMarkdown } from "@/components/book-markdown";
import { PageHeader, Section } from "@/components/primitives";

export function generateStaticParams() {
  return getBook().sections.map((section) => ({ slug: section.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/lemfs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const section = sectionBySlug(getBook(), slug);
  if (!section) return {};
  return pageMeta({
    title: `${section.title} - LEMFS`,
    description: `${section.title}, from the book Linux Even More From Scratch.`,
    path: `/lemfs/${section.slug}`,
  });
}

export default async function LemfsSectionPage({ params }: PageProps<"/lemfs/[slug]">) {
  const { slug } = await params;
  const book = getBook();
  const section = sectionBySlug(book, slug);
  if (!section) notFound();

  const index = book.sections.findIndex((item) => item.slug === section.slug);
  const previous = book.sections[index - 1];
  const next = book.sections[index + 1];

  return (
    <>
      <PageHeader
        eyebrow={section.kind === "part" ? "LEMFS, part" : "LEMFS"}
        title={section.title}
        lead="From the book Linux Even More From Scratch, published from its own repository."
      />

      <Section>
        <div className="max-w-3xl space-y-10">
          {section.body ? (
            <BookMarkdown>{section.body}</BookMarkdown>
          ) : (
            <p className="panel p-4 text-sm leading-relaxed text-muted">
              This section has no text in the book yet.
            </p>
          )}

          <nav
            aria-label="Book pages"
            className="flex flex-wrap justify-between gap-4 border-t border-line pt-5 text-sm"
          >
            {previous ? (
              <Link href={`/lemfs/${previous.slug}`} className="underline">
                Previous: {previous.title}
              </Link>
            ) : (
              <span />
            )}
            <Link href="/lemfs" className="underline">
              Contents
            </Link>
            {next ? (
              <Link href={`/lemfs/${next.slug}`} className="underline">
                Next: {next.title}
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </Section>
    </>
  );
}
