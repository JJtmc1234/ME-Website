// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises

/** Company level facts and navigation. Every page reads from here. */

export const site = {
  name: "Multiverse Enterprises",
  short: "ME",
  /** The brand string used in every tab title. Owner's exact wording. */
  brand: "ME - Multiverse Enterprises",
  mission:
    "Maximize humanity's long-term ability to understand, build, survive, and flourish.",
  summary:
    "A very early research and engineering organization. Nine subject areas on the map. Four software projects actually being built.",
  hardwareNote: "Everything built so far is software. Zero physical hardware prototypes.",
  principle: "Broad roadmap, narrow active scope.",
  founded: 2026,
} as const;

export type NavItem = { href: string; label: string; description?: string };

export const primaryNav: NavItem[] = [
  { href: "/products", label: "Products", description: "What ME is building" },
  { href: "/axiovarn", label: "Axiovarn", description: "The new operating system, and its documentation" },
  { href: "/research", label: "Research", description: "Branches and open questions" },
  { href: "/manufacturing", label: "Manufacturing", description: "How ME intends to build things" },
  { href: "/operations", label: "Operations", description: "Running critical systems safely" },
  { href: "/roadmap", label: "Roadmap", description: "Milestone gated execution" },
  { href: "/updates", label: "Updates", description: "Recent progress" },
  { href: "/about", label: "About", description: "Mission and method" },
];

export const accountNav: NavItem[] = [
  { href: "/signin", label: "Sign in" },
  { href: "/signup", label: "Sign up" },
];

export const secondaryNav: NavItem[] = [
  { href: "/portal", label: "ME Portal" },
  { href: "/hardware", label: "Hardware status" },
  { href: "/campus", label: "Campus concept" },
  { href: "/lemfs", label: "LEMFS book" },
  { href: "/feedback", label: "Community feedback" },
];

/** Unlisted. Reachable by anybody who has the address, and advertised nowhere.
 *
 *  Kept out of `secondaryNav` rather than deleted, because that array is what
 *  the footer, the mobile menu and the sitemap all read, so being absent from
 *  it is what unlisted means in one place instead of three.
 *
 *  This is not access control and must not be described as any. The site is
 *  static files on a CDN: there is nobody to ask who a visitor is. The page is
 *  simply not linked and asks search engines not to index it. */
export const unlisted: NavItem[] = [{ href: "/founder", label: "Founder" }];

/** Live Google Doc from the ME Drive folder. Anyone may add feedback. */
export const communityFeedbackDoc =
  "https://docs.google.com/document/d/18eUJ0EzZkwMIqgS8boKKHCPKxKjzx21mWmUipSCd-Zs/edit";

/** Public address for feedback by email. */
export const feedbackEmail = "jjtmcmultiversal@gmail.com";

/** The public site never touches internal systems. Recorded here so the
 *  boundary is documented in code as well as in the README. */
export const boundary = {
  publicSite: "Public project pages and an embedded authenticated chat portal.",
  internal: "AOS runtime controls remain separate from the public website.",
} as const;
