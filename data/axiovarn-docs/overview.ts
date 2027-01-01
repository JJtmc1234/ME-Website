// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "overview",
  title: "What Axiovarn is",
  summary:
    "An original Unix-like operating system by Multiverse Enterprises. A prototype that runs in QEMU only.",
  sources: ["README.md", "docs/TARGET.md", "docs/PHILOSOPHY.md"],
  checked: "2026-12-02",
  blocks: [
    {
      h: "In one paragraph",
      p: [
        "Axiovarn is an operating system with an original kernel, written by Multiverse Enterprises. The goal is a general purpose operating system for ordinary users, gamers, developers, administrators, server operators and AI researchers. That is a goal, not a description of what exists.",
        "Today Axiovarn is a prototype. It runs in QEMU only. It has never run on physical hardware. The kernel boots in QEMU. M1, M4 and M5 are recorded as passed in QEMU on main, M4 and M5 only in special builds. Since 2027-01-01 the ordinary QEMU build also starts up to a text prompt. It has no job control, no process list and no disk storage yet.",
      ],
    },
    {
      h: "What is original",
      list: [
        "The kernel is original. It is not Linux, FreeBSD or Windows NT.",
        "Existing open source components are used where their licences allow, and they keep their own notices.",
        "The boot loader is Limine, an existing project.",
      ],
    },
    {
      h: "What it is meant to be",
      p: [
        "Axiovarn is intended to be a Unix-like system with a package manager called ax, local AI as an optional feature, and no dependence on AI for ordinary computing. These are design goals. See the principles page.",
      ],
    },
    {
      h: "What it is not",
      list: [
        "Not a release. No installable image is published.",
        "Not tested on physical hardware.",
        "Not a replacement for any system you use today.",
      ],
    },
    {
      h: "Where to read next",
      p: [
        "The status page says what works today. The milestones page lists the five prototype milestones and says where each stands. The repository page links the source.",
      ],
    },
  ],
};
