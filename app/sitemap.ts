import type { MetadataRoute } from "next";
import { join } from "path";
import { getChildDirectories } from "@/utils/get-child-directories";
import { NOINDEX_PATHS, SITE_URL } from "@/utils/metadata";

export const dynamic = "force-static";

const SECTIONS = ["dev-logs", "daily-logs", "stories", "books"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["/"];
  for (const section of SECTIONS) {
    paths.push(`/${section}`);
    const children = await getChildDirectories(
      join(process.cwd(), "app", section),
    );
    paths.push(...children.map((child) => `/${section}/${child}`));
  }

  return paths
    .filter((path) => !NOINDEX_PATHS.includes(path))
    .map((path) => ({
      url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
      priority: path === "/" ? 1 : undefined,
    }));
}
