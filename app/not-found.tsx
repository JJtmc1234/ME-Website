// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises

import Link from "next/link";
import { Container } from "@/components/primitives";

export default function NotFound() {
  return (
    <Container className="py-28">
      <p className="label">Error 404</p>
      <h1 className="mt-4 text-4xl font-medium">This route does not exist.</h1>
      <p className="mt-4 max-w-xl text-muted">
        Renamed, or never built.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block border border-line px-5 py-2.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-text"
      >
        Back to the homepage
      </Link>
    </Container>
  );
}
