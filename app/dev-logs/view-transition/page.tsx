import { Metadata } from "next";
import { createMetadata } from "@/utils/metadata";
import Content from "./Content.mdx";

export const metadata: Metadata = {
  ...createMetadata({
    title: "View Transition",
    description:
      "View Transition API를 바닐라 JS로 직접 사용해 보며 정리한 글. startViewTransition, 깜빡임 문제, Promise 활용, MPA 페이지 전환 예시 포함",
    path: "/dev-logs/view-transition",
    type: "article",
  }),
  keywords: [
    "View Transition",
    "CSS",
    "JavaScript",
    "HTML",
    "vanilla",
    "MPA",
    "SPA",
    "Next.js",
    "view-transition",
  ],
};

export default function ViewTransitionPage() {
  return <Content />;
}
