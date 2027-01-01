// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
/** Facts about Axiovarn that more than one page uses. */

export const axiovarn = {
  name: "Axiovarn",
  tagline: "An original Unix-like operating system",
  /** Public GitHub repository. Confirm the repository is public before this
   *  link is deployed: it is a dead link for visitors if it is not. */
  repoUrl: "https://github.com/JJtmc1234/Axiovarn",
  /** Date the status lines below were last checked against the repository. */
  checked: "2026-12-02",
  /** One line that must stay true. Used wherever Axiovarn is summarised. */
  stateLine:
    "A prototype. The kernel boots in QEMU. The prototype milestones M1, M4 and M5 are recorded as passed in QEMU, M4 and M5 only in special builds. Since 2027-01-01 the ordinary QEMU build also starts up to a text prompt. It has no job control, no process list and no disk storage yet. It has never run on physical hardware.",
} as const;

/** What ME OS is going through, in one place, so every page that mentions it
 *  agrees.
 *
 *  PENDING CEO APPROVAL. The CEO asked for the site to say that ME OS is being
 *  retired and gave no text. This is a plain factual line, drafted for him to
 *  edit. Edit `statement` here and nothing else needs to change.
 *
 *  It does not call Axiovarn a successor, and it gives no dates, migration
 *  plans, support promises or availability claims. Keep it that way unless the
 *  CEO says otherwise. */
export const meOsRetirement = {
  statement:
    "ME OS is being retired. Axiovarn is Multiverse Enterprises' new operating system.",
} as const;
