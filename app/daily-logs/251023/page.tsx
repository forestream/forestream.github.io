import type { Metadata } from "next";
import { createMetadata } from "@/utils/metadata";

export const metadata: Metadata = createMetadata({
  title: "데일리 로그 251023",
  description: "모든 게 예상대로만 되면 세상이 얼마나 작아지는가.",
  path: "/daily-logs/251023",
  type: "article",
});

export default function Page() {
  return (
    <main>
      <h1>데일리 로그 251023</h1>
      <p>모든 게 예상대로만 되면 세상이 얼마나 작아지는가.</p>
    </main>
  );
}
