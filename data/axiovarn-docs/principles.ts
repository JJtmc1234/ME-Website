// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises
import type { AxDoc } from "@/data/axiovarn-docs";

export const doc: AxDoc = {
  slug: "principles",
  title: "Principles",
  summary: "The rules Axiovarn is designed around. They are design goals, and most are not yet testable.",
  sources: ["docs/PHILOSOPHY.md"],
  checked: "2026-12-02",
  blocks: [
    {
      h: "The computer belongs to its owner",
      p: ["Everything below follows from that. These are design goals written in the project's philosophy file. Axiovarn is a prototype, so most of them describe intent, not shipped behaviour."],
    },
    {
      h: "Design goals",
      list: [
        "Everything is customizable.",
        "Everything is a file wherever technically practical.",
        "No forced updates and no forced reboots.",
        "No mandatory online accounts and no mandatory activation.",
        "No advertisements.",
        "No mandatory telemetry. Telemetry is intended to be opt in, with level 0 (none) as the default.",
        "No silently overwritten configurations. A package update that conflicts with a user's configuration is intended to offer an interactive merge and keep the user's file if declined.",
        "No artificially restricted administrative access, and no application that an administrator cannot uninstall.",
        "No unnecessary proprietary dependencies and no artificial hardware restrictions.",
      ],
    },
    {
      h: "AI is optional",
      p: [
        "Ordinary computing never depends on AI. AI is intended to be a subsystem that can be switched off completely, with the modes disabled, assistant, integrated and autonomous. Model inference does not need to run in kernel space.",
        "Local AI is a major planned feature. It does not exist yet.",
      ],
    },
    {
      h: "Security",
      p: ["Secure defaults stay, and the owner can always change them. Windows compatibility, if it is ever added, does not mean adopting Windows' restrictive design philosophy."],
    },
  ],
};
