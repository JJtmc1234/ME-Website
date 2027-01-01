// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "status",
  title: "Status today",
  summary:
    "What Axiovarn does today, what it does not, and how each statement was checked. A prototype that runs in QEMU only.",
  sources: ["docs/STATUS.md", "docs/PROTOTYPE.md", "docs/DONE.md", "docs/KNOWN-LIMITATIONS.md"],
  checked: "2026-12-02",
  blocks: [
    {
      h: "In words",
      p: [
        "Axiovarn is a kernel prototype that boots in QEMU. It has never run on physical hardware. M1, M4 and M5 are recorded as passed on the main branch of the repository, M4 and M5 only in special builds. Since 2027-01-01 the ordinary QEMU build also starts up to a text prompt. It has no job control, no process list and no disk storage yet.",
        "Nothing on this page is a live feed. The milestone results were checked against the repository on 2027-01-01 and the rest on 2026-12-02, and the repository moves faster than this page.",
      ],
    },
    {
      h: "Verified in QEMU, by label",
      list: [
        "QEMU-TESTED, milestone M1: 22 of 22 boots as required, with UEFI and BIOS firmware, KVM and a split interrupt controller. The kernel mounts an in memory root, unpacks an initramfs, lists it and prints a file. Not run: SMP, TCG, the rich profile, the default interrupt controller.",
        "QEMU-TESTED, milestone M4, 2027-01-01: twice each with UEFI and BIOS firmware, plus a negative control that failed as it should. The first recorded pass, once, by one runner: The shell ran echo hi, toybox listed the root directory and the exit check passed, with three passes and no failures or skips. Both negative controls failed as required. It needs a special build. Not run: the gate repeated, TCG, SMP, real hardware. One known gap: a hand loaded page table in the first user program setup.",
        "QEMU-TESTED, milestone M5, 2026-12-23: a shell on the serial console answered typed text, in a special build with UEFI and KVM. One passing boot and one wrong answer control.",
        "QEMU-TESTED, headless, 2026-12-02: the boot smoke test, the BIOS and UEFI kernel smoke tests and an SMP test pass. The kernel prints its banner and halts.",
        "QEMU-TESTED earlier, in test runners: spinlocks, hardened panic handling, ring 3 entry, per-CPU data, a user preemption test and a kernel stack randomisation test.",
        "QEMU-TESTED in runner modes only: the virtio block driver and a virtio network frames self test. The block driver is linked into the default kernel, but nothing calls it at boot.",
      ],
    },
    {
      h: "Tested on a host only, or planned",
      p: [
        "The ax package manager tools, the host test and gate tooling, the filesystem and system call layers and most other subsystems exist as tested code or as plans. They are not running guests. A test on a host does not show that the code works inside the kernel.",
        "M2 and M3 have no gate of their own. The M4 gate exercises their paths: starting a program and waiting for it.",
      ],
    },
    {
      h: "Not working or unverified",
      list: [
        "The installer and the desktop.",
        "Networking beyond the self tests.",
        "Real storage drivers. The NVMe driver has no flush.",
        "AxiFS is a draft format specification only. There is no driver and no formatting tool.",
        "AI features.",
        "All hardware support.",
      ],
    },
    {
      h: "Known limitations",
      list: [
        "Tested only in QEMU. No testing on real hardware.",
        "No installer. A build must not be installed on a physical disk.",
        "x86-64 is the only architecture built and tested. AArch64 and i686 are experimental or design only.",
        "Cases that timed out or were not run are not counted as passes.",
      ],
    },
    {
      h: "Where to check",
      p: ["The repository's status file and its list of completed tasks are the source for this page. If they disagree with this page, they win."],
    },
  ],
};
