import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "milestones",
  title: "Prototype milestones M1 to M5",
  summary:
    "The five steps from a booting kernel to an interactive shell. None of the five is recorded as passed yet.",
  sources: ["docs/PROTOTYPE.md"],
  checked: "2026-11-30",
  blocks: [
    {
      h: "The goal",
      p: [
        "The goal for the prototype is an interactive Axiovarn in QEMU. That means a bootable ISO, a shell on the serial console, keyboard and serial input, user mode, a root filesystem, loading programs, basic Unix commands, creating processes, and persistent storage where ready.",
        "None of the five is recorded as passed on the main branch. Guest evidence for some of them exists only on scratch trees that are not merged, and this page does not count it.",
      ],
    },
    {
      h: "M1: the kernel alone",
      p: ["Status: not recorded as passed yet."],
      list: [
        "No user programs. The kernel mounts an in memory root and unpacks an uncompressed initramfs.",
        "It lists the contents and prints a file.",
        "Passes only if the listing contains the init program and the test file, and the printed text equals the fixed text of the file.",
      ],
    },
    {
      h: "M2: a first user mode program",
      p: ["Status: not recorded as passed yet."],
      list: [
        "A first program runs in user mode and reads a file through real system calls: open, read, fstat, close.",
        "It writes the contents to the console.",
      ],
    },
    {
      h: "M3: starting a program",
      p: ["Status: not recorded as passed yet."],
      list: [
        "The first program forks. The child executes a static program from the root filesystem.",
        "The parent waits and sees the child's exit status.",
      ],
    },
    {
      h: "M4: a shell command and a Unix command",
      p: ["Status: not recorded as passed yet."],
      list: [
        "The dash shell runs a command that prints the word hi.",
        "toybox lists the root directory and the expected entries appear.",
        "The checks are named echo, ls and exit. The guest must report three passes and no failures or skips.",
      ],
    },
    {
      h: "M5: an interactive shell",
      p: ["Status: not recorded as passed yet. The pass rule below has been written down and has not run on any guest."],
      list: [
        "Text typed over the serial console is answered by dash.",
        "The guest prints the begin and end markers for the suite with no failures and no skips, and the checks named setsid and shell_exit pass.",
        "The serial output contains the whole lines AXV-SHELL READY, hi and axv-42. The exit command is typed last.",
        "The guest does not exit by itself, because the shell is interactive. A host tool reads the serial log and decides the result.",
      ],
    },
    {
      h: "How a milestone passes",
      p: [
        "Each milestone prints marker lines on the serial console. A marker printed by a stub is not a pass. See the testing page.",
      ],
    },
  ],
};
