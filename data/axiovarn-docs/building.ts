// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "building",
  title: "Building and running",
  summary:
    "How to build the kernel and boot it in QEMU on a development machine. QEMU only. Never on a real machine.",
  sources: ["docs/BUILDING.md", "Makefile"],
  checked: "2026-12-02",
  blocks: [
    {
      h: "Read this first",
      p: [
        "Everything builds on the host and boots only in QEMU. Nothing in the build touches a disk. Do not install an experimental build on a physical machine.",
      ],
    },
    {
      h: "What you need",
      p: [
        "A host with clang, ld.lld, xorriso, the Limine boot loader and its data files, QEMU, OVMF, python3 and GNU make 4.3 or newer. This command lists any that are missing and exits with an error if one is:",
      ],
      code: "make doctor",
    },
    {
      h: "Build the ISO",
      p: [
        "With no configuration present, this writes one from the default x86-64 profile and builds the ISO at build/axiovarn.iso. It never overwrites an existing configuration. A plain make only prints help.",
      ],
      code: "make all",
    },
    {
      h: "Run it in QEMU",
      p: [
        "This boots the ISO in QEMU with no display. A guest that passes makes QEMU exit with status 33. That status is how the test harness reads a pass.",
      ],
      code: "make run\nmake test",
    },
    {
      h: "More targets",
      p: [
        "make help lists every target and variable. make release builds, tests and packages a release directory. It is a build tool. No release has been published.",
      ],
      code: "make help",
    },
  ],
};
