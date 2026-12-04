import type { Metadata } from "next";
import { createMetadata } from "@/utils/metadata";
import Content from "./content.mdx";

// 본문이 아직 없어 noindex. 내용을 채우면 noindex를 제거하고 NOINDEX_PATHS에서도 뺄 것
export const metadata: Metadata = createMetadata({
  title: "기적 - C. S. 루이스",
  description: "C. S. 루이스의 『기적』을 읽고 남긴 독서 기록",
  path: "/books/miracle",
  type: "article",
  noindex: true,
});

export default function Page() {
  return <Content />;
}
