// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { Metadata } from "next";
import Link from "next/link";

import { pageMeta } from "@/lib/metadata";
import { PageHeader, Section } from "@/components/primitives";
import { axiovarn, meOsRetirement } from "@/data/axiovarn";
import { axiovarnDocs } from "@/data/axiovarn-docs";

export const metadata: Metadata = pageMeta({
  title: "Axiovarn",
  description: `${axiovarn.tagline}. ${axiovarn.stateLine}`,
  path: "/axiovarn",
});

export default function AxiovarnPage() {
  return (
    <>
      <PageHeader
        eyebrow="Axiovarn"
        title={axiovarn.tagline}
        lead="Axiovarn is an operating system with an original kernel, being written by ME. Read the status first."
      />

      <Section title="Status, in words">
        <div className="panel max-w-3xl p-5 sm:p-6">
          <p className="label">Software only. QEMU only.</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{axiovarn.stateLine}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Checked against the repository on {axiovarn.checked}. Nothing on this page is a live
            feed.
          </p>
        </div>
      </Section>

      <Section title="ME OS">
        <div className="panel max-w-3xl p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-muted">{meOsRetirement.statement}</p>
          <p className="mt-3 text-sm">
            <Link href="/axiovarn/docs/me-os" className="underline">
              ME OS and Axiovarn
            </Link>
          </p>
        </div>
      </Section>

      <Section title="Documentation" description="One page per topic. Each page lists the repository files it was written from.">
        <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
          {axiovarnDocs.map((entry) => (
            <li key={entry.slug} className="bg-surface p-5">
              <Link href={`/axiovarn/docs/${entry.slug}`} className="text-sm font-medium underline">
                {entry.title}
              </Link>
              <p className="mt-2 text-sm leading-relaxed text-muted">{entry.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Source">
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          The repository is public on GitHub:{" "}
          <a href={axiovarn.repoUrl} className="underline" rel="noreferrer">
            {axiovarn.repoUrl}
          </a>
        </p>
      </Section>
    </>
  );
}
