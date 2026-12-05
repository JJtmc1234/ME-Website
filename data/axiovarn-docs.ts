// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
/** Documentation for Axiovarn, one typed entry per page under /axiovarn/docs.
 *
 *  Every entry names the repository files it was written from in `sources`,
 *  so a claim can be checked against the project's own repository. The text
 *  follows the rules in CLAUDE.md: status in words, plans in future tense, no
 *  claim beyond what the repository shows. */

export type DocBlock = {
  /** Section heading. */
  h: string;
  /** Paragraphs of prose. */
  p?: string[];
  /** Short bullet items. */
  list?: string[];
  /** A command or listing, shown verbatim. */
  code?: string;
};

export type AxDoc = {
  slug: string;
  title: string;
  /** One or two plain sentences, also used as the page description. */
  summary: string;
  /** Paths in the Axiovarn repository this page was written from. */
  sources: string[];
  /** Date the page was last checked against those sources (ISO). */
  checked: string;
  blocks: DocBlock[];
};

import { doc as overview } from "@/data/axiovarn-docs/overview";
import { doc as status } from "@/data/axiovarn-docs/status";
import { doc as milestones } from "@/data/axiovarn-docs/milestones";
import { doc as testing } from "@/data/axiovarn-docs/testing";
import { doc as architecture } from "@/data/axiovarn-docs/architecture";
import { doc as target } from "@/data/axiovarn-docs/target";
import { doc as storage } from "@/data/axiovarn-docs/storage";
import { doc as building } from "@/data/axiovarn-docs/building";
import { doc as licensing } from "@/data/axiovarn-docs/licensing";
import { doc as principles } from "@/data/axiovarn-docs/principles";
import { doc as repository } from "@/data/axiovarn-docs/repository";
import { doc as meOs } from "@/data/axiovarn-docs/me-os";

/** In reading order. */
export const axiovarnDocs: AxDoc[] = [
  overview,
  status,
  milestones,
  testing,
  architecture,
  storage,
  target,
  building,
  licensing,
  principles,
  repository,
  meOs,
];

export const axiovarnDocBySlug = (slug: string) =>
  axiovarnDocs.find((entry) => entry.slug === slug);
