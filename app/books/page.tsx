import Link from "next/link";
import type { Metadata } from "next";
import { getChildDirectories } from "@/utils/get-child-directories";
import { createMetadata } from "@/utils/metadata";
import { join } from "path";

export const metadata: Metadata = createMetadata({
  title: "Books",
  description: "forestream이 읽은 책과 독서 기록",
  path: "/books",
});

export default async function Page() {
  const directories = await getChildDirectories(
    join(process.cwd(), "app", "books"),
  );

  return (
    <main>
      <h1>Books</h1>
      <ul>
        {directories.map((dir) => (
          <li key={dir}>
            <Link href={`/books/${dir}`} className="hover:underline">
              {dir}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
