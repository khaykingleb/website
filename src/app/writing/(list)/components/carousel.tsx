"use client";

import Link from "next/link";

import { Tables } from "@/integrations/supabase/database.types";

/**
 * Format a date as "27 Oct 2025" — editorial, day-first.
 *
 * @param iso - ISO timestamp string.
 * @returns The formatted date string.
 */
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

/**
 * Editorial list of blog posts.
 *
 * @param posts - Array of post items to display.
 * @returns The Carousel component.
 */
export const Carousel = ({ posts }: { posts: Tables<"posts">[] }) => {
  if (posts.length === 0) {
    return (
      <div className="flex flex-grow items-center justify-center py-24">
        <p className="text-base text-base-content/55">No posts found.</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col">
      {posts.map((post) => (
        <li key={post.id}>
          <Link
            href={`/writing/${post.slug}`}
            className={`
              group block py-3
              sm:py-4
            `}
          >
            <h2
              className={`
                font-heading text-lg leading-tight font-medium
                tracking-[-0.01em] text-balance text-base-content
                decoration-base-content/30 decoration-1 underline-offset-[6px]
                transition-[text-decoration] duration-200
                group-hover:underline
                sm:text-2xl
              `}
            >
              {post.title}
            </h2>
            <div
              className={`
                mt-1 flex items-baseline gap-4 text-xs text-base-content/45
                sm:text-sm
              `}
            >
              {post.tags.length > 0 && (
                <span className="flex flex-wrap gap-x-2 gap-y-0.5">
                  {post.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </span>
              )}
              <time className="ml-auto shrink-0 tabular-nums">
                {formatDate(post.created_at)}
              </time>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
};
