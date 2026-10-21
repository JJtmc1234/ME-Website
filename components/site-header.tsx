// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises

"use client";

import { AccountMenu } from "./account-menu";
import { useSession } from "./session-provider";

import { useRef } from "react";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { primaryNav, secondaryNav, accountNav, site } from "@/data/site";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const {account,ready}=useSession();
  const menu = useRef<HTMLDetailsElement>(null);

  const linkClass = (href: string) =>
    [
      "rounded-sm px-1 py-1 text-sm transition-colors",
      isActive(pathname, href)
        ? "text-text"
        : "text-muted hover:text-text",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 sm:gap-4 py-3 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label={`${site.name} home`}
        >
          <Image src="/images/me-mark.svg" width={36} height={36} alt="" className="shrink-0" />
          <span className="hidden text-sm font-medium tracking-tight text-text xl:inline">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden items-center gap-4 xl:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={linkClass(item.href)}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Account" className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
          <AccountMenu />
        </nav>

        {/* A `details` element, so the menu opens and closes without state.
            Following a link inside it is the one thing it cannot do by itself:
            App Router navigation does not reload the page, so the panel stays
            open on top of the page it just took you to and has to be dismissed
            by hand. Closing it on the way out is what the ref is for. */}
        <details ref={menu} className="group relative xl:hidden">
          <summary
            className="flex cursor-pointer list-none items-center gap-2 rounded-sm border border-line px-3 py-1.5 text-sm text-muted marker:content-none"
            aria-label="Toggle navigation menu"
          >
            Menu
            <span aria-hidden className="text-faint transition-transform group-open:rotate-180">
              ▾
            </span>
          </summary>
          <nav
            aria-label="Primary mobile"
            className="absolute right-0 mt-2 w-56 border border-line bg-surface p-2 shadow-xl shadow-black/40"
          >
            {[...primaryNav, ...(account?secondaryNav.filter(item=>item.href!=="/portal"):secondaryNav), ...(account?[{href:"/portal",label:"My account"}]:ready?accountNav:[])].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-sm px-3 py-2 text-sm text-muted hover:bg-surface-2 hover:text-text"
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                // On the click rather than on the path changing, because tapping
                // the page you are already on does not change the path and would
                // leave the menu sitting there.
                onClick={() => {
                  if (menu.current) menu.current.open = false;
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
