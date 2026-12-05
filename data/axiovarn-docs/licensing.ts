// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "licensing",
  title: "Licensing",
  summary: "Which licence covers which part of Axiovarn, and what is still undecided.",
  sources: ["docs/LICENSING.md", "LICENSE"],
  checked: "2026-12-02",
  blocks: [
    {
      h: "Policy",
      list: [
        "Original kernel: GPL-3.0-only, plus a syscall exception once adopted.",
        "Original system libraries: LGPL-3.0-only.",
        "Original development tools: MIT.",
        "Third-party components: their upstream licences, with their notices kept.",
      ],
    },
    {
      h: "The syscall exception is a draft",
      p: [
        "The intent is that proprietary user space programs can run on Axiovarn and use ordinary system calls. The exception must not cover proprietary kernel modules or changes to GPL covered kernel code. It is drafted, not adopted, and it still needs review. Do not read the kernel's licence as including it.",
      ],
    },
    {
      h: "No release",
      p: [
        "No release or installable image is published. The licence notices and source availability statements that a distributed image would need are still being prepared. Do not treat any build as ready to redistribute.",
      ],
    },
    {
      h: "Source files",
      p: ["Original files carry an SPDX licence identifier line. Imported code keeps its own notices and is listed in the repository's third party document."],
    },
  ],
};
