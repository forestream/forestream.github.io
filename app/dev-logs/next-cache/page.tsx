import { Metadata } from "next";
import { createMetadata } from "@/utils/metadata";
import Content from "./content.mdx";

export const metadata: Metadata = {
  ...createMetadata({
    title: "Next Cache",
    description:
      "Next.js가 관리하는 4가지 캐시(Request Memoization, Data Cache, Full Route Cache, Router Cache)의 동작을 빌드 결과로 확인하며 정리한 글",
    path: "/dev-logs/next-cache",
    type: "article",
  }),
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
  return <Content />;
}
