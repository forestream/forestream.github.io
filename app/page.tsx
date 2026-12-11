import type { Metadata } from "next";
import { createMetadata, SITE_NAME, SITE_URL } from "@/utils/metadata";
import { getAllPosts } from "@/utils/posts";
import { JsonLd } from "./_components/json-ld";
import { PostList } from "./_components/post-list";

export const metadata: Metadata = {
  ...createMetadata({
    description:
      "산티아고 순례길 기록과 프론트엔드 개발 로그를 남기는 forestream의 개인 사이트",
    path: "/",
  }),
  title: { absolute: SITE_NAME },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "ko",
};

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <main>
      <JsonLd data={websiteJsonLd} />
      <h1>글 목록</h1>
      <PostList posts={posts} showSection />
    </main>
  );
}
