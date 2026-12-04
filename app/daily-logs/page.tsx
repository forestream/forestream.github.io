import Link from "next/link";
import type { Metadata } from "next";
import { getChildDirectories } from "@/utils/get-child-directories";
import { createMetadata } from "@/utils/metadata";
import { join } from "path";

export const metadata: Metadata = createMetadata({
  title: "Daily Logs",
  description: "개발과 일상에서 떠오른 생각을 짧게 남기는 데일리 로그",
  path: "/daily-logs",
});

export default async function Page() {
  const directories = await getChildDirectories(
    join(process.cwd(), "app", "daily-logs"),
  );

  return (
    <main>
      <h1>Daily Logs</h1>
      <ul>
        {directories.map((dir) => (
          <li key={dir}>
            <Link href={`/daily-logs/${dir}`} className="hover:underline">
              {dir}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
