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
        "Axiovarn is a prototype. It runs in QEMU only. It has never run on physical hardware. Of five prototype milestones, only the first, M1, has run in a virtual machine. M2 to M5 have not.",
        "Nothing on this page is a live feed. It was checked against the repository on 2026-11-30, and the repository moves faster than this page.",
      ],
    },
    {
      h: "What has run in a virtual machine",
      list: [
        "The original kernel boots through the Limine boot loader, in QEMU with UEFI firmware and with legacy BIOS firmware, and prints a banner.",
        "M1: the kernel mounts an in memory root, unpacks an uncompressed initramfs, lists it and prints the contents of one file.",
      ],
    },
    {
      h: "What exists only as code that was tested on a host, or as a plan",
      p: [
        "Interrupts, parts of the memory manager, filesystems, system calls, process creation and user programs exist as source code. Where tests exist, many run on the host and not in a guest. A test on a host does not show that the code works inside the kernel.",
      ],
    },
    {
      h: "Known limitations",
      list: [
        "Tested only in QEMU. No testing on real hardware.",
        "No installer. A build must not be installed on a physical disk.",
        "No networking, no persistent storage and no graphical environment in the default image.",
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
