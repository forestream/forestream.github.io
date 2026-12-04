import type { Metadata } from "next";
import { JsonLd } from "@/app/_components/json-ld";
import { createPostJsonLd, createPostMetadata } from "@/utils/posts";
import Content from "./Content.mdx";

export const metadata: Metadata = {
  ...createPostMetadata("dev-logs", "view-transition"),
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
  return (
    <>
      <JsonLd data={createPostJsonLd("dev-logs", "view-transition")} />
      <Content />
    </>
  );
}
