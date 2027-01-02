import { unstable_cache } from "next/cache";
import { NotionAPI } from "notion-client";
import { getBlockValue, getPageTableOfContents, uuidToId } from "notion-utils";
import type { ComponentProps } from "react";
import { NotionRenderer } from "react-notion-x";

import ContentsList, {
  type ContentsEntry,
} from "@/app/writing/[slug]/components/contents-list";
import NotionRendererClient from "@/app/writing/[slug]/components/notion-renderer";

type RecordMap = ComponentProps<typeof NotionRenderer>["recordMap"];

/** Everything that Notion returns for one page. */
type NotionPageData = Awaited<ReturnType<NotionAPI["getPage"]>>;

/**
 * Converts text to a URL-friendly slug.
 *
 * @param text - The text to convert.
 * @returns A URL-friendly slug.
 */
const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

/**
 * Fetches a Notion page using the provided page ID.
 *
 * @param pageId - The ID of the Notion page.
 * @returns The Notion page record map.
 */
async function fetchNotionPage(pageId: string) {
  const notion = new NotionAPI({
    // Only the tests set this. Without it, the client uses the real Notion API.
    apiBaseUrl: process.env.NOTION_API_BASE_URL,
    // TODO: Remove after https://github.com/khaykingleb/website/issues/85.
    ofetchOptions: {
      headers: { "User-Agent": "khaykingleb.com" },
    },
  });
  return notion.getPage(pageId);
}

const getNotionPage = unstable_cache(fetchNotionPage, ["notionPage"], {
  revalidate: 60,
});

/**
 * Lists the headings of a Notion page with a unique slug for each.
 *
 * @param recordMap - The Notion page record map.
 * @returns The contents entries in document order.
 */
function buildContentsEntries(recordMap: NotionPageData): ContentsEntry[] {
  const pageId = Object.keys(recordMap.block)[0];
  const pageBlock = getBlockValue(recordMap.block[pageId]);

  if (!pageBlock || pageBlock.type !== "page") {
    return [];
  }

  const headings = getPageTableOfContents(pageBlock, recordMap);
  const countBySlug = new Map<string, number>();
  const entries: ContentsEntry[] = [];
  let section = 0;

  for (const { id, text, indentLevel } of headings) {
    if (!text) continue;
    if (indentLevel === 0) section += 1;

    const baseSlug = slugify(text);
    const count = (countBySlug.get(baseSlug) ?? 0) + 1;
    countBySlug.set(baseSlug, count);

    entries.push({
      headingId: id.replace(/-/g, ""),
      slug: count === 1 ? baseSlug : `${baseSlug}-${count}`,
      text,
      level: indentLevel,
      section,
    });
  }
  return entries;
}

/**
 * Builds styles that keep the space of each image free until it loads.
 *
 * Without them, the images push the text down one by one while they load, and a
 * link to a heading ends at the wrong place.
 *
 * @param recordMap - The Notion page record map.
 * @returns The CSS rules, one for each image.
 */
function buildImageSpaceStyles(recordMap: NotionPageData) {
  const rules: string[] = [];
  for (const entry of Object.values(recordMap.block)) {
    const block = getBlockValue(entry);
    if (block?.type !== "image") continue;

    const heightPerWidth = block.format?.block_aspect_ratio;
    // Notion does not know the size of every image.
    if (!heightPerWidth) continue;

    const imageSelector = `.notion-block-${uuidToId(block.id)} img`;
    rules.push(`${imageSelector} { aspect-ratio: 1 / ${heightPerWidth}; }`);
  }
  return rules.join("\n");
}

/**
 * Links to the main sections, above the article on small screens. Subsections are
 * left out, because in a long post they would fill more than one screen.
 *
 * @param entries - The contents entries in document order.
 * @returns The SectionLinks component, or null for a post without headings.
 */
const SectionLinks = ({ entries }: { entries: ContentsEntry[] }) => {
  if (entries.length === 0) return null;

  return (
    <nav
      aria-labelledby="contents-heading"
      className={`
        mt-8
        lg:hidden
      `}
    >
      <h2
        id="contents-heading"
        className="font-heading text-[22px] font-semibold tracking-tight"
      >
        Contents
      </h2>
      <ul className="mt-3 space-y-2.5 text-base leading-snug">
        {entries
          .filter(({ level }) => level === 0)
          .map(({ headingId, slug, text }) => (
            <li key={headingId}>
              <a
                href={`#${slug}`}
                className={`
                  text-base-content/60 transition-colors
                  hover:text-accent
                `}
              >
                {text}
              </a>
            </li>
          ))}
      </ul>
    </nav>
  );
};

/**
 * Renders a Notion page using the provided page ID.
 *
 * @param notionPageId - The ID of the Notion page to render.
 * @returns The rendered Notion page component.
 */
export default async function NotionPage({
  notionPageId,
}: {
  notionPageId: string;
}) {
  const recordMap = await getNotionPage(notionPageId);
  const entries = buildContentsEntries(recordMap);
  const slugByHeadingId = Object.fromEntries(
    entries.map(({ headingId, slug }) => [headingId, slug]),
  );

  return (
    <>
      <style>{buildImageSpaceStyles(recordMap)}</style>
      <ContentsList entries={entries} />
      <SectionLinks entries={entries} />
      <NotionRendererClient
        recordMap={recordMap as unknown as RecordMap}
        slugByHeadingId={slugByHeadingId}
      />
    </>
  );
}
