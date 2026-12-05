// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "target",
  title: "Target and roadmap",
  summary:
    "Who Axiovarn is meant for, the hardware it is designed around, and the release gates. All of it is a plan.",
  sources: ["docs/TARGET.md", "docs/ROADMAP.md"],
  checked: "2026-12-02",
  blocks: [
    {
      h: "Audience",
      p: [
        "Axiovarn is intended for ordinary users, gamers, developers, system administrators, enthusiasts, AI researchers and server operators.",
      ],
    },
    {
      h: "Hardware design targets",
      p: [
        "These are design targets, not verified minimums. Axiovarn has never run on physical hardware.",
      ],
      list: [
        "Four CPU cores, 8 GB of memory and 64 GB of storage.",
        "Integrated or dedicated graphics and UEFI firmware. Legacy BIOS later.",
      ],
    },
    {
      h: "Architectures",
      list: [
        "x86-64 is primary. AArch64 would be secondary and i686 eventually.",
        "Architecture specific code is meant to stay isolated.",
      ],
    },
    {
      h: "Editions",
      p: [
        "The plan names seven editions: Desktop, Gaming, Developer, AI, Server, Minimal and Legacy. They would share one core system and one package ecosystem. None exists.",
      ],
    },
    {
      h: "Release gates",
      p: [
        "The roadmap lists versions from 0.0.1 to 1.0 as release qualification gates, not limits on parallel work. Version 1.0 is meant to be a competitive, consumer ready daily driver system. It would need independent technical testing and real world daily driver testing. No date is given for any version.",
        "The status column of the repository's roadmap file is not kept in step with the work. The milestones page and the status page are more current.",
      ],
      list: [
        "0.0.1 a bootable original kernel, 0.0.2 an interactive console and memory management, 0.0.3 multitasking and executable loading.",
        "0.1 a functional Unix-like terminal environment, 0.2 persistent storage, networking, Bash and Zsh, 0.3 an installable graphical system.",
        "0.4 useful Linux application compatibility, 0.5 useful Windows application compatibility, 0.6 accelerated graphics and local AI.",
        "0.7 gaming and everyday productivity, 0.8 comprehensive settings and a software center, 0.9 a public beta, 1.0 the daily driver system.",
      ],
    },
    {
      h: "What counts as success",
      p: [
        "Axiovarn is meant to boot in QEMU and on real hardware, install safely, run tested Linux and Windows applications and local AI, and pass independent and daily driver testing. Today the kernel boots in QEMU. The status page lists the other checks that have run.",
      ],
    },
  ],
};
