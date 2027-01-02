import type { Metadata } from "next";
import { Suspense } from "react";

import NotionPage from "@/app/writing/[slug]/components/notion-page";
import { Footer } from "@/components/footer";
import { Logo } from "@/components/logo";
import { TwoColumnLayout } from "@/components/two-column-layout";
import { getPostBySlug } from "@/utils/supabase";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Format a date as "10 January 2024".
 *
 * @param iso - ISO timestamp string.
 * @returns The formatted date string.
 */
const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/**
 * Prepares what search engines and link previews show for a post.
 *
 * @param params - The slug of the post.
 * @returns The metadata of the post.
 */
export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  const url = `https://khaykingleb.com/writing/${post.slug}`;
  const description =
    post.description ?? `Published on ${formatDate(post.created_at)}`;

  return {
    title: post.title,
    description,
    authors: [{ name: "Gleb Khaykin", url: "https://khaykingleb.com" }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description,
      images: [post.image_url],
      publishedTime: new Date(post.created_at).toISOString(),
      authors: ["Gleb Khaykin"],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      creator: "@khaykingleb",
      site: "@khaykingleb",
    },
  };
}

/**
 * Page with one post.
 *
 * @param params - The slug of the post.
 * @returns The post page.
 */
export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  return (
    <div className="flex min-h-screen flex-col">
      <TwoColumnLayout sideColumn={<Logo />}>
        {/* Not <main>, because the Notion renderer already adds one. */}
        <div className="relative flex min-w-0 flex-1 flex-col">
          <h1
            className={`
              font-heading text-[2rem] leading-[1.1] font-medium
              tracking-[-0.02em] text-balance
              sm:text-4xl sm:leading-[1.1]
              lg:-mt-1.25
            `}
          >
            {post.title}
          </h1>
          <time
            dateTime={post.created_at}
            className="mt-4 text-[15px] text-base-content/60"
          >
            {formatDate(post.created_at)}
          </time>
          <Suspense
            fallback={
              <div
                className={`
                  mt-2 -mb-2 flex-grow animate-pulse rounded-lg bg-base-200
                `}
              />
            }
          >
            <NotionPage notionPageId={post.notion_page_id} />
          </Suspense>
        </div>
      </TwoColumnLayout>
      <Footer />
    </div>
  );
}
