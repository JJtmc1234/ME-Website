// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "storage",
  title: "Storage and AxiFS",
  summary:
    "The planned native filesystem AxiFS is a draft specification only. The virtio block driver has run in QEMU test runners.",
  sources: ["docs/AXFS-SPEC.md", "docs/AXFS-LINUX.md", "docs/VIRTIO.md", "docs/STATUS.md"],
  checked: "2026-12-02",
  blocks: [
    {
      h: "In words",
      p: [
        "Axiovarn has no storage that a user could rely on. There is no installer and no real storage driver. AxiFS, the planned native filesystem, exists only as a draft specification. Everything here is QEMU only, never on physical hardware.",
      ],
    },
    {
      h: "AxiFS",
      p: [
        "AxiFS is the name chosen for the native Axiovarn filesystem. The repository holds a draft specification of the on-disk format, version 0. It is provisional and has not yet been approved by the project owner. Nothing in it has been implemented in the source tree. There is no driver and no formatting tool.",
        "Version 0 images are test images only. No compatibility is promised until a format version 1 is declared. Some on-disk identifiers keep an older spelling of the name until that is confirmed.",
      ],
      list: [
        "The specification covers the byte layout, the rules that keep a volume consistent, the checks a verifier would run, and how the format would fit the kernel's filesystem interface.",
        "It includes test vectors that were computed on a host with a throwaway script. They are not yet reproducible from the repository.",
        "No physical disk is formatted, probed for writing or mounted by anything in the specification.",
      ],
    },
    {
      h: "AxiFS on Linux",
      p: [
        "A plan exists for a loadable Linux kernel module that would read and write AxiFS volumes on a development machine, so the format can be tested from outside Axiovarn. It is a plan. Nothing has been built or run. The module would be read only first, then read and write, each verified on disposable images.",
      ],
    },
    {
      h: "virtio devices",
      p: [
        "For virtual machines, the kernel has a common virtio layer and a block driver. They follow virtio 1.x over PCI, with split virtqueues, polling only, one CPU at a time, and no interrupts.",
        "The block driver has passed in QEMU test runners in several modes: read write, read only, no device and a foreign prefill. It is linked into the default kernel, but nothing calls it at boot. A virtio network frames self test has also run in a QEMU runner.",
      ],
    },
    {
      h: "Not working",
      list: [
        "No installer.",
        "No real storage drivers. The NVMe driver has no flush.",
        "No persistent root filesystem. The prototype milestones use an in memory root and an initramfs.",
        "No networking beyond the self tests.",
      ],
    },
  ],
};
