// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "repository",
  title: "Repository and contributing",
  summary: "Where the source is, how it is laid out, and where to follow progress.",
  sources: ["README.md", "docs/STATUS.md", "docs/DONE.md", "TODO.md"],
  checked: "2026-12-02",
  blocks: [
    {
      h: "Source",
      p: [
        "The source is on GitHub at https://github.com/JJtmc1234/Axiovarn. The repository holds the kernel, the boot configuration, userspace programs, tools, tests and the documents these pages were written from.",
      ],
    },
    {
      h: "Layout",
      list: [
        "kernel: the original kernel.",
        "boot: boot loader configuration.",
        "userspace: programs that would run on top of the kernel, and the root filesystem layout.",
        "tools and scripts: build, check and release tools.",
        "tests: host tests, QEMU tests and the prototype milestone checks.",
        "docs: design notes, status, roadmap and research.",
        "configs, Kconfig and Makefile: the build configuration.",
        "third_party: vendored third party notices.",
        "LICENSE and LICENSES: licence texts.",
      ],
    },
    {
      h: "Following progress",
      p: [
        "The status file says what works. The list of completed tasks records what was finished. The task registry lists what is open. If this site and the repository disagree, the repository is right.",
      ],
    },
    {
      h: "Contributing",
      p: [
        "The repository has no contributing guide yet. Read its documents first, and expect that the layout and rules may change.",
      ],
    },
  ],
};
