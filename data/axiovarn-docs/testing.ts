// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "testing",
  title: "How results are checked",
  summary:
    "Every result is labelled by how it was checked. Tests that never ran are written as not run, never as passed.",
  sources: ["docs/PROTOTYPE.md", "docs/KNOWN-LIMITATIONS.md"],
  checked: "2026-12-02",
  blocks: [
    {
      h: "Evidence labels",
      p: ["Results in the repository carry one of these labels. A label says how far the check went, and nothing else."],
      list: [
        "HOST-TESTED: the code ran as a program on an ordinary computer. It was not run inside the kernel.",
        "MOCK: the code ran against a stand-in for hardware or for another part of the system.",
        "QEMU-TESTED: the code ran inside a QEMU virtual machine and the result was read from the guest.",
        "NOT RUN: written, not executed. Never counted as a pass.",
      ],
    },
    {
      h: "QEMU only",
      p: [
        "Operating system tests run inside QEMU, with the display off and the output on a serial log. Experimental builds are never installed on a real machine.",
      ],
    },
    {
      h: "Serial markers",
      p: [
        "A test suite prints a line that begins AXV-TEST BEGIN, then one PASS or FAIL line per check, then a line that begins AXV-TEST END with the counts. A host tool reads the serial log and decides the result.",
      ],
      code: "AXV-TEST BEGIN proto.m1\nAXV-TEST PASS proto.m1.mount\nAXV-TEST END proto.m1 pass=<P> fail=<F> skip=<S>",
    },
    {
      h: "No faked results",
      list: [
        "A marker printed by a stub is not a pass.",
        "Cases that timed out or were not run are not counted as passes.",
        "Interim code is labelled interim in the code and in the test output.",
      ],
    },
  ],
};
