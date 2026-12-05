// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { pageMeta } from "@/lib/metadata";
import { PageHeader, Section } from "@/components/primitives";
import { axiovarn } from "@/data/axiovarn";
import { axiovarnDocBySlug, axiovarnDocs } from "@/data/axiovarn-docs";

export function generateStaticParams() {
  return axiovarnDocs.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/axiovarn/docs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = axiovarnDocBySlug(slug);
  if (!entry) return {};
  return pageMeta({
    title: `${entry.title} - Axiovarn`,
    description: entry.summary,
    path: `/axiovarn/docs/${entry.slug}`,
  });
}

export default async function AxiovarnDocPage({ params }: PageProps<"/axiovarn/docs/[slug]">) {
  const { slug } = await params;
  const entry = axiovarnDocBySlug(slug);
  if (!entry) notFound();

  const index = axiovarnDocs.findIndex((item) => item.slug === entry.slug);
  const previous = axiovarnDocs[index - 1];
  const next = axiovarnDocs[index + 1];

  return (
    <>
      <PageHeader eyebrow="Axiovarn documentation" title={entry.title} lead={entry.summary} />

      <Section>
        <div className="max-w-3xl space-y-10">
          <p className="panel p-4 text-sm leading-relaxed text-muted">
            {axiovarn.stateLine} Checked {entry.checked}.
          </p>

          {entry.blocks.map((block) => (
            <div key={block.h}>
              <h2 className="text-lg font-medium">{block.h}</h2>
              {block.p?.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
              {block.list ? (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted">
                  {block.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {block.code ? (
                <pre className="panel mt-3 overflow-x-auto p-4 font-mono text-xs leading-relaxed">
                  {block.code}
                </pre>
              ) : null}
            </div>
          ))}

          <div className="border-t border-line pt-5">
            <p className="label">Written from</p>
            <ul className="mt-2 space-y-1 font-mono text-xs text-faint">
              {entry.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </div>

          <nav aria-label="Documentation pages" className="flex justify-between gap-4 border-t border-line pt-5 text-sm">
            {previous ? (
              <Link href={`/axiovarn/docs/${previous.slug}`} className="underline">
                Previous: {previous.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/axiovarn/docs/${next.slug}`} className="underline">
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
