// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "architecture",
  title: "Architecture",
  summary:
    "The design Axiovarn is built toward, and how much of it exists. Almost all of it is still a plan.",
  sources: ["docs/ARCHITECTURE.md", "docs/boot.md", "docs/STATUS.md", "docs/PROTOTYPE.md"],
  checked: "2026-12-02",
  blocks: [
    {
      h: "How to read this page",
      p: [
        "The architecture below is the design the project has agreed on. It describes intent. Each part is marked as it stands on 2026-12-02: verified in a guest, host-tested code only, or plan. The kernel boot and milestones M1, M4 and M5 are recorded as verified in a guest.",
      ],
    },
    {
      h: "Kernel",
      list: [
        "Original modular monolithic kernel with a minimal core. Drivers would be loaded as modules, and boot critical code built in. Kernel and modules run in ring 0 and applications in ring 3. Status: the kernel boots in QEMU and prints a banner. Ring 3 entry and a user preemption test have run in QEMU test runners. A shell ran on the serial console in the M5 gate, in a special build. A shell command and a file listing ran in the M4 gate, in a special build.",
        "Languages: C and assembly, with Rust and C++ where appropriate, and Python for tooling. Status: C and assembly exist.",
      ],
    },
    {
      h: "Boot",
      list: [
        "Limine first, an original UEFI boot loader later, and legacy BIOS eventually. Status: Limine boots the kernel in QEMU with UEFI and with BIOS firmware. The original boot loader is a plan.",
      ],
    },
    {
      h: "Compatibility",
      list: [
        "Linux system calls beside native ones, with ELF loading and dynamic linking. Any compatibility claim would need executable tests. Status: host-tested code and plans. The M4 gate ran static programs through exec in a special build.",
        "Windows applications through Wine, mostly outside the kernel. Status: plan.",
        "musl as the first C library, glibc for Linux compatibility, and an original library later. Status: musl is used to build the prototype programs on a host. They ran in a guest in the M4 gate, in a special build.",
      ],
    },
    {
      h: "Filesystem and system layout",
      list: [
        "A virtual filesystem layer with a native filesystem and support planned for ext4, Btrfs, NTFS, FAT32, exFAT, ISO 9660 and tmpfs. Status: an in memory root and an initramfs unpacker have run in QEMU (milestone M1). The rest is host-tested code or plan.",
        "A mutable system with automatic snapshots and recovery, and hardware, configuration and services exposed as files. Status: plan.",
      ],
    },
    {
      h: "System software",
      list: [
        "An original init and an original package manager called ax. Status: plan, with some code and documents in the repository.",
        "Wayland first for graphics and PipeWire first for audio, with original components possible later. Status: research notes only.",
        "Structured JSONL logging, crash recovery per application, and fine grained privileges. Human controlled recovery and shutdown would stay outside any AI's authority. Status: plan.",
        "Zsh as the default shell, Bash for scripts, and free choice. Status: plan. The prototype uses dash and toybox.",
      ],
    },
    {
      h: "AI",
      p: [
        "How AI integrates at system level is an open decision in the project's records. Ordinary computing never depends on it.",
      ],
    },
  ],
};
