// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises

import type { Metadata } from "next";

import { pageMeta } from "@/lib/metadata";
import { Container, PageHeader, Section } from "@/components/primitives";
import { communityFeedbackDoc, feedbackEmail } from "@/data/site";
import { categories, process, processed, promise } from "@/data/feedback";

export const metadata: Metadata = pageMeta({
  title: "Community feedback",
  description:
    "ME welcomes outside criticism, questions, risks, and ideas. Feedback is collected in an open document.",
  path: "/feedback",
});

const areas = [
  "Company strategy",
  "ME OS",
  "Carl and agentic systems",
  "Holoprojectors",
  "Bracers",
  "Research tools",
  "Hardware",
  "Accessibility",
  "Manufacturing",
  "Robotics",
  "Energy",
  "Space",
];

export default function FeedbackPage() {
  return (
    <>
      <PageHeader
        eyebrow="Community feedback"
        title="Tell ME what is wrong with this."
        lead="Criticism, strange ideas, risks and questions all welcome. Candid beats polite."
      />

      <Section>
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="panel p-5 sm:p-6">
            <h2 className="text-base font-medium">Open feedback document</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              A shared document rather than a form, so entries keep their context. Add yours
              at the bottom. Please do not rewrite anyone else&apos;s.
            </p>
            <a
              href={communityFeedbackDoc}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-accent/50 bg-accent/10 px-5 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent/15"
            >
              Open the feedback document
              <span aria-hidden>↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <p className="mt-4 font-mono text-xs text-faint">
              Hosted on Google Docs. Access may require a Google account.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              You can also send feedback by email to{" "}
              <a href={`mailto:${feedbackEmail}`} className="text-accent underline underline-offset-4">
                {feedbackEmail}
              </a>
              .
            </p>
          </div>

          <div className="panel p-5 sm:p-6">
            <h2 className="text-base font-medium">What to include</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
              {[
                "Your name, if you want it attached",
                "Which area you are commenting on",
                "What you like",
                "What concerns you",
                "A suggestion",
                "Why it matters",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-line-strong" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Areas you can comment on">
        <ul className="flex flex-wrap gap-2">
          {areas.map((area) => (
            <li
              key={area}
              className="border border-line px-3 py-1.5 font-mono text-xs text-muted"
            >
              {area}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title="How an entry is handled"
        description="Every entry goes into one of five kinds, and each kind is treated differently."
      >
        <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.name} className="bg-surface p-5">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                {category.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{category.body}</p>
            </li>
          ))}
        </ul>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <li key={step} className="border border-line p-4">
              <span className="font-mono text-xs text-faint">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        title="Reviewed feedback"
        description="What was raised, which part of ME it touches, and what happened next. Ideas can stay on record without changing the current plan."
      >
        <ul className="divide-y divide-line border-y border-line">
          {processed.map((entry) => (
            <li key={entry.summary} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr] sm:gap-8">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  {entry.category}
                </span>
                <p className="mt-1 font-mono text-xs text-faint">{entry.area}</p>
              </div>
              <div>
                <p className="text-sm font-medium leading-relaxed">{entry.summary}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  <span className="text-text">{entry.effect}</span> {entry.why}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Container>
        <aside className="panel-quiet mb-8 p-5">
          <h2 className="text-sm font-medium">What happens to feedback</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{promise}</p>
        </aside>
      </Container>
    </>
  );
}
