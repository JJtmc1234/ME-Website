import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "status",
  title: "Status today",
  summary:
    "What Axiovarn does today, what it does not, and how each statement was checked. A prototype that runs in QEMU only.",
  sources: ["docs/STATUS.md", "docs/PROTOTYPE.md", "docs/DONE.md", "docs/KNOWN-LIMITATIONS.md"],
  checked: "2026-11-30",
  blocks: [
    {
      h: "In words",
      p: [
        "Axiovarn is a kernel prototype that boots in QEMU. It has never run on physical hardware. None of the five prototype milestones, M1 to M5, is recorded as passed on the main branch of the repository.",
        "Nothing on this page is a live feed. It was checked against the repository on 2026-11-30, and the repository moves faster than this page.",
      ],
    },
    {
      h: "Verified in QEMU, by label",
      list: [
        "QEMU-TESTED, headless, 2026-11-30: the boot smoke test, the BIOS and UEFI kernel smoke tests and an SMP test pass. The kernel prints its banner and halts.",
        "QEMU-TESTED earlier, in test runners: spinlocks, hardened panic handling, ring 3 entry, per-CPU data, a user preemption test and a kernel stack randomisation test.",
        "QEMU-TESTED in runner modes only: the virtio block driver and a virtio network frames self test. The block driver is linked into the default kernel, but nothing calls it at boot.",
      ],
    },
    {
      h: "Tested on a host only, or planned",
      p: [
        "The ax package manager tools, the host test and gate tooling, the filesystem and system call layers and most other subsystems exist as tested code or as plans. They are not running guests. A test on a host does not show that the code works inside the kernel.",
        "Evidence for some milestones exists only on scratch trees that are not merged into main. This page does not count it.",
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
