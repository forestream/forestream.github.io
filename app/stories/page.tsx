import Link from "next/link";
import type { Metadata } from "next";
import { createMetadata } from "@/utils/metadata";
import { formatDate, getPosts, SECTIONS } from "@/utils/posts";

export const metadata: Metadata = createMetadata({
  title: SECTIONS["stories"].title,
  description: "forestream이 쓴 짧은 이야기와 글",
  path: "/stories",
});

export default async function Page() {
  const posts = await getPosts("stories");

  return (
    <main>
      <h1>{SECTIONS["stories"].title}</h1>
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
