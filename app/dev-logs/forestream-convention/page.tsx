import { Metadata } from "next";
import { createMetadata } from "@/utils/metadata";
import Content from "./content.mdx";

export const metadata: Metadata = {
  ...createMetadata({
    title: "Forestream Convention",
    description:
      "1년간 프론트엔드 실무를 하며 정립한 개인 컨벤션. UI 컴포넌트 세분화, 컴포넌트 뎁스 최소화, React Context 활용, kebab-case 파일명",
    path: "/dev-logs/forestream-convention",
    type: "article",
  }),
  keywords: ["Forestream", "Convention", "Study", "forestream", "convention"],
};

export default function Page() {
  return <Content />;
}
