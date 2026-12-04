import Link from "next/link";
import type { Metadata } from "next";
import { getChildDirectories } from "@/utils/get-child-directories";
import { createMetadata } from "@/utils/metadata";
import { join } from "path";

export const metadata: Metadata = createMetadata({
  title: "Dev Logs",
  description:
    "Next.js, React, CSS 등 프론트엔드 개발을 하며 공부하고 정리한 개발 로그",
  path: "/dev-logs",
});

export default async function Page() {
  const directories = await getChildDirectories(
    join(process.cwd(), "app", "dev-logs"),
  );

  return (
    <main>
      <h1>Dev Logs</h1>
      <ul>
        {directories.map((dir) => (
          <li key={dir}>
            <Link href={`/dev-logs/${dir}`} className="hover:underline">
              {dir}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
