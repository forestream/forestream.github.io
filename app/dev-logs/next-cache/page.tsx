import type { Metadata } from "next";
import { JsonLd } from "@/app/_components/json-ld";
import { createPostJsonLd, createPostMetadata } from "@/utils/posts";
import Content from "./content.mdx";

export const metadata: Metadata = {
  ...createPostMetadata("dev-logs", "next-cache"),
  keywords: [
    "Next",
    "Cache",
    "Study",
    "넥스트",
    "캐시",
    "Next.js",
    "cache",
    "fetch",
    "revalidate",
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={createPostJsonLd("dev-logs", "next-cache")} />
      <Content />
    </>
  );
}
