// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";
import { meOsRetirement } from "@/data/axiovarn";

export const doc: AxDoc = {
  slug: "me-os",
  title: "ME OS and Axiovarn",
  summary: "What the retirement of ME OS means for this site, and where to read about Axiovarn.",
  sources: [],
  checked: "2026-12-02",
  blocks: [
    { h: "ME OS is being retired", p: [meOsRetirement.statement] },
    {
      h: "Where to go",
      p: ["Axiovarn is a separate project. See the status page for what it does today."],
    },
  ],
};
