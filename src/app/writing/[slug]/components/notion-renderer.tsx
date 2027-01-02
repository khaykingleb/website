"use client";

import dynamic from "next/dynamic";
import type { ComponentProps } from "react";
import { useEffect } from "react";
import { NotionRenderer } from "react-notion-x";

type RecordMap = ComponentProps<typeof NotionRenderer>["recordMap"];

const Code = dynamic(() =>
  import("react-notion-x/build/third-party/code").then(async (m) => {
    await Promise.all([
      // @ts-expect-error: language files don't ship with types
      import("prismjs/components/prism-python"),
      // @ts-expect-error: language files don't ship with types
      import("prismjs/components/prism-rust"),
      // @ts-expect-error: language files don't ship with types
      import("prismjs/components/prism-bash"),
      // @ts-expect-error: language files don't ship with types
      import("prismjs/components/prism-hcl"),
      // @ts-expect-error: language files don't ship with types
      import("prismjs/components/prism-yaml"),
    ]);
    return m.Code;
  }),
);

const Collection = dynamic(() =>
  import("react-notion-x/build/third-party/collection").then(
    (m) => m.Collection,
  ),
);

const Equation = dynamic(() =>
  import("react-notion-x/build/third-party/equation").then((m) => m.Equation),
);

const Pdf = dynamic(
  () => import("react-notion-x/build/third-party/pdf").then((m) => m.Pdf),
  { ssr: false },
);

/**
 * Makes the links to headings readable, and opens the page at the linked heading.
 *
 * @param slugByHeadingId - The slug of each heading, by its Notion id without
 *   dashes.
 */
function useReadableHeadingLinks(slugByHeadingId: Record<string, string>) {
  useEffect(() => {
    // Notion links to headings by id. This turns "#5987cc69..." into "#spectrograms".
    for (const [headingId, slug] of Object.entries(slugByHeadingId)) {
      const anchor = document.getElementById(headingId);
      if (anchor?.classList.contains("notion-header-anchor")) {
        anchor.id = slug;
      }

      document
        .querySelector(`a.notion-hash-link[href="#${headingId}"]`)
        ?.setAttribute("href", `#${slug}`);
    }

    // The browser cannot find the heading on its own, because the page arrives with
    // the ids from Notion.
    const { hash } = window.location;
    if (hash) {
      setTimeout(() => {
        document
          .getElementById(hash.substring(1))
          ?.scrollIntoView({ behavior: "instant" });
      }, 50);
    }
  }, [slugByHeadingId]);
}

/**
 * Renders a Notion page with readable links to its headings.
 *
 * @param recordMap - The Notion page record map.
 * @param slugByHeadingId - The slug of each heading, by its Notion id without
 *   dashes.
 * @returns The rendered Notion content.
 */
export default function NotionRendererClient({
  recordMap,
  slugByHeadingId,
}: {
  recordMap: RecordMap;
  slugByHeadingId: Record<string, string>;
}) {
  useReadableHeadingLinks(slugByHeadingId);

  return (
    <NotionRenderer
      recordMap={recordMap}
      fullPage
      disableHeader
      components={{ Code, Collection, Equation, Pdf }}
      mapPageUrl={(pageId) => {
        const headingId = pageId.replace(/-/g, "");
        return `#${slugByHeadingId[headingId] ?? headingId}`;
      }}
    />
  );
}
