import Link from "next/link";
import type { Metadata } from "next";
import { getChildDirectories } from "@/utils/get-child-directories";
import { createMetadata } from "@/utils/metadata";
import { join } from "path";

export const metadata: Metadata = createMetadata({
  title: "Stories",
  description: "forestream이 쓴 짧은 이야기와 글",
  path: "/stories",
});

export default async function Page() {
  const directories = await getChildDirectories(
    join(process.cwd(), "app", "stories"),
  );

  return (
    <main>
      <h1>Stories</h1>
      <ul>
        {directories.map((dir) => (
          <li key={dir}>
            <Link href={`/stories/${dir}`} className="hover:underline">
              {dir}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
