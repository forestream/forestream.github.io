"use client";
import { ComponentProps } from "react";
import { LogContextReader } from "./log-context-reader";
import Link from "next/link";

export function LogContextReaderRenderer({
  logKey,
}: {
  logKey: ComponentProps<typeof LogContextReader>["logKey"];
}) {
  return (
    <LogContextReader
      logKey={logKey}
      render={({ log }) => (
        <li>
          <Link href={log.path} className="block hover:underline">
            {log.title}
          </Link>
        </li>
      )}
    />
  );
}
