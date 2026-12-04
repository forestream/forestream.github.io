import Link from "next/link";
import type { Metadata } from "next";
import { createMetadata } from "@/utils/metadata";
import { formatDate, getPosts, SECTIONS } from "@/utils/posts";

export const metadata: Metadata = createMetadata({
  title: SECTIONS["daily-logs"].title,
  description: "개발과 일상에서 떠오른 생각을 짧게 남기는 데일리 로그",
  path: "/daily-logs",
});

export default async function Page() {
  const posts = await getPosts("daily-logs");

  return (
    <main>
      <h1>{SECTIONS["daily-logs"].title}</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug} className="mb-1">
            <Link href={post.path} className="hover:underline">
              {post.title}
            </Link>
            <time
              dateTime={post.datePublished}
              className="ml-2 text-sm text-slate-500"
            >
              {formatDate(post.datePublished)}
            </time>
          </li>
        ))}
      </ul>
    </main>
  );
}
