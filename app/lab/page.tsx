import type { Metadata } from "next";
import { createMetadata } from "@/utils/metadata";
import { Beeper } from "./beeper";

export const metadata: Metadata = createMetadata({
  title: "Lab",
  description: "실험용 페이지",
  path: "/lab",
  noindex: true,
});

export default function Lab() {
  return (
    <div>
      Lab
      <Beeper />
    </div>
  );
}
