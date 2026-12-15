// SPDX-License-Identifier: LGPL-3.0-or-later
// Copyright (c) 2026 Multiverse Enterprises

import type { ComponentProps } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Renders book Markdown as React elements.
 *
 * Three decisions, all on purpose:
 *
 * - Raw HTML is never rendered. react-markdown ignores it unless a plugin is
 *   added, and none is. The book is pulled from another repository on every
 *   build, so what it contains is not reviewed here.
 * - Links go through react-markdown's default URL filter, which drops
 *   javascript: and other script schemes. External links get rel noopener.
 * - Headings are shifted down one level. The page header supplies the single
 *   h1, and the book's own `###` becomes an h2, so the export check on heading
 *   order and h1 count keeps passing.
 */

type Props<T extends keyof React.JSX.IntrinsicElements> = ComponentProps<T> & { node?: unknown };

/** react-markdown passes its syntax tree as `node`. It is not a DOM attribute. */
function strip<T extends { node?: unknown }>(props: T): Omit<T, "node"> {
  const rest = { ...props };
  delete rest.node;
  return rest;
}

function heading(Tag: "h2" | "h3" | "h4" | "h5", size: string) {
  return function Heading(props: Props<"h2">) {
    const { children, ...rest } = strip(props);
    return (
      <Tag {...rest} className={`mt-10 font-medium ${size}`}>
        {children}
      </Tag>
    );
  };
}

export function BookMarkdown({ children }: { children: string }) {
  return (
    <div className="book max-w-3xl text-sm leading-relaxed text-muted">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: heading("h2", "text-xl text-text"),
          h2: heading("h2", "text-xl text-text"),
          h3: heading("h2", "text-lg text-text"),
          h4: heading("h3", "text-base text-text"),
          h5: heading("h4", "text-sm text-text"),
          h6: heading("h5", "text-sm text-text"),
          p: (props: Props<"p">) => <p {...strip(props)} className="mt-4" />,
          ul: (props: Props<"ul">) => (
            <ul {...strip(props)} className="mt-4 list-disc space-y-1.5 pl-5" />
          ),
          ol: (props: Props<"ol">) => (
            <ol {...strip(props)} className="mt-4 list-decimal space-y-1.5 pl-5" />
          ),
          blockquote: (props: Props<"blockquote">) => (
            <blockquote {...strip(props)} className="mt-4 border-l-2 border-line pl-4" />
          ),
          hr: () => <hr className="mt-8 border-line" />,
          a: (props: Props<"a">) => {
            const { href, children: kids, ...rest } = strip(props);
            const external = typeof href === "string" && /^https?:\/\//.test(href);
            return (
              <a
                {...rest}
                href={href}
                className="underline"
                {...(external ? { rel: "noopener noreferrer" } : {})}
              >
                {kids}
              </a>
            );
          },
          pre: (props: Props<"pre">) => (
            <pre
              {...strip(props)}
              tabIndex={0}
              className="panel mt-4 overflow-x-auto p-4 font-mono text-xs leading-relaxed text-text"
            />
          ),
          code: (props: Props<"code">) => {
            const { className, ...rest } = strip(props);
            // Fenced blocks arrive with a language class or inside a <pre>.
            // Inline code gets the small chip.
            return className ? (
              <code {...rest} className={className} />
            ) : (
              <code {...rest} className="font-mono text-[0.85em] text-text" />
            );
          },
          table: (props: Props<"table">) => (
            <div className="mt-4 overflow-x-auto" tabIndex={0}>
              <table {...strip(props)} className="w-full border-collapse text-left text-xs" />
            </div>
          ),
          th: (props: Props<"th">) => (
            <th {...strip(props)} className="border border-line px-3 py-2 font-medium text-text" />
          ),
          td: (props: Props<"td">) => (
            <td {...strip(props)} className="border border-line px-3 py-2 align-top" />
          ),
        }}
      >
        {children}
      </Markdown>
    </div>
  );
}
