import type { Metadata } from "next";
import { JsonLd } from "@/app/_components/json-ld";
import { createPostJsonLd, createPostMetadata } from "@/utils/posts";
import Content from "./content.mdx";

export const metadata: Metadata = {
  ...createPostMetadata("dev-logs", "forestream-convention"),
  keywords: ["Forestream", "Convention", "Study", "forestream", "convention"],
};

export default function Page() {
  return (
    <>
      <JsonLd data={createPostJsonLd("dev-logs", "forestream-convention")} />
      <Content />
    </>
  );
}
