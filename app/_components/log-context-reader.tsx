"use client";

import { Fragment, ReactNode } from "react";
import { useLogs, type LogItem } from "./logs-provider";

export function LogContextReader({
  render,
  logKey,
}: {
  render: ({ log }: { log: LogItem }) => ReactNode;
  logKey: "dailyLogs" | "devLogs" | "stories";
}) {
  const logs = useLogs();
  return logs[logKey].map((log) => (
    <Fragment key={log.path}>{render({ log })}</Fragment>
  ));
}
