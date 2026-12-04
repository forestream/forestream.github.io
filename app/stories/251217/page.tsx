import type { Metadata } from "next";
import { JsonLd } from "@/app/_components/json-ld";
import { createPostJsonLd, createPostMetadata, getPost } from "@/utils/posts";
import Story from "./story.mdx";

const SECTION = "stories";
const SLUG = "251217";

export const metadata: Metadata = createPostMetadata(SECTION, SLUG);

export default function Page() {
  return (
    <main>
      <JsonLd data={createPostJsonLd(SECTION, SLUG)} />
      <h1 id="title">{getPost(SECTION, SLUG).title}</h1>
      <Story />
    </main>
  );
}
