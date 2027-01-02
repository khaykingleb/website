"use client";

import { useEffect, useState } from "react";

/**
 * A heading in the contents list. Level 0 is a main section, and `section` counts
 * them. Subheadings have the number of the section they are in.
 */
export interface ContentsEntry {
  headingId: string;
  slug: string;
  text: string;
  level: number;
  section: number;
}

/**
 * How far below the top of the screen a heading can be and still be highlighted.
 *
 * A click on a link puts the heading 54 pixels below the top, so this must be
 * slightly more. With much more, the next heading would be highlighted instead.
 */
const CURRENT_HEADING_OFFSET_PX = 64;

/**
 * Finds the heading that the reader is at.
 *
 * @param entries - The headings, in the order of the post.
 * @returns The position of the heading in the list. It is 0 before the first one.
 */
function findCurrentIndex(entries: ContentsEntry[]) {
  const { scrollHeight } = document.documentElement;
  const isAtPageEnd = window.scrollY + window.innerHeight >= scrollHeight - 1;
  // The last section can be too short for its heading to reach the top.
  if (isAtPageEnd) return entries.length - 1;

  const lastPassedIndex = entries.findLastIndex(({ headingId }) => {
    const heading = document.querySelector(`.notion-h[data-id="${headingId}"]`);
    if (!heading) return false;
    return heading.getBoundingClientRect().top <= CURRENT_HEADING_OFFSET_PX;
  });
  return Math.max(lastPassedIndex, 0);
}

/**
 * Contents list to the left of a post, on wide screens. It highlights the heading
 * that the reader is at, and shows subheadings only for the current section.
 *
 * The list belongs to the side column, but is rendered in the main one and then
 * moved over. The headings come from Notion and arrive late, and the logo and the
 * title must not wait for them.
 *
 * @param entries - The headings, in the order of the post.
 * @returns The ContentsList component, or null for a post without headings.
 */
export default function ContentsList({
  entries,
}: {
  entries: ContentsEntry[];
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    /** Highlights the heading at the current scroll position. */
    const update = () => {
      setCurrentIndex(findCurrentIndex(entries));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [entries]);

  if (entries.length === 0) return null;

  return (
    <aside
      className={`
        absolute inset-y-0 right-full mr-16 hidden w-54 pt-13
        lg:block
      `}
    >
      <nav
        aria-label="Contents"
        className="sticky top-29 max-h-[calc(100dvh-9.25rem)] overflow-y-auto"
      >
        <ul className="space-y-2.5">
          {entries.map(({ headingId, slug, text, level, section }, index) => {
            const isInCurrentSection =
              section === entries[currentIndex].section;
            if (level > 0 && !isInCurrentSection) return null;

            const isCurrent = index === currentIndex;
            return (
              <li
                key={headingId}
                className={level === 0 ? "text-[15px]" : "text-sm"}
                style={{ paddingLeft: `${level * 0.875}rem` }}
              >
                <a
                  href={`#${slug}`}
                  aria-current={isCurrent ? "location" : undefined}
                  className={`
                    block leading-snug text-base-content/60 transition-colors
                    hover:text-accent
                    aria-[current]:not-hover:text-base-content
                  `}
                >
                  {text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
