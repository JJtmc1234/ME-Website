// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises

/**
 * Page metadata, built from one canonical origin.
 *
 * Every page declares its own canonical path here rather than writing a URL,
 * so the day the site moves to its permanent domain, nothing in any page
 * changes. See deployment.config.mjs.
 */
import type { Metadata } from "next";

import { site } from "@/data/site";

export type PageMetaInput = {
  title: string;
  description: string;
  /** Route path, as written in the app. "/" for the homepage. */
  path: string;
  /** Asks search engines not to list the page, for a route that is reachable
   *  but deliberately not advertised.
   *
   *  A request, not a restriction. It keeps the page out of results for
   *  crawlers that honour it and stops nothing else, so nothing sensitive
   *  should sit behind it. */
  unlisted?: boolean;
};

export function pageMeta({
  title,
  description,
  path,
  unlisted = false,
}: PageMetaInput): Metadata {
  return {
    title,
    description,
    ...(unlisted ? { robots: { index: false, follow: false } } : {}),
    // Relative: Next resolves it against metadataBase, which is the canonical
    // origin for this deployment.
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.brand}`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
    },
  };
}
