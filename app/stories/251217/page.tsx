import type { Metadata } from "next";
import { createMetadata } from "@/utils/metadata";
import Story from "./story.mdx";

const TITLE = "이야기 251217";

export const metadata: Metadata = createMetadata({
  title: TITLE,
  description:
    "북한의 선전포고와 전쟁 재개, 예비군 소집. 전시 속에서도 평소처럼 이어지는 하루하루를 그린 짧은 이야기.",
  path: "/stories/251217",
  type: "article",
});

export default function Page() {
  return (
    <main>
      <h1 id="title">{TITLE}</h1>
      <Story />
    </main>
  );
}
