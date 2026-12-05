// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { Metadata } from "next";
import Link from "next/link";

import { pageMeta } from "@/lib/metadata";
import { PageHeader, Section } from "@/components/primitives";
import { axiovarnDocs } from "@/data/axiovarn-docs";

export const metadata: Metadata = pageMeta({
  title: "Axiovarn documentation",
  description: "Documentation for Axiovarn: status, milestones, architecture, building, licensing.",
  path: "/axiovarn/docs",
});

export default function AxiovarnDocsIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Axiovarn documentation"
        title="The documentation for Axiovarn"
        lead="Each page names the repository files it was written from, so a claim can be checked."
      />
      <Section>
        <ol className="max-w-3xl space-y-4">
          {axiovarnDocs.map((entry, index) => (
            <li key={entry.slug} className="panel p-5">
              <p className="label">{String(index + 1).padStart(2, "0")}</p>
              <Link href={`/axiovarn/docs/${entry.slug}`} className="mt-1 block text-base font-medium underline">
                {entry.title}
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-muted">{entry.summary}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
