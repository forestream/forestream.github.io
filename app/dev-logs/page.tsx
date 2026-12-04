import Link from "next/link";
import type { Metadata } from "next";
import { createMetadata } from "@/utils/metadata";
import { formatDate, getPosts, SECTIONS } from "@/utils/posts";

export const metadata: Metadata = createMetadata({
  title: SECTIONS["dev-logs"].title,
  description:
    "Next.js, React, CSS 등 프론트엔드 개발을 하며 공부하고 정리한 개발 로그",
  path: "/dev-logs",
});

export default async function Page() {
  const posts = await getPosts("dev-logs");

  return (
    <main>
      <h1>{SECTIONS["dev-logs"].title}</h1>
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
