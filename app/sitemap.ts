import type { MetadataRoute } from "next";
import { SITE_URL } from "@/utils/metadata";
import { getAllPosts, SECTIONS } from "@/utils/posts";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  return [
    { url: SITE_URL, priority: 1 },
    ...Object.keys(SECTIONS).map((section) => ({
      url: `${SITE_URL}/${section}`,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}${post.path}`,
      lastModified: post.dateModified ?? post.datePublished,
    })),
  ];
}
