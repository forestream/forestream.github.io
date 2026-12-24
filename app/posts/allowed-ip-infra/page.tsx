import type { Metadata } from "next";
import { JsonLd } from "@/app/_components/json-ld";
import { createPostJsonLd, createPostMetadata } from "@/utils/posts";
import Content from "./content.mdx";

export const metadata: Metadata = {
  ...createPostMetadata("allowed-ip-infra"),
  keywords: [
    "허용 IP",
    "IP 제한",
    "CloudFront",
    "CloudFront-Viewer-Address",
    "ALB",
    "nginx",
    "realip",
    "X-Forwarded-For",
    "OpenTofu",
    "Terraform",
  ],
};

export default function Page() {
  return (
    <>
      <JsonLd data={createPostJsonLd("allowed-ip-infra")} />
      <Content />
    </>
  );
}
