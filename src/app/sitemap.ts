import type { MetadataRoute } from "next";

import { getPosts } from "@/utils/supabase";

/**
 * Generates a sitemap for the website.
 *
 * @returns A promise that resolves to the sitemap of the website.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://khaykingleb.com";
  const posts = await getPosts();

  return [
    {
      url: baseUrl,
    },
    {
      url: `${baseUrl}/photos`,
    },
    ...posts.map((post) => ({
      url: `${baseUrl}/writing/${post.slug}`,
      lastModified: new Date(post.updated_at ?? post.created_at),
    })),
  ];
}
