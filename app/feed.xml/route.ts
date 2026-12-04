import { SITE_NAME, SITE_URL } from "@/utils/metadata";
import { getAllPosts } from "@/utils/posts";

export const dynamic = "force-static";

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

// 한국 시간 자정 기준 RFC 822 날짜
const toRfc822 = (date: string) =>
  new Date(`${date}T00:00:00+09:00`).toUTCString();

export async function GET() {
  const posts = await getAllPosts();

  const items = posts
    .map((post) => {
      const url = `${SITE_URL}${post.path}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${toRfc822(post.datePublished)}</pubDate>
    </item>`;
    })
    .join("\n");

  const lastBuildDate = posts[0]
    ? toRfc822(posts[0].dateModified ?? posts[0].datePublished)
    : new Date(0).toUTCString();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME}</title>
    <link>${SITE_URL}</link>
    <description>산티아고 순례길 기록, 개발 로그, 일상과 이야기를 남기는 forestream의 개인 사이트</description>
    <language>ko</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
