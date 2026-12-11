import type { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/metadata";
import { getAllPosts } from "@/utils/posts";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  return [
    { url: SITE_URL, priority: 1 },
    ...posts.map((post) => ({
      url: `${SITE_URL}${post.path}`,
      lastModified: post.dateModified ?? post.datePublished,
    })),
  ];
}
